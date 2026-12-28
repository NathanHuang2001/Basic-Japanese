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

  it('starts on Many and switches to Single', async () => {
    render(<Quiz />);
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(10));
    expect((screen.getByLabelText('Many') as HTMLInputElement).checked).toBe(true);
    expect((screen.getByLabelText('Single') as HTMLInputElement).checked).toBe(false);
    await userEvent.click(screen.getByLabelText('Single'));
    expect((screen.getByLabelText('Single') as HTMLInputElement).checked).toBe(true);
    expect(screen.getAllByRole('textbox')).toHaveLength(1);
  });

  it('starts on hiragana and switches to katakana', async () => {
    render(<Quiz />);
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(10));
    expect((screen.getByLabelText(/Hiragana/) as HTMLInputElement).checked).toBe(true);
    expect(screen.getAllByAltText('Logo')[0].getAttribute('src')).toContain('/hiragana/');

    await userEvent.click(screen.getByLabelText(/Katakana/));
    expect(mockPost).toHaveBeenLastCalledWith(
      'http://localhost:8000/api/romanji/initialize/',
      { amount: 10, script_type: 'katakana' },
    );
    // The images change together with the characters, once the new ones have arrived
    await waitFor(() => expect(screen.getAllByAltText('Logo')[0].getAttribute('src')).toContain('/katakana/'));
  });

  it('clears typed answers when the script changes', async () => {
    render(<Quiz />);
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(10));
    await userEvent.type(screen.getAllByRole('textbox')[0], 'ka');
    await userEvent.click(screen.getByLabelText(/Katakana/));
    await waitFor(() => expect(screen.getAllByAltText('Logo')[0].getAttribute('src')).toContain('/katakana/'));
    expect((screen.getAllByRole('textbox')[0] as HTMLInputElement).value).toBe('');
  });

  it('checks the answers against the script that is on the page', async () => {
    render(<Quiz />);
    await waitFor(() => expect(screen.getAllByRole('textbox')).toHaveLength(10));
    await userEvent.click(screen.getByLabelText(/Katakana/));
    await waitFor(() => expect(screen.getAllByAltText('Logo')[0].getAttribute('src')).toContain('/katakana/'));
    mockPost.mockClear();
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(mockPost).toHaveBeenCalledWith(
      'http://localhost:8000/api/romanji/check/',
      expect.objectContaining({ script_type: 'katakana' }),
    );
  });
});
