import styled from 'styled-components';
import type { Question } from '@app-types/models';
import { Hint } from './Card';

type Props = {
  id: string;
  question: Question;
  answer: string;
  onAnswer: (value: string) => void;
};

// Text, number and date: the question's type is the input's type.
function InputQuestion({ id, question, answer, onAnswer }: Props) {
  const { title, description, type } = question;
  const hintId = `${id}-hint`;

  return (
    <Field>
      <label htmlFor={id}>{title}</label>
      {description ? <Hint id={hintId}>{description}</Hint> : null}
      <Input
        id={id}
        type={type}
        value={answer}
        aria-describedby={description ? hintId : undefined}
        onChange={(event) => onAnswer(event.target.value)}
      />
    </Field>
  );
}

export default InputQuestion;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0.5em 0;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75em 1em;
  border: none;
  border-radius: 25px;
  background: white;
  color: inherit;
  font: inherit;

  &:focus-visible {
    outline: 3px solid var(--color-accent);
    outline-offset: -1px;
  }
`;
