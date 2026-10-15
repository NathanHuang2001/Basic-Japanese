import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SingleCard from '../../component/SingleCard';


describe('SingleCard', () => {
  it('renders the component with character and result', () => {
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

    expect(img).toHaveAttribute('src', 'http://127.0.0.1:8000/static/images/hiragana/あ.png');
  });

  it('increments the index when the next button is clicked', async () => {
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
    const nextButton = screen.getByText('Next');
    const img = screen.getByRole('img');

    expect(img).toHaveAttribute('src', 'http://127.0.0.1:8000/static/images/hiragana/あ.png');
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
    const nextButton = screen.getByText('Next');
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
    const nextButton = screen.getByText('Next');
    await userEvent.click(nextButton);
    expect(setCurrentIndexMock).toHaveBeenCalledWith(1);
  });
});