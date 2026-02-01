import styled from "styled-components";
import Button from "../Button/Button";
import { FaX } from "react-icons/fa6";

const ModalCard = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 5000;
  transition: 0.3s esae;

  .close {
    background: ${({ theme }) => theme.colors.gray200};
    border: none;
    color: ${({ theme }) => theme.colors.gray700};
    cursor: pointer;
  }
`;

const Content = styled.div`
  background: white;
  border-radius: ${({ theme }) => theme.radius.md};
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: ${({ theme }) => theme.shadow.md};
  transform: scale(0.9);
  transition: 0.3s ease;
`;

const ModalHeader = styled.div`
  padding: 1.3rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray500};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ModalTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
`;

const Body = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Footer = styled.div`
  padding: 1.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.gray500};
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
`;

export default function Modal({ title, children, onClose }) {
  return (
    <ModalCard>
      <Content>
        <ModalHeader>
          <ModalTitle>{title}</ModalTitle>
          <Button
            className="close"
            onClick={onClose}
            icon={<FaX />}
            text=""
          />
        </ModalHeader>
        <Body>{children}</Body>
        <Footer>
          <Button
            className="close"
            onClick={onClose}
            icon={<FaX />}
            text=""
          />
        </Footer>
      </Content>
    </ModalCard>
  );
}
