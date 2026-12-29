import { testForm } from '@test-utils/formFixtures';
import { createStepsReducer, INITIAL_STATE, isGroupAnswered } from './stepsReducer';

const [firstGroup] = testForm.groups;
const reducer = createStepsReducer(testForm.groups);

describe('isGroupAnswered', () => {
  it('needs an answer to every question', () => {
    expect(isGroupAnswered(firstGroup)).toBe(false);
    expect(isGroupAnswered(firstGroup, { 1: 'Alex' })).toBe(false);
    expect(isGroupAnswered(firstGroup, { 1: 'Alex', 2: '2026-12-29' })).toBe(true);
  });

  it('does not count a cleared or blank answer', () => {
    expect(isGroupAnswered(firstGroup, { 1: '', 2: '2026-12-29' })).toBe(false);
    expect(isGroupAnswered(firstGroup, { 1: '  ', 2: '2026-12-29' })).toBe(false);
  });
});

describe('createStepsReducer', () => {
  it('stays on a group that is not answered', () => {
    expect(reducer(INITIAL_STATE, { type: 'next' })).toBe(INITIAL_STATE);
  });

  it('stays on the first group when going back', () => {
    expect(reducer(INITIAL_STATE, { type: 'previous' })).toBe(INITIAL_STATE);
  });

  it('keeps answers apart when two groups use the same question id', () => {
    const first = reducer(INITIAL_STATE, { type: 'answer', groupId: 1, questionId: 1, value: 'Alex' });
    const second = reducer(first, { type: 'answer', groupId: 2, questionId: 1, value: 'yes' });

    expect(second.answers).toEqual({ 1: { 1: 'Alex' }, 2: { 1: 'yes' } });
  });

  it('stops at the outro', () => {
    const onOutro = { stepIndex: testForm.groups.length, answers: {} };

    expect(reducer(onOutro, { type: 'next' })).toBe(onOutro);
  });
});
