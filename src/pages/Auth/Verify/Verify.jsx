import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../../../services/api";
import showMessage from "../../../utils/showMessage";

import {
  Container,
  FormWrapper,
  Title,
  InfoText,
  Input,
  Button,
} from "./Verify.styles";

const Verify = () => {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState({ status: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Pega o e-mail passado via estado da rota (do signup)
    if (location.state?.email) {
      setEmail(location.state.email);
    }

    navigate("/signin");
  }, [location.state, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (code.length !== 6) {
      setMessage({
        status: "error",
        message: "O código deve ter 6 dígitos.",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/verify", { email, code });
      const data = res.data;

      if (data.status == "error") {
        setMessage({
          status: "error",
          message: data.message,
        });
        return;
      }

      if (!data.company.isApproved) {
        setMessage({
          status: "success",
          message: "Conta verificada com sucesso! Mas ainda nao aprovada.",
        });
        navigate("/signin");
        return;
      }

      setMessage({
        status: "success",
        message: data.message,
      });
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "Código inválido ou expirado.";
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
        <Title>Verificar Conta</Title>
        <InfoText>
          Enviamos um código de 6 dígitos para <strong>{email}</strong>.
        </InfoText>
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            value={code}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "").slice(0, 6);
              setCode(value);
            }}
            placeholder="______"
            maxLength={6}
            inputMode="numeric"
            required
          />
          <Button type="submit" disabled={loading || code.length !== 6}>
            {loading ? "Verificando..." : "Verificar"}
          </Button>
        </form>
      </FormWrapper>
    </Container>
  );
};

export default Verify;
