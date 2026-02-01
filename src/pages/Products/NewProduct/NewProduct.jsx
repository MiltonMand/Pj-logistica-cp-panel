import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../../services/api";
import Button from "../../../components/Button/Button";
import showMessage from "../../../utils/showMessage";

import {
  Container,
  Content,
  Form,
  FormGroup,
  Label,
  Input,
  Select,
  FileInput,
  TextArea,
} from "./NewProduct.styles";
import { FaCheckDouble } from "react-icons/fa";

const AddProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    category: "other",
    name: "",
    description: "",
    price: "",
    weight: "",
    dimensions: "",
    discount: "",
    stock: "",
  });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState({ status: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0] || null);
  };

  const validate = () => {
    const { category, name, price, stock } = formData;

    if (!category || !name || !price || !stock) {
      setMessage({
        status: "error",
        message: "Campos obrigatórios faltando.",
      });
      return false;
    }

    if (!image) {
      setMessage({
        status: "error",
        message: "Imagem do produto e obrigatoria.",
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
    payload.append("PRODUCT_IMAGE", image);

    setLoading(true);
    try {
      const res = await api.post("/product", payload);
      const data = res.data;

      console.log(data);
      setMessage({
        status: "success",
        message: data.message,
      });
      navigate("/products");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Erro ao cadastrar produto. Verifique os dados e tente novamente.";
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
      <h1>Adicionar Produto</h1>
      <p>Lorem ipsum dolor sit amet consectetur</p>

      <Content>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Nome *</Label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Categoria *</Label>
            <Select
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required>
              <option value="">Categoria do Produto *</option>
              <option value="electronics">Eletronicos</option>
              <option value="fashion">Moda</option>
              <option value="beauty">Beleza e Saude</option>
              <option value="home">Case e Decoracao</option>
              <option value="sports">Esporte e Lazer</option>
              <option value="food">Alimentos e Bebidas</option>
              <option value="kids">Infantil</option>
              <option value="other">Outro</option>
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>Preço (R$) *</Label>
            <Input
              type="number"
              step="0.01"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Estoque *</Label>
            <Input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>URL da Imagem *</Label>
            <FileInput
              id="image"
              name="image"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Descrição</Label>
            <TextArea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="(Opcional)"
            />
          </FormGroup>

          <FormGroup>
            <Label>Peso (kg)</Label>
            <Input
              type="number"
              step="0.01"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="(Opcional)"
            />
          </FormGroup>

          <FormGroup>
            <Label>Dimensões (L x A x P)</Label>
            <Input
              type="text"
              name="dimensions"
              value={formData.dimensions}
              onChange={handleChange}
              placeholder="ex: 30x20x10 (Opcional)"
            />
          </FormGroup>

          <FormGroup>
            <Label>Desconto (%)</Label>
            <Input
              type="number"
              min="0"
              max="100"
              name="discount"
              value={formData.discount}
              onChange={handleChange}
              placeholder="(Opcional)"
            />
          </FormGroup>

          <Button
            disabled={loading}
            className="primaryBtn"
            onClick={handleSubmit}
            icon={<FaCheckDouble className="icon" />}
            text={loading ? "Enviando..." : "Cadastrar"}
          />
        </Form>
      </Content>
    </Container>
  );
};

export default AddProduct;
