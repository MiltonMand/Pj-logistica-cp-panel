import styled from "styled-components";

export const Card = styled.div`
  background-color: #ffffff;
  border-radius: ${({ theme }) => theme.radius.md};
  border-left: 4px solid ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.shadow.md};

  .status {
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
  }

  &.pending {
    border-left-color: #f59e0b;

    .status {
      background-color: rgba(245, 158, 11, 0.1);
      color: #d97706;
    }
  }
  &.canceled {
    border-left-color: #e30303;

    .status {
      background-color: rgba(245, 11, 11, 0.1);
      color: #e30303;
    }
  }
  &.ongoing {
    border-left-color: #10b981;

    .status {
      background-color: rgba(34, 197, 94, 0.1);
      color: #16a34a;
    }
  }
  &.completed {
    ${({ theme }) => theme.colors.primary};

    .status {
      background-color: rgba(37, 99, 235, 0.1);
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  padding-bottom: 1.3rem;

  i {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const SubTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 2px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.25rem;
  font-weight: 600;
  margin-top: 1rem;
`;

export const Code = styled.p`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.12rem;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: 1rem;
`;

export const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 7px;

  strong {
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.gray800};
  }

  p {
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.gray600};
    font-weight: 500;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};

  strong {
    color: ${({ theme }) => theme.colors.gray900};
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 1rem;
  border: 1px solid #ddd;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 1rem;

  &:focus {
    outline-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const ProductsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const ProductCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  box-shadow: ${({ theme }) => theme.shadow.md};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => theme.spacing.md};
`;

export const Image = styled.img`
  border-radius: 3px;
  width: 25%;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex-grow: 1;
  padding-left: ${({ theme }) => theme.spacing.md};
`;

export const ProductTitle = styled.h3`
  display: flex;
  flex-direction: column;
`;

export const Quantity = styled.p`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 15%;

  p {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${({ theme }) => theme.colors.primary};
    color: #ffffff;
    width: 45px;
    height: 45px;
    border-radius: 50%;
    padding: 7px;
    font-weight: bold;
  }
`;
export const P = styled.p`
  color: ${({ theme }) => theme.colors.text};
`;
