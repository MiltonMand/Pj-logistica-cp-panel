import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../../services/api";
import showMessage from "../../../utils/showMessage";
import { provinces } from "../../../utils/selectLocation";

import {
  Container,
  FormWrapper,
  Title,
  Input,
  FileInput,
  Select,
  Button,
  FileLabel,
  AccountTag,
} from "./Signup.styles";

const Signup = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    companyName: "",
    ownerName: "",
    phone: "",
    personalNuit: "",
    companyNuit: "",
    district: "",
    province: "",
    businessType: "",
  });

  const [ownerFiles, setOwnerFiles] = useState(null); // FileList
  const [businessFile, setLicenseFile] = useState(null); // File
  const [message, setMessage] = useState({ status: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [listDistricts, setListDistricts] = useState([]);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name == "province") {
      const provinceSelected = provinces.find((p) => p.province == value);
      setListDistricts(provinceSelected.districts);
    }
  };

  const handleOwnerFilesChange = (e) => {
    setOwnerFiles(e.target.files);
  };

  const handleLicenseFileChange = (e) => {
    setLicenseFile(e.target.files[0] || null);
  };

  const validate = () => {
    const {
      email,
      password,
      companyName,
      ownerName,
      phone,
      personalNuit,
      companyNuit,
      district,
      province,
      businessType,
    } = formData;

    if (
      !companyName ||
      !password ||
      !email ||
      !phone ||
      !province ||
      !district ||
      !businessType ||
      !ownerName
    ) {
      setMessage({
        status: "error",
        message: "Campos obrigatórios faltando.",
      });
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage({
        status: "error",
        message: "E-mail inválido.",
      });
      return false;
    }

    if (password && password.length < 6) {
      setMessage({
        status: "error",
        message: "A senha deve ter pelo menos 6 caracteres.",
      });
      return false;
    }

    // Validação de NUIT (apenas números, 9–12 dígitos)
    const nuitRegex = /^\d{9,12}$/;
    if (personalNuit && !nuitRegex.test(personalNuit)) {
      setMessage({
        status: "error",
        message: "NUIT Pessoal deve ter 9 a 12 dígitos numéricos.",
      });
      return false;
    }
    if (companyNuit && !nuitRegex.test(companyNuit)) {
      setMessage({
        status: "error",
        message: "NUIT da Empresa deve ter 9 a 12 dígitos numéricos.",
      });
      return false;
    }

    // Validação de arquivos
    if (!ownerFiles || ownerFiles.length < 3) {
      setMessage({
        status: "error",
        message:
          "Envie pelo menos 2 imagens do documento do proprietário (frente e verso) e uma selfe.",
      });
      return false;
    }

    if (!businessFile) {
      setMessage({
        status: "error",
        message: "A imagem da empresa ou dos produtos e obrigatoria.",
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const payload = new FormData();

    // Adicionar campos de texto
    Object.entries(formData).forEach(([key, value]) => {
      if (value) payload.append(key, value);
    });

    // Adicionar arquivos do proprietário (frente e verso)
    for (let i = 0; i < ownerFiles.length; i++) {
      payload.append("OWNER_ID", ownerFiles[i]);
    }

    // Adicionar alvará/licença da empresa
    payload.append("BUSINESS_ID", businessFile);

    setLoading(true);
    try {
      const res = await api.post("/signup", payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      const data = res.data;

      if (data.status == "error") {
        setMessage({
          status: "error",
          message: data.message,
        });
        return;
      }

      setMessage({
        status: "success",
        message: data.message,
      });

      navigate("/verify", { state: { email: formData.email } });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Erro ao criar conta. Verifique os dados e tente novamente.";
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
        <Title>Cadastro</Title>
        <form onSubmit={handleSubmit}>
          {/* Campos de texto */}
          <Input
            name="companyName"
            type="text"
            placeholder="Nome da Empresa *"
            value={formData.companyName}
            onChange={handleChange}
            required
          />
          <Input
            name="ownerName"
            type="text"
            placeholder="Nome do Proprietário *"
            value={formData.ownerName}
            onChange={handleChange}
            required
          />
          <Input
            name="email"
            type="email"
            placeholder="Email *"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <Input
            name="password"
            type="password"
            placeholder="Senha *"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <Input
            name="personalNuit"
            type="text"
            placeholder="NUIT Pessoal (opcional)"
            value={formData.personalNuit}
            onChange={handleChange}
          />
          <Input
            name="companyNuit"
            type="text"
            placeholder="NUIT da Empresa (opcional)"
            value={formData.companyNuit}
            onChange={handleChange}
          />
          <Select
            name="province"
            value={formData.province}
            onChange={handleChange}
            required>
            <option>-----Escolha sua provincia-----</option>
            {provinces &&
              provinces.map((province) => (
                <option key={Math.random()} value={province.province}>
                  {province.province}
                </option>
              ))}
          </Select>
          <Select
            name="district"
            value={formData.district}
            onChange={handleChange}
            required>
            <option>-----Escolha seu distrto-----</option>
            {listDistricts &&
              listDistricts.map((district) => (
                <option key={Math.random()} value={district.district}>
                  {district.district}
                </option>
              ))}
          </Select>
          <Input
            name="phone"
            type="tel"
            placeholder="Telefone *"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <Select
            name="businessType"
            value={formData.businessType}
            onChange={handleChange}
            required>
            <option value="">Tipo de Negócio *</option>
            <option value="supermarket">Comércio</option>
            <option value="servicos">Serviços</option>
            <option value="industria">Indústria</option>
            <option value="agricultura">Agricultura</option>
            <option value="outro">Outro</option>
          </Select>

          {/* Uploads */}
          <FileLabel htmlFor="ownerId">
            Documento do Proprietário (frente, verso e selfe) *
          </FileLabel>
          <FileInput
            id="ownerId"
            type="file"
            accept="image/*"
            multiple
            onChange={handleOwnerFilesChange}
            required
          />

          <FileLabel htmlFor="businessId">
            Foto da Empresa ou dos produtos *
          </FileLabel>
          <FileInput
            id="businessId"
            type="file"
            accept="image/*,.pdf"
            onChange={handleLicenseFileChange}
            required
          />

          <Button type="submit" disabled={loading}>
            {loading ? "Enviando..." : "Cadastrar"}
          </Button>
        </form>
        <AccountTag>
          Ja tem conta? <Link to="/signin">Acessar minha conta.</Link>
        </AccountTag>
      </FormWrapper>
    </Container>
  );
};

export default Signup;
