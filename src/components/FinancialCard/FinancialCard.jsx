import styled from "styled-components";

const Card = styled.div`
  background-color: #ffffff;
  border-radius: ${({ theme }) => theme.radius.md};
  border-left: 4px solid ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.shadow.md};

  h2 {
    margin: 1.3rem 0;
    font-size: 1.8rem;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.gray800};
  }

  p {
    color: ${({ theme }) => theme.colors.gray600};
  }
`;

const Icon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.primaryLight};
  width: 45px;
  height: 45px;
  border-radius: 50%;
  padding: 10px;

  .icon {
    font-size: 1.5rem;
    color: ${({ theme }) => theme.colors.primary};
  }
`;


export default function FinancialCard({icon, desc, value}) {
  return (
    <Card>
      <Icon>
        {icon}
      </Icon>
      <h2>{value}</h2>
      <p>{desc}</p>
    </Card>
  );
}
