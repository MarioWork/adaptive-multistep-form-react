import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import GlobalStyles from '@application/theme/GlobalStyles';
import type { Form } from '@app-types/models';
import formFile from '@data/form.json';
import MultiStepForm from '@pages/MultiStepForm';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalStyles />
    <MultiStepForm form={formFile.form as Form} />
  </StrictMode>,
);
