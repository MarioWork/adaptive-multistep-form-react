import styled from 'styled-components';

// The grey card every step is drawn on. Only its Body scrolls, so there is never a second scrollbar.
export const Page = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 100dvh;
  padding: 1rem;
`;

export const Card = styled.main`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: min(500px, 100%);
  height: min(600px, calc(100dvh - 4rem));
  padding: 2rem 1rem;
  border-radius: 25px;
  background: var(--color-card);
  box-shadow: 10px 0 70px rgb(153 153 153 / 25%);
`;

export const Header = styled.header`
  text-align: center;
`;

export const Body = styled.div`
  flex: 1;
  min-height: 0;
  padding: 0 0.75rem;
  overflow-y: auto;
`;

export const Actions = styled.footer`
  display: flex;
  justify-content: space-evenly;
  gap: 1rem;
`;

export const Hint = styled.p`
  font-size: 0.85rem;
`;

export const Footnote = styled.small`
  color: white;
`;
