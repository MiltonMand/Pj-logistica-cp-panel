import styled from "styled-components";
import { GlobalContainer } from "../../styles/GlobalStyles";

export const Container = styled(GlobalContainer)``;

export const Content = styled.div`
  margin: 2.5rem 0;
`;

export const ButtondCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: end;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

export const Input = styled.input`
  display: inline-block;
  width: 200px;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: ${({ theme }) => theme.radius.md};
  font-size: 1rem;

  &:focus {
    outline-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Cards = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;
