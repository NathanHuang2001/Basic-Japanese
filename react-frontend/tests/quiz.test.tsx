import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import Quiz from '@/app/quiz/quiz';

jest.mock('@/app/quiz/quiz.module.css', () => ({}));
jest.mock('axios', () => ({ __esModule: true, default: { post: jest.fn() } }));

const mockPost = axios.post as jest.Mock;

// Answers an initialize request with as many characters as were asked for
const respondWithAmount = (_url: string, body: { amount: number }) =>
  Promise.resolve({ data: { char_list: Array.from({ length: body.amount }, (_, i) => `c${i}`) } });

describe('Quiz amount', () => {
  beforeEach(() => {
    mockPost.mockReset();
    mockPost.mockImplementation(respondWithAmount);
  });

  it('starts with 10 characters', async () => {
    render(<Quiz />);
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(10));
    expect(screen.getByRole('status').textContent).toBe('10');
    expect(mockPost).toHaveBeenCalledWith(
      'http://localhost:8000/api/romanji/initialize/',
      { amount: 10, script_type: 'hiragana' },
    );
  });

  it('asks for one more character when increased', async () => {
    render(<Quiz />);
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(10));
    await userEvent.click(screen.getByRole('button', { name: 'Increase' }));
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(11));
    expect(screen.getByRole('status').textContent).toBe('11');
  });

  it('asks for one less character when decreased', async () => {
    render(<Quiz />);
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(10));
    await userEvent.click(screen.getByRole('button', { name: 'Decrease' }));
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(9));
  });

  it('clears typed answers when the characters change', async () => {
    render(<Quiz />);
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(10));
    await userEvent.type(screen.getAllByRole('textbox')[0], 'ka');
    expect((screen.getAllByRole('textbox')[0] as HTMLInputElement).value).toBe('ka');
    await userEvent.click(screen.getByRole('button', { name: 'Increase' }));
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(11));
    expect((screen.getAllByRole('textbox')[0] as HTMLInputElement).value).toBe('');
  });
});
