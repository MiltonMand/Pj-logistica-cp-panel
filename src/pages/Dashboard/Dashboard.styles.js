import styled from "styled-components";
import { GlobalContainer } from "../../styles/GlobalStyles";

export const Container = styled(GlobalContainer)``;

export const Content = styled.div`
  margin: 2.5rem 0;
`;

export const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
`;

export const Deliveries = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};

`;

export const Title = styled.h2`
  margin-top: 3rem;
  color: ${({ theme }) => theme.colors.gray900};
`;
