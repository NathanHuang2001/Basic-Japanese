'use client'
import { useMemo, useState } from "react";
import PageContainer from "@/components/ui/PageContainer";
import SegmentedSwitch from "@/components/ui/SegmentedSwitch";
import CharacterAudio from "@/components/features/CharacterAudio";
import CharacterImage from "@/components/features/CharacterImage";
import { buildChartTables } from "@/lib/chartLayout";
import { useFetchChart } from "@/lib/ProjectGetter";
import { Script, SCRIPT_INFO, SCRIPT_OPTIONS, SCRIPTS } from "@/lib/scripts";

// Same pink-to-orange gradient as "Dojo" in the navbar
const ACCENT = "linear-gradient(90deg, #d6336c, #f76707)";

const HEADER_WIDTH = 56; // px, the column with the consonants
const CELL_GAP = 12; // px between the cards

// The chart of one script. Rendered for both scripts at once so switching is instant.
function ChartTables({ chart, romanji, script }: { chart: string[]; romanji: string[]; script: Script }) {
  const tables = useMemo(() => buildChartTables(chart), [chart]);
  // The reading of each character, which names its audio clip
  const readings = useMemo(() => new Map(chart.map((character, i) => [character, romanji[i]])), [chart, romanji]);
  // Every table uses the same cell size: the widest table fills the container and the others keep that cell size
  const maxColumns = Math.max(...tables.map((table) => table.rowLabels.length));

  return (
    <>
      {tables.map((table) => (
        <section key={table.title} className="mb-4 w-100 overflow-auto">
          <div className="d-flex align-items-center gap-3 mb-2 mx-auto" style={{ maxWidth: 420 }}>
            <span className="flex-grow-1" style={{ height: 1, background: "rgba(214, 51, 108, 0.35)" }} />
            <h2
              className="h6 mb-0 text-uppercase fw-bold text-center"
              style={{ letterSpacing: "0.2em", color: "#d6336c" }}
            >
              {table.title}
            </h2>
            <span className="flex-grow-1" style={{ height: 1, background: "rgba(214, 51, 108, 0.35)" }} />
          </div>
          {/* Every character sits on its own soft card. The table keeps rows, columns and headers readable by screen readers. */}
          <table
            className="text-center align-middle mx-auto mb-0"
            style={{
              tableLayout: "fixed",
              borderCollapse: "separate",
              borderSpacing: CELL_GAP,
              width: `calc(${HEADER_WIDTH}px + (100% - ${HEADER_WIDTH}px) * ${table.rowLabels.length} / ${maxColumns})`,
            }}
          >
            <colgroup>
              <col style={{ width: HEADER_WIDTH }} />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className="p-0" />
                {table.rowLabels.map((vowel) => (
                  <th key={vowel} scope="col" className="p-0">
                    <span
                      className="d-inline-block rounded-pill px-3 py-1 text-white fw-bold text-uppercase"
                      style={{ background: ACCENT, fontSize: "0.8rem", letterSpacing: "0.15em" }}
                    >
                      {vowel}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.columnLabels.map((consonant, column) => (
                <tr key={column}>
                  <th scope="row" className="p-0">
                    {consonant && (
                      <span
                        className="d-inline-block rounded-pill px-3 py-1 bg-white shadow-sm fw-bold text-uppercase"
                        style={{ color: "#d6336c", fontSize: "0.8rem", letterSpacing: "0.15em" }}
                      >
                        {consonant}
                      </span>
                    )}
                  </th>
                  {table.rowLabels.map((vowel, row) => {
                    const character = table.cells[row][column];
                    const reading = character ? readings.get(character) : undefined;
                    return character ? (
                      <td
                        key={vowel}
                        className="bg-white shadow-sm p-2 transition-transform hover:-translate-y-0.5"
                        style={{ borderRadius: 16, boxShadow: "0 2px 10px rgba(214, 51, 108, 0.15)" }}
                      >
                        <div className="rounded-3 overflow-hidden">
                          <CharacterImage character={character} script={script} size="100%" />
                        </div>
                        {reading && (
                          <div className="d-flex align-items-center justify-content-center flex-wrap gap-2 mt-2">
                            <span className="fw-bold" style={{ letterSpacing: "0.08em", color: "#343a40" }}>
                              {reading}
                            </span>
                            <CharacterAudio reading={reading} />
                          </div>
                        )}
                      </td>
                    ) : (
                      // No kana at this position, so keep a faint empty slot to hold the shape of the chart
                      <td
                        key={vowel}
                        aria-hidden="true"
                        style={{ borderRadius: 16, border: "1px dashed rgba(214, 51, 108, 0.2)" }}
                      />
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </>
  );
}

export default function Chart() {
  const [script, setScript] = useState<Script>("hiragana");
  // Both charts are fetched up front and one is hidden, so switching does not reload anything
  const charts = {
    hiragana: useFetchChart("hiragana"),
    katakana: useFetchChart("katakana"),
  };
  const { loading, error } = charts[script];

  return (
    <div>
      <PageContainer>
        <SegmentedSwitch
          name="script"
          label="Script"
          value={script}
          onChange={setScript}
          options={SCRIPT_OPTIONS}
        />
        {/* Title: the script's name in Japanese, with the English name between two fine lines */}
        <div className="text-center mt-4 mb-3 w-100" style={{ maxWidth: 420 }}>
          <div
            lang="ja"
            aria-hidden="true"
            style={{
              fontFamily: "var(--font-yuji-syuku), serif",
              fontSize: "3.25rem",
              lineHeight: 1.1,
              background: ACCENT,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {SCRIPT_INFO[script].jp}
          </div>
          <div className="d-flex align-items-center gap-3 mt-1">
            <span className="flex-grow-1" style={{ height: 1, background: "rgba(0, 0, 0, 0.25)" }} />
            <h1
              className="h6 mb-0 text-uppercase fw-semibold"
              style={{ letterSpacing: "0.3em", color: "#343a40" }}
            >
              {SCRIPT_INFO[script].label} Chart
            </h1>
            <span className="flex-grow-1" style={{ height: 1, background: "rgba(0, 0, 0, 0.25)" }} />
          </div>
        </div>
        {error ? (
          <p className="text-danger">{error}</p>
        ) : loading ? (
          <p>Loading...</p>
        ) : null}
        {SCRIPTS.map((name) => (
          <div key={name} data-script={name} hidden={name !== script} className="w-100">
            <ChartTables chart={charts[name].chart} romanji={charts[name].romanji} script={name} />
          </div>
        ))}
      </PageContainer>
    </div>
  );
}
