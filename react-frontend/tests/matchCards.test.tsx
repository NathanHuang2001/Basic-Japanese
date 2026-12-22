import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MatchKanaCard from '@/components/features/MatchKanaCard';
import MatchRomanjiCard from '@/components/features/MatchRomanjiCard';

describe('Match cards', () => {
  it('renders the kana image for the chosen script', () => {
    render(<MatchKanaCard character="ア" script="katakana" index={0} />);
    expect(screen.getByRole('img').getAttribute('src')).toContain('katakana/' + encodeURIComponent('ア') + '.png');
  });

  it('renders the romaji image', () => {
    render(<MatchRomanjiCard reading="shi" index={0} />);
    expect(screen.getByRole('img').getAttribute('src')).toContain('romanji/shi.png');
  });

  it('calls onSelect with the card index', async () => {
    const onSelect = jest.fn();
    render(<MatchRomanjiCard reading="a" index={3} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onSelect).toHaveBeenCalledWith(3);
  });

  it('does not call onSelect when disabled', async () => {
    const onSelect = jest.fn();
    render(<MatchKanaCard character="あ" index={1} disabled onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onSelect).not.toHaveBeenCalled();
  });
});
