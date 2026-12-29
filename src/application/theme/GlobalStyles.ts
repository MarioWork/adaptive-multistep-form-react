import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    --color-page: #282a3a;
    --color-card: #bebebe;
    --color-accent: #c69749;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: var(--color-page);
    color: var(--color-page);
    font-family: 'Roboto', sans-serif;
    font-weight: 500;
  }
`;

export default GlobalStyles;
