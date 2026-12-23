import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Chart from '@/app/chart/chart';
import { useFetchChart } from '@/lib/ProjectGetter';

// 104 stand-in characters in the order the backend returns them: c0 is the first vowel, c103 the last combination
jest.mock('@/lib/ProjectGetter', () => {
  const chart = Array.from({ length: 104 }, (_, i) => `c${i}`);
  return { useFetchChart: jest.fn(() => ({ chart, loading: false, error: null })) };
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
    expect((screen.getByLabelText('Hiragana') as HTMLInputElement).checked).toBe(true);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('hiragana chart');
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

    await userEvent.click(screen.getByLabelText('Katakana'));
    expect((screen.getByLabelText('Katakana') as HTMLInputElement).checked).toBe(true);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('katakana chart');
    expect(section(container, 'hiragana').hidden).toBe(true);
    expect(section(container, 'katakana').hidden).toBe(false);
    // The hiragana images are still in the page, so nothing has to load again when switching back
    expect(within(section(container, 'hiragana')).getByAltText('c0')).toBe(hiraganaImage);

    await userEvent.click(screen.getByLabelText('Hiragana'));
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
});
