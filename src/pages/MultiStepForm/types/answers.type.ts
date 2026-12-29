// Keyed by group id, then question id: question ids only have to be unique inside their group.
export type GroupAnswers = Record<number, string>;

export type Answers = Record<number, GroupAnswers>;
