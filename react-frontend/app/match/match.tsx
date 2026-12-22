'use client'
import { useRef, useState } from "react";
import { Container } from "react-bootstrap";
import MatchKanaCard from "@/components/features/MatchKanaCard";
import MatchRomanjiCard from "@/components/features/MatchRomanjiCard";
import { useFetchMatch, useFetchMatchCheck } from "@/lib/ProjectGetter";
import { Connections } from "@/lib/matchConnections";
import MatchLines, { useMatchSelection } from "./matchLines";

const SCRIPT = "hiragana";
const AMOUNT = 10;

export default function Match() {
  const { charList, romanjiList, loading, error } = useFetchMatch(AMOUNT, SCRIPT);
  const [connections, setConnections] = useState<Connections>({});
  const [selected, setSelected] = useState<number | null>(null);
  const { status, setStatus, score, setScore, submitting, handleSubmit } = useFetchMatchCheck(
    charList,
    romanjiList,
    connections,
    SCRIPT,
  );

  const boardRef = useRef<HTMLDivElement>(null);
  const leftRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rightRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const { isLeftLocked, isRightLocked, handleSelectLeft, handleSelectRight, leftState, rightState } =
    useMatchSelection({
      connections,
      setConnections,
      selected,
      setSelected,
      status,
      setStatus,
      setScore,
    });

  const wrongCount = Object.values(status).filter((s) => s === "incorrect").length;
  const allCorrect = charList.length > 0 && Object.keys(status).length === charList.length && wrongCount === 0;

  return (
    <div>
      <Container className="d-flex align-items-center justify-content-center flex-column bg-white border border-dark p-4">
        <h1 className="h4 mb-1">Match the characters</h1>
        <p className="text-muted mb-4">Click a kana, then click its romaji to connect them.</p>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : (
          <div
            className="position-relative d-grid w-100"
            style={{ gridTemplateColumns: "auto minmax(160px, 1fr) auto", alignItems: "start", maxWidth: 640 }}
            ref={boardRef}
          >
            <div className="d-flex flex-column gap-3">
              <div className="text-center fw-semibold">Kana</div>
              {charList.map((character, index) => (
                <MatchKanaCard
                  key={character}
                  ref={(el) => {
                    leftRefs.current[index] = el;
                  }}
                  character={character}
                  script={SCRIPT}
                  index={index}
                  state={leftState(index)}
                  disabled={isLeftLocked(index)}
                  onSelect={handleSelectLeft}
                />
              ))}
            </div>
            {/* Empty space between the columns, reserved for the connecting lines */}
            <div className="position-relative align-self-stretch" aria-hidden="true" />
            <div className="d-flex flex-column gap-3">
              <div className="text-center fw-semibold">Romaji</div>
              {romanjiList.map((reading, index) => (
                <MatchRomanjiCard
                  key={`${reading}-${index}`}
                  ref={(el) => {
                    rightRefs.current[index] = el;
                  }}
                  reading={reading}
                  index={index}
                  state={rightState(index)}
                  disabled={isRightLocked(index)}
                  onSelect={handleSelectRight}
                />
              ))}
            </div>
            <MatchLines
              boardRef={boardRef}
              leftRefs={leftRefs}
              rightRefs={rightRefs}
              connections={connections}
              getState={leftState}
              charList={charList}
              romanjiList={romanjiList}
            />
          </div>
        )}
        <span className={`badge fs-5 mt-3 ${allCorrect ? "text-success" : "text-dark"}`}>
          {score && `You got ${score.correct_char} out of ${score.total} correct!`}
        </span>
        {score && wrongCount > 0 && (
          <span className="text-danger">Fix the red ones and submit again.</span>
        )}
        <button
          type="button"
          className="btn btn-outline-primary btn-lg mt-2"
          onClick={() => {
            setSelected(null);
            handleSubmit();
          }}
          disabled={loading || !!error || submitting || allCorrect}
        >
          Submit
        </button>
      </Container>
    </div>
  );
}
