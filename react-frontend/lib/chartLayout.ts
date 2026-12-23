// Layout of the kana chart: vowels are the rows, consonants are the columns.
// The backend returns the characters in one list, so the columns below take them in that order.
// Each column lists the row (index into rowLabels) of every character it takes.
export interface ChartColumn {
  label: string;
  rows: number[];
}

export interface ChartSection {
  title: string;
  rowLabels: string[];
  columns: ChartColumn[];
}

export interface ChartTable {
  title: string;
  rowLabels: string[];
  columnLabels: string[];
  cells: (string | null)[][]; // cells[row][column]
}

const VOWELS = ["a", "i", "u", "e", "o"];
const FULL = [0, 1, 2, 3, 4];
const A_U_O = [0, 2, 4]; // ya yu yo, kya kyu kyo, ...

export const CHART_SECTIONS: ChartSection[] = [
  {
    title: "Basic",
    rowLabels: VOWELS,
    columns: [
      { label: "", rows: FULL },
      { label: "k", rows: FULL },
      { label: "s", rows: FULL },
      { label: "t", rows: FULL },
      { label: "n", rows: FULL },
      { label: "h", rows: FULL },
      { label: "m", rows: FULL },
      { label: "y", rows: A_U_O },
      { label: "r", rows: FULL },
      { label: "w", rows: [0, 4] }, // wa wo
      { label: "-n", rows: [0] }, // ん
    ],
  },
  {
    title: "Dakuten and handakuten",
    rowLabels: VOWELS,
    columns: ["g", "z", "d", "b", "p"].map((label) => ({ label, rows: FULL })),
  },
  {
    title: "Combinations",
    rowLabels: ["a", "u", "o"],
    columns: ["ky", "sh", "ch", "ny", "hy", "my", "ry", "gy", "j", "by", "py"].map((label) => ({
      label,
      rows: [0, 1, 2],
    })),
  },
];

// Places the characters of the chart into tables. Characters that are missing stay empty.
export function buildChartTables(chart: string[]): ChartTable[] {
  let next = 0;
  return CHART_SECTIONS.map((section) => {
    const cells: (string | null)[][] = section.rowLabels.map(() =>
      section.columns.map(() => null),
    );
    section.columns.forEach((column, columnIndex) => {
      column.rows.forEach((row) => {
        cells[row][columnIndex] = chart[next] ?? null;
        next += 1;
      });
    });
    return {
      title: section.title,
      rowLabels: section.rowLabels,
      columnLabels: section.columns.map((column) => column.label),
      cells,
    };
  });
}
