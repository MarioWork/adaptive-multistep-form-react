import type { QuestionGroup } from '@app-types/models';
import type { Answers, GroupAnswers } from './types/answers.type';

export type StepsState = {
  // One past the last group is the outro.
  stepIndex: number;
  answers: Answers;
};

export type StepsAction =
  { type: 'next' } | { type: 'previous' } | { type: 'answer'; groupId: number; questionId: number; value: string };

export const INITIAL_STATE: StepsState = { stepIndex: 0, answers: {} };

export function isGroupAnswered({ questions }: QuestionGroup, answers: GroupAnswers = {}): boolean {
  return questions.every(({ id }) => Boolean(answers[id]?.trim()));
}

export function createStepsReducer(groups: QuestionGroup[]) {
  return (state: StepsState, action: StepsAction): StepsState => {
    const { stepIndex, answers } = state;

    switch (action.type) {
      case 'next': {
        const group = groups.at(stepIndex);
        const canGoNext = stepIndex < groups.length && group && isGroupAnswered(group, answers[group.id]);

        return canGoNext ? { ...state, stepIndex: stepIndex + 1 } : state;
      }
      case 'previous':
        return stepIndex > 0 ? { ...state, stepIndex: stepIndex - 1 } : state;
      case 'answer': {
        const { groupId, questionId, value } = action;

        return { ...state, answers: { ...answers, [groupId]: { ...answers[groupId], [questionId]: value } } };
      }
    }
  };
}
