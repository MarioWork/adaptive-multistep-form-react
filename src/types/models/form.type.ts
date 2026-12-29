import type { QuestionTypeUtil } from '../utility';

// The shape of data/form.json.
export interface Question {
  id: number;
  title: string;
  description?: string;
  type: QuestionTypeUtil;
}

export interface QuestionGroup {
  id: number;
  title: string;
  description?: string;
  questions: Question[];
}

export interface Outro {
  title: string;
  description?: string;
}

export interface Form {
  id: number;
  title: string;
  description?: string;
  groups: QuestionGroup[];
  outro: Outro;
}
