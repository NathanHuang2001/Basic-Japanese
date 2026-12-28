import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Chart from '@/app/chart/chart';
import { useFetchChart } from '@/lib/ProjectGetter';

// 104 stand-in characters in the order the backend returns them: c0 is the first vowel, c103 the last combination
jest.mock('@/lib/ProjectGetter', () => {
  const chart = Array.from({ length: 104 }, (_, i) => `c${i}`);
  const romanji = Array.from({ length: 104 }, (_, i) => `r${i}`);
  return { useFetchChart: jest.fn(() => ({ chart, romanji, loading: false, error: null })) };
});

const section = (container: HTMLElement, script: string) =>
  container.querySelector(`[data-script="${script}"]`) as HTMLElement;

// Row label (consonant) and column label (vowel) of a character's cell
const position = (scope: HTMLElement, character: string) => {
  const cell = within(scope).getByAltText(character).closest('td') as HTMLTableCellElement;
  const row = cell.closest('tr') as HTMLTableRowElement;
  const table = row.closest('table') as HTMLTableElement;
  return {
    row: row.querySelector('th')?.textContent,
    column: table.querySelectorAll('thead th')[cell.cellIndex].textContent,
  };
};

describe('Chart', () => {
  it('starts on hiragana', () => {
    const { container } = render(<Chart />);
    expect((screen.getByLabelText(/Hiragana/) as HTMLInputElement).checked).toBe(true);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Hiragana Chart');
    expect(section(container, 'hiragana').hidden).toBe(false);
    expect(section(container, 'katakana').hidden).toBe(true);
  });

  it('fetches both scripts up front', () => {
    render(<Chart />);
    expect(useFetchChart).toHaveBeenCalledWith('hiragana');
    expect(useFetchChart).toHaveBeenCalledWith('katakana');
  });

  it('switches by hiding one chart and showing the other, without removing either', async () => {
    const { container } = render(<Chart />);
    const hiraganaImage = within(section(container, 'hiragana')).getByAltText('c0');
    expect(hiraganaImage.getAttribute('src')).toContain('hiragana/');
    expect(within(section(container, 'katakana')).getByAltText('c0').getAttribute('src')).toContain('katakana/');

    await userEvent.click(screen.getByLabelText(/Katakana/));
    expect((screen.getByLabelText(/Katakana/) as HTMLInputElement).checked).toBe(true);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Katakana Chart');
    expect(section(container, 'hiragana').hidden).toBe(true);
    expect(section(container, 'katakana').hidden).toBe(false);
    // The hiragana images are still in the page, so nothing has to load again when switching back
    expect(within(section(container, 'hiragana')).getByAltText('c0')).toBe(hiraganaImage);

    await userEvent.click(screen.getByLabelText(/Hiragana/));
    expect(section(container, 'hiragana').hidden).toBe(false);
    expect(section(container, 'katakana').hidden).toBe(true);
  });

  it('puts consonants in the rows and vowels in the columns', () => {
    const { container } = render(<Chart />);
    const scope = section(container, 'hiragana');
    expect(position(scope, 'c0')).toEqual({ row: '', column: 'a' });
    expect(position(scope, 'c4')).toEqual({ row: '', column: 'o' });
    expect(position(scope, 'c5')).toEqual({ row: 'k', column: 'a' });
    expect(position(scope, 'c8')).toEqual({ row: 'k', column: 'e' });
  });

  it('skips the empty positions of ya, wa and n', () => {
    const { container } = render(<Chart />);
    const scope = section(container, 'hiragana');
    expect(position(scope, 'c36')).toEqual({ row: 'y', column: 'u' });
    expect(position(scope, 'c44')).toEqual({ row: 'w', column: 'o' });
    expect(position(scope, 'c45')).toEqual({ row: '-n', column: 'a' });
  });

  it('shows the dakuten and combination characters in their own tables', () => {
    const { container } = render(<Chart />);
    const scope = section(container, 'hiragana');
    expect(position(scope, 'c46')).toEqual({ row: 'g', column: 'a' });
    expect(position(scope, 'c71')).toEqual({ row: 'ky', column: 'a' });
    expect(position(scope, 'c103')).toEqual({ row: 'py', column: 'o' });
    expect(within(scope).getAllByRole('table')).toHaveLength(3);
  });

  it('puts a speaker under every character, named after its reading', () => {
    const { container } = render(<Chart />);
    const scope = section(container, 'hiragana');
    expect(within(scope).getAllByRole('button', { name: /^Play / })).toHaveLength(104);
    // c5 is the first kana of the k row, so its speaker sits in the same cell, below the image
    const cell = within(scope).getByAltText('c5').closest('td') as HTMLTableCellElement;
    const speaker = within(cell).getByRole('button', { name: 'Play r5' });
    expect(cell.querySelector('img')!.compareDocumentPosition(speaker) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('labels each table', () => {
    const { container } = render(<Chart />);
    const headings = within(section(container, 'hiragana')).getAllByRole('heading', { level: 2 });
    expect(headings.map((h) => h.textContent)).toEqual([
      'Basic',
      'Dakuten and handakuten',
      'Combinations',
    ]);
  });

  it('shows the reading under each character', () => {
    const { container } = render(<Chart />);
    const cell = within(section(container, 'hiragana')).getByAltText('c5').closest('td') as HTMLTableCellElement;
    expect(within(cell).getByText('r5')).toBeTruthy();
  });
});
