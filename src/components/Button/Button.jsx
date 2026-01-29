import styled from "styled-components";

const ButtonCard = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.3s;
  gap: 0.5rem;
  border: none;
  font-size: 0.875rem;

  &:hover {
    transform: translateY(-3px);
  }

  &#disabled {
    pointer-events: none;
    opacity: 0.5;
  }

  &.secundaryBtn {
    background-color: ${({ theme }) => theme.colors.white};
    border: 1.7px solid ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.text};
  }

  &.primaryBtn {
    background-color: ${({ theme }) => theme.colors.primary};
    color: #ffffff;
  }

  &.dangerBtn {
    background: #fee2e2;
    color: #b91c1c;
  }
`;

export default function Button({ icon, text, className, onClick, disabled }) {
  const id = disabled ? "disabled" : "";

  return (
    <ButtonCard className={className} onClick={onClick} id={id}>
      {icon} {text}
    </ButtonCard>
  );
}
