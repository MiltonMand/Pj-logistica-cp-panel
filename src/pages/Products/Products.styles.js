import styled from "styled-components";
import { GlobalContainer } from "../../styles/GlobalStyles";

export const Container = styled(GlobalContainer)``;

export const Content = styled.div`
  margin: 2.5rem 0;
`;

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
`;

export const ProductCard = styled.div`
  position: relative;
  background: linear-gradient(180deg, #ffffff, #f9fafb);
  border-radius: ${({theme}) => theme.radius.md};
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;

  ${({ hasDiscount }) =>
    hasDiscount &&
    `
      border: 2px solid #ef4444;
    `}

  &:hover {
    transform: translateY(-8px);
    box-shadow: ${({theme}) => theme.shadow.md};
  }

  .discount-badge {
    position: absolute;
    top: 14px;
    left: 14px;
    background: linear-gradient(135deg, #ef4444, #f97316);
    color: #fff;
    padding: 6px 14px;
    font-size: 0.85rem;
    font-weight: 800;
    border-radius: 999px;
    box-shadow: 0 6px 14px rgba(239, 68, 68, 0.45);
    z-index: 2;
  }
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 210px;
  object-fit: cover;
  background: #f3f4f6;
`;

export const ProductInfo = styled.div`
  padding: 16px;

  .actions {
    display: flex;
    gap: 10px;
    margin-top: 14px;
  }
`;

export const ProductCategory = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  color: ${({theme}) => theme.colors.primary};
  text-transform: uppercase;
`;

export const ProductName = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  margin: 6px 0;
  color: #111827;
`;

export const ProductPrice = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .old-price {
    font-size: 0.85rem;
    color: #9ca3af;
    text-decoration: line-through;
  }

  .final-price {
    font-size: 1.3rem;
    font-weight: 800;
    color: #1f2937;
  }

  .saved {
    font-size: 0.8rem;
    font-weight: 600;
    color: #16a34a;
  }
`;

export const ModalGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};

  strong {
    color: ${({ theme }) => theme.colors.gray900};
  }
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

