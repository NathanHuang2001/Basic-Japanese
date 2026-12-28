import { renderHook, waitFor } from '@testing-library/react';
import axios from 'axios';
import { useFetchChart } from '@/lib/ProjectGetter';

jest.mock('axios', () => ({ __esModule: true, default: { get: jest.fn(), post: jest.fn() } }));

const mockGet = axios.get as jest.Mock;

describe('useFetchChart', () => {
  beforeEach(() => mockGet.mockReset());

  it('requests the chart for the script and returns the characters', async () => {
    mockGet.mockResolvedValue({ data: { chart: ['あ', 'い'], romanji: ['a', 'i'] } });
    const { result } = renderHook(() => useFetchChart('hiragana'));
    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(mockGet).toHaveBeenCalledWith('http://localhost:8000/api/romanji/chart/', {
      params: { script_type: 'hiragana' },
    });
    expect(result.current.chart).toEqual(['あ', 'い']);
    expect(result.current.romanji).toEqual(['a', 'i']);
  });

  it('fetches again when the script changes', async () => {
    mockGet.mockResolvedValueOnce({ data: { chart: ['あ'] } }).mockResolvedValueOnce({ data: { chart: ['ア'] } });
    const { result, rerender } = renderHook(({ script }) => useFetchChart(script), {
      initialProps: { script: 'hiragana' },
    });
    await waitFor(() => expect(result.current.chart).toEqual(['あ']));
    rerender({ script: 'katakana' });
    await waitFor(() => expect(result.current.chart).toEqual(['ア']));
    expect(mockGet).toHaveBeenLastCalledWith('http://localhost:8000/api/romanji/chart/', {
      params: { script_type: 'katakana' },
    });
  });

  it('reports an error when the request fails', async () => {
    mockGet.mockRejectedValue(new Error('network'));
    const { result } = renderHook(() => useFetchChart('hiragana'));
    await waitFor(() => expect(result.current.error).toBe('Error fetching chart'));
    expect(result.current.chart).toEqual([]);
  });
});
