import styled from "styled-components";

export const GlobalContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 3%;
  margin-top: 8rem;

  >h1 {
    color: ${({ theme }) => theme.colors.primaryDark};
  }

  >p {
    color: ${({ theme }) => theme.colors.text};
    margin: 1rem 0;
  }
`;
