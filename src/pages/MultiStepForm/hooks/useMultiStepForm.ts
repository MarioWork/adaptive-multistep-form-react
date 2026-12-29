import { useReducer } from 'react';
import type { QuestionGroup } from '@app-types/models';
import { createStepsReducer, INITIAL_STATE, isGroupAnswered } from '../stepsReducer';

export function useMultiStepForm(groups: QuestionGroup[]) {
  const [{ stepIndex, answers }, dispatch] = useReducer(createStepsReducer(groups), INITIAL_STATE);
  // Undefined on the outro, after the last group.
  const group: QuestionGroup | undefined = groups[stepIndex];
  const groupAnswers = group ? (answers[group.id] ?? {}) : {};

  return {
    group,
    groupAnswers,
    answers,
    stepNumber: stepIndex + 1,
    canGoBack: stepIndex > 0,
    canGoNext: group ? isGroupAnswered(group, groupAnswers) : false,
    goNext: () => dispatch({ type: 'next' }),
    goBack: () => dispatch({ type: 'previous' }),
    answerQuestion: (questionId: number, value: string) => {
      if (group) dispatch({ type: 'answer', groupId: group.id, questionId, value });
    },
  };
}
