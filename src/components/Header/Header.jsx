import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiChevronDown, FiUser, FiLogOut } from "react-icons/fi";
import {
  HeaderContainer,
  Logo,
  Nav,
  NavList,
  NavItem,
  NavLink,
  MobileMenuButton,
  Dropdown,
  DropdownContent,
  UserAvatar,
  SidebarOverlay,
  SidebarNav,
} from "./Header.styles";

const usuarioLogado = { nome: "João Silva", email: "johnstak82@gmail.com" };

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown == name ? null : name);
  };

  const toggleProfile = () => setIsProfileOpen(!isProfileOpen);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setIsProfileOpen(false);
    navigate("/signin");
  };

  const getInitials = (nome) => {
    return nome
      .split(" ")
      .slice(0, 2)
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const initials = usuarioLogado ? getInitials(usuarioLogado.nome) : "??";

  return (
    <>
      <HeaderContainer>
        <Logo to="/">Cp-Panel</Logo>

        {/* Menu desktop */}
        <Nav $isDesktop>
          <NavList>
            <NavItem>
              <NavLink to="/">Dashboard</NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/financial">Finanças</NavLink>
            </NavItem>
            <NavItem>
              <NavLink to="/deliveries">Entregas</NavLink>
            </NavItem>

            <NavItem
              onMouseEnter={() => toggleDropdown("products")}
              onMouseLeave={() => toggleDropdown(null)}>
              <NavLink onClick={() => toggleDropdown("products")}>
                Produtos <FiChevronDown size={14} />
              </NavLink>
              <Dropdown $isOpen={openDropdown == "products"}>
                <DropdownContent>
                  <Link to="/products">Meus produtos</Link>
                  <Link to="/products/new">Novo produto</Link>
                </DropdownContent>
              </Dropdown>
            </NavItem>

            <NavItem>
              <NavLink to="/settings">Configurações</NavLink>
            </NavItem>
          </NavList>
        </Nav>

        {/* Avatar desktop */}
        <div style={{ position: "relative" }}>
          <UserAvatar onClick={() => navigate("profile")}>
            {initials}
          </UserAvatar>
        </div>

        {/* Botão menu mobile */}
        <MobileMenuButton onClick={toggleSidebar}>
          <FiMenu size={24} />
        </MobileMenuButton>
      </HeaderContainer>

      {/* Overlay escuro ao abrir sidebar */}
      <SidebarOverlay $isOpen={isSidebarOpen} onClick={closeSidebar} />

      {/* Sidebar lateral */}
      <SidebarNav $isOpen={isSidebarOpen}>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            padding: "1rem",
          }}>
          <button
            onClick={closeSidebar}
            style={{
              background: "none",
              border: "none",
              fontSize: "1.7rem",
              cursor: "pointer",
            }}>
            <FiX />
          </button>
        </div>
        <NavList>
          <NavItem>
            <NavLink to="/" onClick={closeSidebar}>Dashboard</NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/financial" onClick={closeSidebar}>Finanças</NavLink>
          </NavItem>

          <NavItem>
            <NavLink to="/deliveries" onClick={closeSidebar}>Entegas</NavLink>
          </NavItem>

          <NavItem
            onMouseEnter={() => toggleDropdown("products")}
            onMouseLeave={() => toggleDropdown(null)}>
            <NavLink onClick={() => toggleDropdown("products")}>
              Produtos <FiChevronDown size={14} />
            </NavLink>
            <Dropdown $isOpen={openDropdown == "products"}>
              <DropdownContent>
                <Link to="/products" onClick={closeSidebar}>Meus produtos</Link>
                <Link to="/products/new" onClick={closeSidebar}>Novo produto</Link>
              </DropdownContent>
            </Dropdown>
          </NavItem>

          <NavItem>
            <NavLink to="/settings" onClick={closeSidebar}>Configurações</NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/profile" onClick={closeSidebar}>
              <FiUser size={16} /> Meu Perfil
            </NavLink>
          </NavItem>
        </NavList>
      </SidebarNav>
    </>
  );
};

export default Header;
