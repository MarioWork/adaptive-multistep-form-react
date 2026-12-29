import styled from 'styled-components';
import type { Question } from '@app-types/models';
import { Hint } from './Card';

const CHOICES = ['yes', 'no'];

type Props = {
  id: string;
  question: Question;
  answer: string;
  onAnswer: (value: string) => void;
};

// Real radio buttons, drawn as pills: the arrow keys and screen readers work without extra code.
function BooleanQuestion({ id, question, answer, onAnswer }: Props) {
  const { title, description } = question;

  return (
    <Fieldset>
      <legend>{title}</legend>
      {description ? <Hint>{description}</Hint> : null}
      <Choices>
        {CHOICES.map((choice) => (
          <Choice key={choice}>
            <input
              type="radio"
              name={id}
              value={choice}
              checked={answer === choice}
              onChange={() => onAnswer(choice)}
            />
            {choice}
          </Choice>
        ))}
      </Choices>
    </Fieldset>
  );
}

export default BooleanQuestion;

const Fieldset = styled.fieldset`
  padding: 0.5em 0;
  border: none;
`;

const Choices = styled.div`
  display: flex;
  gap: 8px;
  padding-top: 8px;
`;

const Choice = styled.label`
  position: relative;
  min-width: 100px;
  padding: 0.5em 1em;
  border: 2px solid var(--color-accent);
  border-radius: 25px;
  text-align: center;
  cursor: pointer;

  input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }

  &:has(:checked) {
    background: var(--color-accent);
  }

  &:has(:focus-visible) {
    outline: 3px solid var(--color-page);
    outline-offset: 2px;
  }
`;
