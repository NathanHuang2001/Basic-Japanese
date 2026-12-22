import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Match from '@/app/match/match';
import axios from 'axios';

jest.mock('axios', () => ({ __esModule: true, default: { post: jest.fn() } }));

const mockPost = axios.post as jest.Mock;
const mockCheck = jest.fn();

const connectPair = async (kana: string, romaji: string) => {
  await userEvent.click(screen.getByRole('button', { name: `Kana ${kana}` }));
  await userEvent.click(screen.getByRole('button', { name: `Romaji ${romaji}` }));
};

describe('Match', () => {
  beforeEach(() => {
    mockCheck.mockReset();
    mockPost.mockReset();
    mockPost.mockImplementation((url: string, body: unknown) =>
      url.endsWith('/initialize/')
        ? Promise.resolve({ data: { char_list: ['あ', 'い'], romanji_list: ['i', 'a'] } })
        : Promise.resolve({ data: mockCheck(body) }),
    );
  });

  const renderMatch = async () => {
    const view = render(<Match />);
    await screen.findByRole('button', { name: 'Kana あ' });
    return view;
  };

  it('draws a line when a kana and a romaji are connected', async () => {
    const { container } = await renderMatch();
    expect(container.querySelectorAll('line')).toHaveLength(0);
    await connectPair('あ', 'a');
    expect(container.querySelectorAll('line')).toHaveLength(1);
  });

  it('removes the line when a connected romaji is clicked again', async () => {
    const { container } = await renderMatch();
    await connectPair('あ', 'a');
    await userEvent.click(screen.getByRole('button', { name: 'Romaji a' }));
    expect(container.querySelectorAll('line')).toHaveLength(0);
  });

  it('sends the connected readings and leaves unconnected ones empty', async () => {
    mockCheck.mockReturnValue({ correct_char: 1, total: 2, incorrect_list: ['い'] });
    await renderMatch();
    await connectPair('あ', 'a');
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(mockCheck).toHaveBeenCalledWith({ input_char: ['a', ''], answer_char: ['あ', 'い'], script_type: 'hiragana' });
    expect(await screen.findByText('You got 1 out of 2 correct!')).toBeTruthy();
  });

  it('lets a mistake be corrected and resubmitted', async () => {
    mockCheck
      .mockReturnValueOnce({ correct_char: 1, total: 2, incorrect_list: ['い'] })
      .mockReturnValueOnce({ correct_char: 2, total: 2, incorrect_list: [] });
    await renderMatch();
    await connectPair('あ', 'a');
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));
    await screen.findByText('Fix the red ones and submit again.');
    await connectPair('い', 'i');
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(mockCheck).toHaveBeenLastCalledWith({ input_char: ['a', 'i'], answer_char: ['あ', 'い'], script_type: 'hiragana' });
    expect(await screen.findByText('You got 2 out of 2 correct!')).toBeTruthy();
  });

  it('keeps the correct pair locked after a partly wrong submit', async () => {
    mockCheck.mockReturnValueOnce({ correct_char: 1, total: 2, incorrect_list: ['い'] });
    await renderMatch();
    await connectPair('あ', 'a');
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));
    await screen.findByText('Fix the red ones and submit again.');
    expect((screen.getByRole('button', { name: 'Kana あ' }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole('button', { name: 'Romaji a' }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole('button', { name: 'Kana い' }) as HTMLButtonElement).disabled).toBe(false);
  });

  it('disables Submit once everything is correct', async () => {
    mockCheck.mockReturnValue({ correct_char: 2, total: 2, incorrect_list: [] });
    await renderMatch();
    await connectPair('あ', 'a');
    await connectPair('い', 'i');
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));
    await waitFor(() =>
      expect((screen.getByRole('button', { name: 'Submit' }) as HTMLButtonElement).disabled).toBe(true),
    );
  });
});
