import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SingleCard from '@/components/features/SingleCard';


describe('SingleCard', () => {
  it('renders the component with character and image', () => {
    render(
      <SingleCard
        character="あ"
        result={1}
        index={0}
        setCurrentIndex={() => {}}
        handleChange={() => {}}
        inputValues={['']}
        length={1}
      />
    );
    const img = screen.getByRole('img');

    expect(img.getAttribute('src')).toContain('あ.png');
  });

  it('increments the index when the next button is clicked', async () => {
    const charList = ['あ'];
    const setCurrentIndexMock = jest.fn();
    render(
      <SingleCard
        character={charList[0]}
        result={1}
        index={0}
        setCurrentIndex={setCurrentIndexMock}
        handleChange={() => {}}
        inputValues={['']}
        length={charList.length}
      />
    );
    const nextButton = screen.getByRole('button', { name: 'Next' });
    await userEvent.click(nextButton);
    expect(setCurrentIndexMock).toHaveBeenCalledWith(0);
  });
  
  it('increments the index when the next button is clicked', async () => {
    const charList = ['あ', 'い'];
    const setCurrentIndexMock = jest.fn();
    render(
      <SingleCard
        character={charList[0]}
        result={1}
        index={0}
        setCurrentIndex={setCurrentIndexMock}
        handleChange={() => {}}
        inputValues={['']}
        length={charList.length}
      />
    );
    const nextButton = screen.getByRole('button', { name: 'Next' });
    await userEvent.click(nextButton);
    expect(setCurrentIndexMock).toHaveBeenCalledWith(1);
  });
});