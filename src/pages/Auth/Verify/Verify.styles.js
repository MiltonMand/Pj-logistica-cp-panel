import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const FormWrapper = styled.div`
  background: #ffffff;
  padding: 2rem;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.md};
  width: 100%;
  max-width: 500px;
`;

export const Title = styled.h2`
  text-align: center;
  margin-bottom: 2rem;
  color: ${({ theme }) => theme.colors.primaryDark};
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 1rem;
  border: 1px solid #ddd;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 1rem;
  text-align: center;
  letter-spacing: 8px;
  font-family: monospace;

  &:focus {
    outline-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 0.75rem;
  background-color:  ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  &:hover:not(:disabled) {
    background-color:  ${({ theme }) => theme.colors.primaryDark};
  }
`;

export const InfoText = styled.p`
  text-align: center;
  margin-bottom: 1.5rem;
  color: #555;
`;
