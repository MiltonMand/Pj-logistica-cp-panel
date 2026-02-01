import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../services/api";
import Button from "../../components/Button/Button";
import Modal from "../../components/Modal/Modal";
import showMessage from "../../utils/showMessage";
import formatMZN from "../../utils/formatMZN";
import { urlBase } from "../../services/url";

import {
  Container,
  Content,
  ProductGrid,
  ProductCard,
  ProductImage,
  ProductInfo,
  ProductName,
  ProductPrice,
  ModalGroup,
  FormGroup,
  Form,
  Label,
  Input,
  Select,
  FileInput,
  TextArea,
} from "./Products.styles";

import { FiEye, FiEdit } from "react-icons/fi";
import { FaCheckDouble } from "react-icons/fa";

export default function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    category: "other",
    name: "",
    description: "",
    price: "",
    weight: "",
    dimensions: "",
    discount: 0,
    stock: "",
  });

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState({ status: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [effect, setEffect] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const res = await api.get("/products");
      const data = res.data;

      setProducts(data.products);
    };

    fetchData();
  }, [effect, products]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = new FormData();

    // Adicionar campos de texto
    Object.entries(formData).forEach(([key, value]) => {
      if (value) payload.append(key, value);
    });
    payload.append("PRODUCT_IMAGE", image);

    setLoading(true);
    try {
      const res = await api.put(`/product/${formData._id}`, payload);
      const data = res.data;

      setMessage({
        status: "success",
        message: data.message,
      });
      navigate("/products");
    } catch (err) {
      const msg = err.response?.data?.message || "Erro ao editar produto.";
      setMessage({
        status: "error",
        message: msg,
      });
    } finally {
      setLoading(false);
      setEffect(true);
      setShowEdit(false);
    }
  };

  if (message.message) {
    showMessage(message.message, message.status);
    setMessage({ status: "", message: "" });
  }

  return (
    <Container>
      <h1>Produtos</h1>
      <p>Gerencie seus produtos e promoções</p>

      <Content>
        <ProductGrid>
          {products.map((product) => {
            return (
              <ProductCard key={product._id} hasDiscount={!!product.discount}>
                {product.discount > 0 && (
                  <div className="discount-badge">-{product.discount}%</div>
                )}

                <ProductImage
                  src={`${urlBase}/product/${product._id}/image`}
                  alt={product.name}
                />

                <ProductInfo>
                  <ProductName>{product.name}</ProductName>

                  <ProductPrice>
                    {product.discount && product.salePrice ? (
                      <>
                        <span className="old-price">
                          {formatMZN(product.price)}
                        </span>

                        <span className="final-price">
                          {formatMZN(product.salePrice)}
                        </span>

                        <span className="saved">
                          Economiza{" "}
                          {formatMZN(product.price - product.salePrice)}
                        </span>
                      </>
                    ) : (
                      <span className="final-price">
                        {formatMZN(product.price)}
                      </span>
                    )}
                  </ProductPrice>

                  <div className="actions">
                    <Button
                      className="primaryBtn"
                      icon={<FiEdit />}
                      text="Editar"
                      onClick={() => {
                        setFormData(product);
                        setShowEdit(true);
                      }}
                    />

                    <Button
                      className="iconBtn"
                      icon={<FiEye />}
                      onClick={() => {
                        setFormData(product);
                        setShowDetails(true);
                      }}
                    />
                  </div>
                </ProductInfo>
              </ProductCard>
            );
          })}
        </ProductGrid>

        {showDetails && (
          <Modal
            title="Detalhes do Produto"
            onClose={() => setShowDetails(false)}>
            <ModalGroup>
              <strong>Nome do Produto:</strong> <p>{formData.name}</p>
            </ModalGroup>
            <ModalGroup>
              <strong>Categoria:</strong> <p>{formData.category}</p>
            </ModalGroup>
            <ModalGroup>
              <strong>Preço:</strong> <p>{formData.price} MZN</p>
            </ModalGroup>
            <ModalGroup>
              <strong>Quantidade em Stoque:</strong>
              <p>{formData.stock}</p>
            </ModalGroup>
            <ModalGroup>
              <strong>Disconto:</strong> <p>{formData.discount}%</p>
            </ModalGroup>
            <ModalGroup>
              <strong>Descriçao:</strong> <p>{formData.description}</p>
            </ModalGroup>
          </Modal>
        )}

        {showEdit && (
          <Modal title="Editar Produto" onClose={() => setShowEdit(false)}>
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
                  <option value="">Categoria *</option>
                  <option value="supermarket">Comércio</option>
                  <option value="servicos">Serviços</option>
                  <option value="industria">Indústria</option>
                  <option value="agricultura">Agricultura</option>
                  <option value="outro">Outro</option>
                </Select>
              </FormGroup>

              <FormGroup>
                <Label>Preço (MZn) *</Label>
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
                text={loading ? "Antualizando..." : "Atualizar"}
              />
            </Form>
          </Modal>
        )}
      </Content>
    </Container>
  );
}
