import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SegmentedSwitch from '@/components/ui/SegmentedSwitch';

const options = [
  { value: 'one', title: 'One' },
  { value: 'two', title: 'Two', subtitle: 'second' },
];

describe('SegmentedSwitch', () => {
  it('checks the chosen option only', () => {
    render(<SegmentedSwitch name="n" label="Choice" options={options} value="two" onChange={() => {}} />);
    expect((screen.getByLabelText(/One/) as HTMLInputElement).checked).toBe(false);
    expect((screen.getByLabelText(/Two/) as HTMLInputElement).checked).toBe(true);
  });

  it('reports the option that is clicked', async () => {
    const onChange = jest.fn();
    render(<SegmentedSwitch name="n" label="Choice" options={options} value="two" onChange={onChange} />);
    await userEvent.click(screen.getByLabelText(/One/));
    expect(onChange).toHaveBeenCalledWith('one');
  });

  it('shows the subtitle under the title and names the group', () => {
    render(<SegmentedSwitch name="n" label="Choice" options={options} value="one" onChange={() => {}} />);
    expect(screen.getByText('second')).toBeTruthy();
    expect(screen.getByRole('group', { name: 'Choice' })).toBeTruthy();
  });

  it('keeps every option at least 44px high to tap', () => {
    render(<SegmentedSwitch name="n" label="Choice" options={options} value="one" onChange={() => {}} />);
    expect(screen.getByText('One').closest('label')!.style.minHeight).toBe('44px');
  });
});
