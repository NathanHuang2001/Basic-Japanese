import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CharacterAudio from '@/components/features/CharacterAudio';

type FakeAudio = { src: string; play: jest.Mock; pause: jest.Mock; onplay?: () => void; onpause?: () => void; onended?: () => void; onerror?: () => void };
let created: FakeAudio[];

beforeEach(() => {
  created = [];
  (window as unknown as { Audio: unknown }).Audio = jest.fn((src: string) => {
    const audio: FakeAudio = { src, play: jest.fn(() => Promise.resolve()), pause: jest.fn() };
    created.push(audio);
    return audio;
  });
});

describe('CharacterAudio', () => {
  it('plays the backend clip for the reading', async () => {
    render(<CharacterAudio reading="shi" />);
    await userEvent.click(screen.getByRole('button', { name: 'Play shi' }));
    expect(created).toHaveLength(1);
    expect(created[0].src).toBe('http://localhost:8000/static/audio/romanji/shi.wav');
    expect(created[0].play).toHaveBeenCalled();
  });

  it('stops the clip that is playing when another one starts', async () => {
    render(
      <>
        <CharacterAudio reading="a" />
        <CharacterAudio reading="i" />
      </>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Play a' }));
    await userEvent.click(screen.getByRole('button', { name: 'Play i' }));
    expect(created[0].pause).toHaveBeenCalled();
    expect(created[1].play).toHaveBeenCalled();
  });

  it('is large enough to tap on a phone', () => {
    render(<CharacterAudio reading="a" />);
    const button = screen.getByRole('button', { name: 'Play a' });
    expect(button.style.minWidth).toBe('44px');
    expect(button.style.minHeight).toBe('44px');
  });
});
