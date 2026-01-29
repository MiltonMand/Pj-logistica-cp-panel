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
} from "./Signin.styles";

const Signin = () => {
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
      const res = await api.post("/signin", { email, password });
      const data = res.data;

      if (data.status == "error") {
        setMessage({
          status: "error",
          message: data.message,
        });
        return;
      }

      if (!data.company.isEmailVerified) {
        setMessage({
          status: "error",
          message: "Email nao verificado",
        });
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
      localStorage.setItem("user", JSON.stringify(res.data.company));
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
        <Title>Login</Title>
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
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </Button>
        </form>
        <AccountTag>
          Nao tem conta? <Link to="/signup">Criar uma conta.</Link>
        </AccountTag>
      </FormWrapper>
    </Container>
  );
};

export default Signin;
