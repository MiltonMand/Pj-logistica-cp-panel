import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../../services/api";
import showMessage from "../../../utils/showMessage";

import {
  Container,
  FormWrapper,
  Title,
  Input,
  Button,
  AccountTag,
} from "./Recover.styles";

const Recover = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState({ status: "", message: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ status: "", message: "" });

    if (!email || !password) {
      setMessage({
        status: "error",
        message: "Por favor, preencha todos os campos.",
      });
      return;
    }

    if (!validateEmail(email)) {
      setMessage({
        status: "error",
        message: "Por favor, insira um e-mail válido.",
      });
      return;
    }

    if (password.length < 6) {
      setMessage({
        status: "error",
        message: "A senha deve ter pelo menos 6 caracteres.",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/forgot-password", {
        email,
        newPassword: password,
      });
      const data = res.data;

      if (data.status == "error") {
        setMessage({
          status: "error",
          message: data.message,
        });
        return;
      }

      if (!data.company.isEmailVerified) {
        navigate("/verify", { state: { email: data.company.email } });
        return;
      }

      if (!data.company.isApproved) {
        setMessage({
          status: "error",
          message: "Conta ainda nao aprovada.",
        });
        return;
      }

      setMessage({
        status: "success",
        message: data.message,
      });
      navigate("/");
    } catch (err) {
      console.log(err);
      const msg =
        err.response?.data?.message || "Erro ao fazer login. Tente novamente.";
      setMessage({
        status: "error",
        message: msg,
      });
    } finally {
      setLoading(false);
    }
  };

  if (message.message) {
    showMessage(message.message, message.status);
    setMessage({ status: "", message: "" });
  }

  return (
    <Container>
      <FormWrapper>
        <Title>Recuperar Senha</Title>
        <form onSubmit={handleSubmit}>
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder="Nova Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Enviando..." : "Enviar"}
          </Button>
        </form>
        <AccountTag>
          Nao tem conta? <Link to="/signup">Criar uma conta.</Link>
        </AccountTag>
      </FormWrapper>
    </Container>
  );
};

export default Recover;
