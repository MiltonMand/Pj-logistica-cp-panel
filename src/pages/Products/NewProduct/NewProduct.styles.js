import styled from "styled-components";
import { GlobalContainer } from "../../../styles/GlobalStyles";

export const Container = styled(GlobalContainer)``;

export const Content = styled.div`
  margin: 2.5rem 0;
`;

export const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

export const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1.7px solid #ddd;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 0.875rem;

  &:focus {
    outline: none;
    border-color:  ${({ theme }) => theme.colors.primary};
  }
`;

export const FileInput = styled(Input)`
  padding: 0.5rem;

  &:focus {
    outline-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;

  &:focus {
    outline-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1.7px solid #ddd;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 0.875rem;

  &:focus {
    outline: none;
    border-color:  ${({ theme }) => theme.colors.primary};
  }
`;

