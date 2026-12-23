'use client'
import { useMemo, useState } from "react";
import PageContainer from "@/components/ui/PageContainer";
import CharacterImage from "@/components/features/CharacterImage";
import { buildChartTables } from "@/lib/chartLayout";
import { useFetchChart } from "@/lib/ProjectGetter";

type Script = "hiragana" | "katakana";

const SCRIPTS: Script[] = ["hiragana", "katakana"];

const HEADER_WIDTH = 56; // px, the column with the consonants

// The chart of one script. Rendered for both scripts at once so switching is instant.
function ChartTables({ chart, script }: { chart: string[]; script: Script }) {
  const tables = useMemo(() => buildChartTables(chart), [chart]);
  // Every table uses the same cell size: the widest table fills the container and the others keep that cell size
  const maxColumns = Math.max(...tables.map((table) => table.rowLabels.length));

  return (
    <>
      {tables.map((table) => (
        <section key={table.title} className="mb-4 w-100 overflow-auto">
          <h2 className="h6 text-center">{table.title}</h2>
          <table
            className="table table-bordered text-center align-middle mx-auto mb-0"
            style={{
              tableLayout: "fixed",
              width: `calc(${HEADER_WIDTH}px + (100% - ${HEADER_WIDTH}px) * ${table.rowLabels.length} / ${maxColumns})`,
            }}
          >
            <colgroup>
              <col style={{ width: HEADER_WIDTH }} />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" />
                {table.rowLabels.map((vowel) => (
                  <th key={vowel} scope="col">
                    {vowel}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.columnLabels.map((consonant, column) => (
                <tr key={column}>
                  <th scope="row">{consonant}</th>
                  {table.rowLabels.map((vowel, row) => {
                    const character = table.cells[row][column];
                    return (
                      <td key={vowel} className="p-1">
                        {character && <CharacterImage character={character} script={script} size="100%" />}
                      </td>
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
        <div className="btn-group" role="group" aria-label="Script">
          <input
            type="radio"
            className="btn-check"
            name="script"
            id="chart-hiragana"
            checked={script === "hiragana"}
            onChange={() => setScript("hiragana")}
          />
          <label className="btn btn-outline-secondary" htmlFor="chart-hiragana">
            Hiragana
          </label>
          <input
            type="radio"
            className="btn-check"
            name="script"
            id="chart-katakana"
            checked={script === "katakana"}
            onChange={() => setScript("katakana")}
          />
          <label className="btn btn-outline-secondary" htmlFor="chart-katakana">
            Katakana
          </label>
        </div>
        <h1 className="h4 mt-3 text-capitalize">{script} chart</h1>
        {error ? (
          <p className="text-danger">{error}</p>
        ) : loading ? (
          <p>Loading...</p>
        ) : null}
        {SCRIPTS.map((name) => (
          <div key={name} data-script={name} hidden={name !== script} className="w-100">
            <ChartTables chart={charts[name].chart} script={name} />
          </div>
        ))}
      </PageContainer>
    </div>
  );
}
