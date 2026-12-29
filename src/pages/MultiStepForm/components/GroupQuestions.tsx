import type { QuestionGroup } from '@app-types/models';
import { QuestionTypeUtil } from '@app-types/utility';
import type { GroupAnswers } from '../types/answers.type';
import BooleanQuestion from './BooleanQuestion';
import InputQuestion from './InputQuestion';

type Props = {
  group: QuestionGroup;
  answers: GroupAnswers;
  onAnswer: (questionId: number, value: string) => void;
};

function GroupQuestions({ group, answers, onAnswer }: Props) {
  return group.questions.map((question) => {
    const Field = question.type === QuestionTypeUtil.BOOLEAN ? BooleanQuestion : InputQuestion;
    const id = `group-${group.id}-question-${question.id}`;

    return (
      <Field
        key={id}
        id={id}
        question={question}
        answer={answers[question.id] ?? ''}
        onAnswer={(value) => onAnswer(question.id, value)}
      />
    );
  });
}

export default GroupQuestions;
