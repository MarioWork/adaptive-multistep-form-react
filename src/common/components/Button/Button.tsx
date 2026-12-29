import styled from 'styled-components';

const Button = styled.button`
  min-width: 130px;
  height: 40px;
  padding: 0 1em;
  border: none;
  border-radius: 25px;
  background-color: var(--color-accent);
  color: var(--color-page);
  font: inherit;
  box-shadow: 0 8px 15px rgb(0 0 0 / 10%);
  cursor: pointer;

  &:hover:not(:disabled) {
    opacity: 0.8;
  }

  &:focus-visible {
    outline: 3px solid var(--color-page);
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
`;

export default Button;
