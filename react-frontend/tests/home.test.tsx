import { render, screen } from '@testing-library/react';
import Home from '@/app/home';

describe('Home', () => {
  it('renders the page title', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Moji Dojo');
  });

  it('introduces the three scripts, each with an image', () => {
    render(<Home />);
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Hiragana ひらがな',
      'Katakana カタカナ',
      'Kanji 漢字',
    ]);
    expect(screen.getAllByRole('img')).toHaveLength(3);
    expect(screen.getByAltText('漢字').getAttribute('src')).toBe('/kanji-example.png');
  });
});
