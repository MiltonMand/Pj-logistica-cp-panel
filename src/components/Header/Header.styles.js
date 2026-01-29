import styled from "styled-components";
import { Link } from "react-router-dom";

export const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 3%;
  max-width: 1280px;
  background-color: #ffffff;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1002;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

export const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryDark};
  }
`;

export const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  font-size: 1.5rem;

  @media (max-width: 768px) {
    display: block;
  }
`;

// Menu desktop
export const Nav = styled.nav`
  @media (max-width: 768px) {
    display: none;
  }

  ${({ $isDesktop }) =>
    $isDesktop &&
    `
    display: block;
  `}
`;

export const NavList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;

  @media (min-width: 769px) {
    flex-direction: row;
    gap: 1.5rem;
  }
`;

export const NavItem = styled.li`
  position: relative;
  width: 100%;

  @media (min-width: 769px) {
    width: auto;
  }
`;

export const NavLink = styled(Link)`
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  padding: 0.5rem 0;
  display: block;
  font-size: 1rem;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.primaryDark};
  }

  & > button {
    background: none;
    border: none;
    color: ${({ theme }) => theme.colors.primaryDark};
    font: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0;
    width: 100%;
    text-align: left;
  }

  @media (min-width: 769px) {
    padding: 0.5rem 0;
  }
`;

export const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  width: 200px;
  background-color: #ffffff;
  border-radius: ${({ theme }) => theme.radius.sm};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  z-index: 1000;
  display: ${({ $isOpen }) => ($isOpen ? "block" : "none")};
`;

export const DropdownContent = styled.div`
  display: flex;
  flex-direction: column;

  a {
    color: ${({ theme }) => theme.colors.text};
    padding: 0.75rem 1rem;
    text-decoration: none;
    transition: background-color 0.2s;

    &:hover {
      background-color: #f0f8ff;
    }
  }
`;

export const UserAvatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.primaryDark};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.875rem;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    display: none;
  }
`;


// --- SIDEBAR MOBILE ---
export const SidebarOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: ${({ $isOpen }) => ($isOpen ? "block" : "none")};

  @media (min-width: 769px) {
    display: none;
  }
`;

export const SidebarNav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  width: 280px;
  height: 100vh;
  background-color: #ffffff;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  z-index: 1003;
  transform: ${({ $isOpen }) =>
    $isOpen ? "translateX(0)" : "translateX(-100%)"};
  transition: transform 0.3s ease;
  overflow-y: auto;

  @media (min-width: 769px) {
    display: none;
  }

  ul {
    list-style: none;
    padding: 0 1rem;
    margin: 0;
  }

  li {
    margin: 1rem 0;
  }

  a,
  button {
    color: ${({ theme }) => theme.colors.text};
    text-decoration: none;
    font-size: 1.1rem;
    display: block;
    padding: 0.75rem 0;
    width: 100%;
    text-align: left;
    background: none;
    border: none;
    cursor: pointer;
    transition: color 0.2s;

    &:hover {
      color:${({ theme }) => theme.colors.primaryDark};
    }
  }
`;
