'use client'
import React, { useRef, useState } from "react";
import PageContainer from "@/components/ui/PageContainer";
import MatchKanaCard from "@/components/features/MatchKanaCard";
import MatchRomanjiCard from "@/components/features/MatchRomanjiCard";
import { useFetchMatch, useFetchMatchCheck } from "@/lib/ProjectGetter";
import { Connections } from "@/lib/matchConnections";
import { Script, SCRIPT_OPTIONS } from "@/lib/scripts";
import SegmentedSwitch from "@/components/ui/SegmentedSwitch";
import MatchLines, { useMatchSelection } from "@/components/ui/matchLines";

const AMOUNT = 10;

// Same pink-to-orange gradient as "Dojo" in the navbar
const ACCENT = "linear-gradient(90deg, #d6336c, #f76707)";

// Title of a column: small spaced capitals in the accent pink with a short gradient bar under it
function GroupTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-center">
      <div className="text-uppercase fw-bold" style={{ letterSpacing: "0.2em", fontSize: "0.75rem", color: "#d6336c" }}>
        {children}
      </div>
      <div className="mx-auto mt-1 rounded-pill" style={{ width: 28, height: 3, background: ACCENT }} />
    </div>
  );
}

export default function Match() {
  const [script, setScript] = useState<Script>("hiragana");
  // charScript is the script of the characters on the page, which changes once the new ones have arrived
  const { charList, romanjiList, charScript, loading, error } = useFetchMatch(AMOUNT, script);
  const [connections, setConnections] = useState<Connections>({});
  const [selected, setSelected] = useState<number | null>(null);
  const { status, setStatus, score, setScore, submitting, handleSubmit } = useFetchMatchCheck(
    charList,
    romanjiList,
    connections,
    charScript,
  );
  // New characters start without lines, selection or result
  const [shownList, setShownList] = useState(charList);
  if (shownList !== charList) {
    setShownList(charList);
    setConnections({});
    setSelected(null);
    setStatus({});
    setScore(null);
  }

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
      <PageContainer>
        <SegmentedSwitch name="match-script" label="Script" value={script} onChange={setScript} options={SCRIPT_OPTIONS} />
        {/* Title and directions in one style: spaced capitals, the title between two fine lines like the chart's */}
        <div className="text-center mt-4 mb-4 w-100" style={{ maxWidth: 520 }}>
          <div className="d-flex align-items-center gap-3">
            <span className="flex-grow-1" style={{ height: 1, background: "rgba(0, 0, 0, 0.25)" }} />
            <h1
              className="h6 mb-0 text-uppercase fw-semibold"
              style={{ letterSpacing: "0.3em", color: "#343a40" }}
            >
              Match the characters
            </h1>
            <span className="flex-grow-1" style={{ height: 1, background: "rgba(0, 0, 0, 0.25)" }} />
          </div>
          <p className="mt-2 mb-0 text-uppercase" style={{ letterSpacing: "0.15em", fontSize: "0.7rem", color: "#6c757d" }}>
            Click a kana, then click its romaji to connect them.
          </p>
        </div>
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
              <GroupTitle>Kana</GroupTitle>
              {charList.map((character, index) => (
                <MatchKanaCard
                  key={character}
                  ref={(el) => {
                    leftRefs.current[index] = el;
                  }}
                  character={character}
                  script={charScript}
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
              <GroupTitle>Romaji</GroupTitle>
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
      </PageContainer>
    </div>
  );
}
