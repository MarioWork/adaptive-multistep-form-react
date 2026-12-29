import { render, screen, userEvent } from '@test-utils';
import { testForm } from '@test-utils/formFixtures';
import MultiStepForm from './MultiStepForm';

const nextButton = () => screen.getByRole('button', { name: 'Next' });
const goNext = () => userEvent.click(nextButton());
const goBack = () => userEvent.click(screen.getByRole('button', { name: 'Previous' }));

async function answerFirstGroup() {
  render(<MultiStepForm form={testForm} />);
  await userEvent.type(screen.getByLabelText('Your name?'), 'Alex');
  await userEvent.type(screen.getByLabelText('Leaving on?'), '2026-12-29');
}

describe('MultiStepForm', () => {
  it('labels each input and links its hint', () => {
    render(<MultiStepForm form={testForm} />);

    expect(screen.getByRole('textbox', { name: 'Your name?' })).toHaveAccessibleDescription('First name only');
    expect(screen.getByLabelText('Leaving on?')).toHaveAttribute('type', 'date');
  });

  it('turns Next on only while every question has an answer', async () => {
    await answerFirstGroup();
    expect(nextButton()).toBeEnabled();

    await userEvent.clear(screen.getByLabelText('Your name?'));

    expect(nextButton()).toBeDisabled();
  });

  it.each(['yes', 'no'])('marks "%s" when it is chosen, and still does after going back and forth', async (choice) => {
    await answerFirstGroup();
    await goNext();
    await userEvent.click(screen.getByRole('radio', { name: choice }));
    expect(screen.getByRole('radio', { name: choice })).toBeChecked();

    await goBack();
    expect(screen.getByLabelText('Your name?')).toHaveValue('Alex');
    await goNext();

    expect(screen.getByRole('radio', { name: choice })).toBeChecked();
    expect(screen.getAllByRole('radio', { checked: true })).toHaveLength(1);
  });

  it('shows every group, the last one included, then the answers', async () => {
    await answerFirstGroup();
    await goNext();
    await userEvent.click(screen.getByRole('radio', { name: 'no' }));
    await userEvent.type(screen.getByLabelText('How many bags?'), '3');
    await goNext();
    expect(screen.getByRole('heading', { name: 'Last things' })).toBeVisible();

    await userEvent.click(screen.getByRole('radio', { name: 'yes' }));
    await goNext();
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

    expect(screen.getAllByRole('definition').map((answer) => answer.textContent)).toEqual([
      'Alex',
      '2026-12-29',
      'no',
      '3',
      'yes',
    ]);
  });
});
