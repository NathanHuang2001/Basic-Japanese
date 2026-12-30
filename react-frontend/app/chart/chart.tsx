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

// Sizes that shrink on phones so the kana can stay big enough to read. On a 375px wide iPhone the cards
// are about 57px wide instead of 37px. The table reads the two variables.
const CHART_STYLES = `
.chart-table { --header: 56px; --gap: 12px; }
.chart-card { padding: 8px; border-radius: 16px; }
.chart-pill { padding: 0.25rem 1rem; font-size: 0.8rem; letter-spacing: 0.15em; }
@media (max-width: 575.98px) {
  .chart-table { --header: 40px; --gap: 6px; }
  .chart-card { padding: 4px; border-radius: 12px; }
  .chart-pill { padding: 0.25rem 0.5rem; font-size: 0.7rem; letter-spacing: 0.08em; }
}`;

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
            className="chart-table text-center align-middle mx-auto mb-0"
            style={{
              tableLayout: "fixed",
              borderCollapse: "separate",
              borderSpacing: "var(--gap)",
              width: `calc(var(--header) + (100% - var(--header)) * ${table.rowLabels.length} / ${maxColumns})`,
            }}
          >
            <colgroup>
              <col style={{ width: "var(--header)" }} />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className="p-0" />
                {table.rowLabels.map((vowel) => (
                  <th key={vowel} scope="col" className="p-0">
                    <span
                      className="chart-pill d-inline-block rounded-pill text-white fw-bold text-uppercase"
                      style={{ background: ACCENT }}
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
                        className="chart-pill d-inline-block rounded-pill bg-white shadow-sm fw-bold text-uppercase"
                        style={{ color: "#d6336c" }}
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
                        className="chart-card bg-white shadow-sm transition-transform hover:-translate-y-0.5"
                        style={{ boxShadow: "0 2px 10px rgba(214, 51, 108, 0.15)" }}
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
                        className="chart-card"
                        style={{ border: "1px dashed rgba(214, 51, 108, 0.2)" }}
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
      <style>{CHART_STYLES}</style>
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
