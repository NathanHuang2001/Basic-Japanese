import { render, screen } from '@testing-library/react';
import CharacterImage from '@/components/features/CharacterImage';

describe('CharacterImage', () => {
  it('loads the hiragana image from the backend by default', () => {
    render(<CharacterImage character="あ" />);
    const img = screen.getByRole('img');
    expect(img.getAttribute('src')).toBe(
      `http://127.0.0.1:8000/static/images/hiragana/${encodeURIComponent('あ')}.png`,
    );
    expect(img.getAttribute('alt')).toBe('あ');
  });

  it('loads the katakana image when the script is katakana', () => {
    render(<CharacterImage character="キャ" script="katakana" />);
    expect(screen.getByRole('img').getAttribute('src')).toContain(
      `katakana/${encodeURIComponent('キャ')}.png`,
    );
  });

  it('uses the given size', () => {
    render(<CharacterImage character="あ" size={80} />);
    const img = screen.getByRole('img');
    expect(img.getAttribute('width')).toBe('80');
    expect(img.getAttribute('height')).toBe('80');
  });

  it('fills its parent when the size is a CSS length', () => {
    const { container } = render(<CharacterImage character="あ" size="100%" />);
    expect((container.firstChild as HTMLElement).style.width).toBe('100%');
    expect(screen.getByRole('img').getAttribute('width')).toBeNull();
  });

  it('uses the given src instead of the backend image', () => {
    render(<CharacterImage character="漢字" src="/kanji-example.png" />);
    const img = screen.getByRole('img');
    expect(img.getAttribute('src')).toBe('/kanji-example.png');
    expect(img.getAttribute('alt')).toBe('漢字');
  });
});
