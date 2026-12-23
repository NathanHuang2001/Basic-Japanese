import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AmountStepper from '@/components/ui/AmountStepper';

describe('AmountStepper', () => {
  it('shows the value and steps it by one', async () => {
    const onChange = jest.fn();
    render(<AmountStepper value={10} onChange={onChange} />);
    expect(screen.getByRole('status').textContent).toBe('10');
    await userEvent.click(screen.getByRole('button', { name: 'Increase' }));
    expect(onChange).toHaveBeenLastCalledWith(11);
    await userEvent.click(screen.getByRole('button', { name: 'Decrease' }));
    expect(onChange).toHaveBeenLastCalledWith(9);
  });

  it('cannot go below the minimum', () => {
    render(<AmountStepper value={1} onChange={() => {}} min={1} max={104} />);
    expect((screen.getByRole('button', { name: 'Decrease' }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole('button', { name: 'Increase' }) as HTMLButtonElement).disabled).toBe(false);
  });

  it('cannot go above the maximum', () => {
    render(<AmountStepper value={104} onChange={() => {}} min={1} max={104} />);
    expect((screen.getByRole('button', { name: 'Increase' }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole('button', { name: 'Decrease' }) as HTMLButtonElement).disabled).toBe(false);
  });
});
