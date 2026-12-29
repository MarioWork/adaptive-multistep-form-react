export const QuestionTypeUtil = {
  TEXT: 'text',
  NUMBER: 'number',
  DATE: 'date',
  BOOLEAN: 'boolean',
} as const;

export type QuestionTypeUtil = (typeof QuestionTypeUtil)[keyof typeof QuestionTypeUtil];
