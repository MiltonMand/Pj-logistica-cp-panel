import styled from "styled-components";
import { GlobalContainer } from "../../styles/GlobalStyles";

export const Container = styled(GlobalContainer)``;

export const Content = styled.div`
  margin: 2.5rem 0;
`;

export const SelectCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: end;
`;

export const Select = styled.select`
  width: 250px;
  padding: 0.75rem;
  margin-bottom: 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;

  &:focus {
    outline-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
`;
