import { useState } from 'react';
import Button from '@components/Button';
import type { Form } from '@app-types/models';
import type { Answers } from '../types/answers.type';
import AnswerSummary from './AnswerSummary';
import { Actions, Body, Card, Header } from './Card';

type Props = {
  form: Form;
  answers: Answers;
  onBack: () => void;
};

// The last screen. Nothing is sent anywhere: Submit shows the answers.
function OutroStep({ form, answers, onBack }: Props) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { groups, outro } = form;

  return (
    <Card>
      <Header>
        <h1>{outro.title}</h1>
        {outro.description && !isSubmitted ? <p>{outro.description}</p> : null}
      </Header>
      <Body>{isSubmitted ? <AnswerSummary groups={groups} answers={answers} /> : null}</Body>
      <Actions>
        <Button type="button" onClick={onBack}>
          Previous
        </Button>
        <Button type="button" disabled={isSubmitted} onClick={() => setIsSubmitted(true)}>
          Submit
        </Button>
      </Actions>
    </Card>
  );
}

export default OutroStep;
