import type { SyntheticEvent } from 'react';
import Button from '@components/Button';
import type { Form, QuestionGroup } from '@app-types/models';
import type { GroupAnswers } from '../types/answers.type';
import { Actions, Body, Card, Header, Hint } from './Card';
import GroupQuestions from './GroupQuestions';

type Props = {
  form: Form;
  group: QuestionGroup;
  answers: GroupAnswers;
  stepNumber: number;
  canGoBack: boolean;
  canGoNext: boolean;
  onAnswer: (questionId: number, value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

function GroupStep({ form, group, answers, stepNumber, canGoBack, canGoNext, onAnswer, onBack, onNext }: Props) {
  const goToNextStep = (event: SyntheticEvent) => {
    event.preventDefault();
    onNext();
  };

  return (
    <Card as="form" onSubmit={goToNextStep}>
      <Header>
        <h1>{form.title}</h1>
        {form.description ? <Hint>{form.description}</Hint> : null}
      </Header>
      {/* The key starts each step scrolled to the top. */}
      <Body key={group.id}>
        <Header>
          <h2>{group.title}</h2>
          <Hint>
            Step {stepNumber} of {form.groups.length}
          </Hint>
          {group.description ? <Hint>{group.description}</Hint> : null}
        </Header>
        <GroupQuestions group={group} answers={answers} onAnswer={onAnswer} />
      </Body>
      <Actions>
        <Button type="button" disabled={!canGoBack} onClick={onBack}>
          Previous
        </Button>
        <Button type="submit" disabled={!canGoNext}>
          Next
        </Button>
      </Actions>
    </Card>
  );
}

export default GroupStep;
