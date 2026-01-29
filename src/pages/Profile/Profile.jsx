import { useState } from "react";
import { useNavigate } from "react-router-dom";

import showMessage from "../../utils/showMessage";
import Button from "../../components/Button/Button";

import {
  Container,
  Content,
  ProfileCard,
  Avatar,
  FieldGroup,
  Field,
  Label,
  Input,
  ButtonGroup,
} from "./Profile.styles";

import { FiLogOut, FiUser } from "react-icons/fi";
import { FaEdit } from "react-icons/fa";

// Usuário DEMO para testes
const demoUser = {
  id: 1,
  name: "Milton Mand",
  email: "milton@empresa.co.mz",
  phone: "+258 84 000 0000",
  role: "Administrador",
};

export default function Profile() {
  const navigate = useNavigate();

  const [company, setCompany] = useState(demoUser);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState({ status: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCompany((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setLoading(true);
    // Aqui futuramente:
    // api.put('/profile', user)

    setEditing(false);
    alert("Perfil atualizado com sucesso!");
    setLoading(false);
  };

  const handleLogout = () => {
    setMessage({
      status: "success",
      message: "Erro ao editar produto.",
    });
    // Futuro:
    // remover cookie / token
    navigate("/signin");
  };

  if (message.message) {
    showMessage(message.message, message.status);
    setMessage({ status: "", message: "" });
  }

  return (
    <Container>
      <h1>Meu Perfil</h1>
      <p>Gerencie suas informações pessoais</p>

      <Content>
        <ProfileCard>
          <Avatar>
            <FiUser />
          </Avatar>

          <FieldGroup>
            <Field>
              <Label>Nome Pessoal</Label>
              <Input
                name="OwernNane"
                value={company.name}
                onChange={handleChange}
                disabled={!editing}
              />
            </Field>

            <Field>
              <Label>Nome da Empresa</Label>
              <Input
                name="companyName"
                value={company.name}
                onChange={handleChange}
                disabled={!editing}
              />
            </Field>

            <Field>
              <Label>Email</Label>
              <Input
                name="email"
                value={company.email}
                onChange={handleChange}
                disabled
              />
            </Field>

            <Field>
              <Label>Provincia</Label>
              <Input
                name="province"
                value={company.phone}
                onChange={handleChange}
                disabled={!editing}
              />
            </Field>

            <Field>
              <Label>Distrito</Label>
              <Input
                name="district"
                value={company.phone}
                onChange={handleChange}
                disabled={!editing}
              />
            </Field>

            <Field>
              <Label>Telefone</Label>
              <Input
                name="phone"
                value={company.phone}
                onChange={handleChange}
                disabled={!editing}
              />
            </Field>

            <Field>
              <Label>Cargo</Label>
              <Input name="role" value={company.role} disabled />
            </Field>
          </FieldGroup>

          <ButtonGroup>
            {!editing ? (
              <Button
                className="primaryBtn"
                onClick={() => setEditing(true)}
                icon={<FaEdit className="icon" />}
                text={loading ? "Enviando..." : "Editar Perfil"}
              />
            ) : (
              <Button
                disabled={loading}
                className="primaryBtn"
                onClick={handleSave}
                icon={<FaEdit className="icon" />}
                text={loading ? "Enviando..." : "Salvar Alterações"}
              />
            )}

            <Button
              disabled={loading}
              className="dangerBtn"
              onClick={handleSave}
              icon={<FiLogOut />}
              text={loading ? "Deslogando..." : "Logout"}
            />
          </ButtonGroup>
        </ProfileCard>
      </Content>
    </Container>
  );
}
