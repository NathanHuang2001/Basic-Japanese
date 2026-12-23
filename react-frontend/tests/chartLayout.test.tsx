import { buildChartTables } from '@/lib/chartLayout';

describe('buildChartTables', () => {
  const full = Array.from({ length: 104 }, (_, i) => `c${i}`);

  it('uses every character exactly once', () => {
    const placed = buildChartTables(full).flatMap((t) => t.cells.flat()).filter(Boolean);
    expect(placed).toEqual(expect.arrayContaining(full));
    expect(placed).toHaveLength(104);
  });

  it('leaves positions empty when the list is short', () => {
    const [basic] = buildChartTables(['a', 'i']);
    expect(basic.cells[0][0]).toBe('a');
    expect(basic.cells[1][0]).toBe('i');
    expect(basic.cells[2][0]).toBeNull();
  });

  it('returns empty tables for an empty list', () => {
    const tables = buildChartTables([]);
    expect(tables).toHaveLength(3);
    expect(tables.every((t) => t.cells.flat().every((c) => c === null))).toBe(true);
  });
});
