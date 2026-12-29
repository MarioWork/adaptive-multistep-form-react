import { Fragment } from 'react';
import styled from 'styled-components';
import type { QuestionGroup } from '@app-types/models';
import type { Answers } from '../types/answers.type';

type Props = {
  groups: QuestionGroup[];
  answers: Answers;
};

function AnswerSummary({ groups, answers }: Props) {
  return groups.map(({ id, title, questions }) => (
    <Section key={id}>
      <h2>{title}</h2>
      <dl>
        {questions.map((question) => (
          <Fragment key={question.id}>
            <dt>{question.title}</dt>
            <dd>{answers[id]?.[question.id]}</dd>
          </Fragment>
        ))}
      </dl>
    </Section>
  ));
}

export default AnswerSummary;

const Section = styled.section`
  padding-bottom: 1rem;

  h2 {
    font-size: 1.1rem;
  }

  dt {
    padding-top: 0.5rem;
    font-size: 0.9rem;
  }

  dd {
    font-weight: 700;
    overflow-wrap: anywhere;
  }
`;
