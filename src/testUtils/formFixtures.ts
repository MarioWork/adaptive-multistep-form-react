import type { Form } from '@app-types/models';

export const testForm: Form = {
  id: 1,
  title: 'Trip planner',
  groups: [
    {
      id: 1,
      title: 'You',
      questions: [
        { id: 1, title: 'Your name?', description: 'First name only', type: 'text' },
        { id: 2, title: 'Leaving on?', type: 'date' },
      ],
    },
    {
      id: 2,
      title: 'The trip',
      questions: [
        // Same id as a question in the first group, on purpose.
        { id: 1, title: 'Taking a dog?', type: 'boolean' },
        { id: 2, title: 'How many bags?', type: 'number' },
      ],
    },
    { id: 3, title: 'Last things', questions: [{ id: 1, title: 'Window seat?', type: 'boolean' }] },
  ],
  outro: { title: 'All done', description: 'Press submit' },
};
