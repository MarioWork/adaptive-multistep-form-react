import type { Form } from '@app-types/models';
import { Footnote, Page } from './components/Card';
import GroupStep from './components/GroupStep';
import OutroStep from './components/OutroStep';
import { useMultiStepForm } from './hooks/useMultiStepForm';

type Props = {
  form: Form;
};

// Builds itself from the form it is given: one step per group, then the outro.
function MultiStepForm({ form }: Props) {
  const { group, groupAnswers, answers, stepNumber, canGoBack, canGoNext, goNext, goBack, answerQuestion } =
    useMultiStepForm(form.groups);

  return (
    <Page>
      {group ? (
        <GroupStep
          form={form}
          group={group}
          answers={groupAnswers}
          stepNumber={stepNumber}
          canGoBack={canGoBack}
          canGoNext={canGoNext}
          onAnswer={answerQuestion}
          onBack={goBack}
          onNext={goNext}
        />
      ) : (
        <OutroStep form={form} answers={answers} onBack={goBack} />
      )}
      <Footnote>No information is stored</Footnote>
    </Page>
  );
}

export default MultiStepForm;
