import styled from "styled-components";
import { GlobalContainer } from "../../styles/GlobalStyles";

export const Container = styled(GlobalContainer)``;

export const Content = styled.div`
  margin: 2.5rem 0;
  
  .note {
    margin-top: 1.3rem;
  }
`;

export const Section = styled.div`
  background: #ffffff;
  border-radius: 18px;
  padding: 20px;
  margin-bottom: 24px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.06);

`;

export const SectionHeader = styled.h2`
  font-size: 1.1rem;
  font-weight: 800;
  margin-bottom: 16px;
`;

export const Toggle = styled.button`
  background: ${({ active }) =>
    active
      ? "linear-gradient(135deg, #16a34a, #15803d)"
      : "linear-gradient(135deg, #dc2626, #991b1b)"};
  color: #fff;
  border: none;
  padding: 14px 26px;
  border-radius: 999px;
  font-weight: 900;
  cursor: pointer;
`;

export const FieldGroup = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  select {
    padding: 10px;
    border-radius: 10px;
    border: 1px solid #d1d5db;
  }
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 6px;
`;

export const Input = styled.input`
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
`;

export const DaySelector = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 16px;
`;

export const DayButton = styled.button`
  padding: 8px 14px;
  border-radius: 999px;
  border: 2px solid ${({ active }) => (active ? "#2563eb" : "#e5e7eb")};
  background: ${({ active }) => (active ? "#eff6ff" : "#fff")};
  font-weight: 700;
  cursor: pointer;
`;

export const LocationBox = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f9fafb;
  padding: 16px;
  border-radius: 14px;

  button {
    background: #2563eb;
    color: #fff;
    border: none;
    padding: 10px 14px;
    border-radius: 12px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
  }
`;

export const SaveButton = styled.button`
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #fff;
  border: none;
  padding: 14px 22px;
  border-radius: 14px;
  font-weight: 800;
  cursor: pointer;
`;

export const PaymentInput = styled.input`
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
  font-size: 0.9rem;
`;

export const PaymentCard = styled.div`
  background: ${({ active }) => (active ? "#f0f9ff" : "#f9fafb")};
  border: 2px solid ${({ active }) => (active ? "#2563eb" : "#e5e7eb")};
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 16px;
  transition: all 0.3s ease;
`;

export const PaymentHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;

  .title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 1rem;
  }
`;

export const PaymentToggle = styled.label`
  position: relative;
  width: 42px;
  height: 22px;

  input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  span {
    position: absolute;
    cursor: pointer;
    background: #d1d5db;
    border-radius: 999px;
    inset: 0;
    transition: 0.3s;
  }

  span::before {
    content: "";
    position: absolute;
    height: 18px;
    width: 18px;
    left: 2px;
    top: 2px;
    background: white;
    border-radius: 50%;
    transition: 0.3s;
  }

  input:checked + span {
    background: #2563eb;
  }

  input:checked + span::before {
    transform: translateX(20px);
  }
`;

export const FeeBox = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;

  div {
    background: #f9fafb;
    padding: 14px;
    border-radius: 12px;
    text-align: center;

    span {
      font-size: 0.8rem;
      color: #6b7280;
    }

    strong {
      display: block;
      font-size: 1.2rem;
      margin-top: 4px;
    }
  }

  .total {
    background: #ecfeff;
    border: 2px solid #06b6d4;

    strong {
      color: #0e7490;
    }
  }
`;
