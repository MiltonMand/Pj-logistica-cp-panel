import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../../components/Button/Button";
import Modal from "../../components/Modal/Modal";
import showMessage from "../../utils/showMessage";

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

import { FiPlus, FiEye, FiEdit } from "react-icons/fi";
import { FaCheckDouble } from "react-icons/fa";
import rice from "../../assets/images/rice.jpg";

// Mock de produtos
const mockProducts = [
  {
    id: 1,
    name: "Notebook Dell Inspiron",
    category: "Eletrônicos",
    price: 3499.99,
    image: rice,
    stock: 12,
    discount: 10,
    description: "Notebook potente para trabalho e estudo.",
  },
  {
    id: 2,
    name: "Cadeira Gamer",
    category: "Móveis",
    price: 899.9,
    image: rice,
    stock: 5,
    discount: 0,
    description: "Conforto máximo para longas sessões.",
  },
  {
    id: 3,
    name: "Fone Bluetooth",
    category: "Acessórios",
    price: 199.9,
    image: rice,
    stock: 25,
    discount: 69,
    description: "Som premium com cancelamento de ruído.",
  },
];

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
    discount: "",
    stock: "",
  });

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState({ status: "", message: "" });
  const [loading, setLoading] = useState(false);

  // States preparados para modais
  const [showDetails, setShowDetails] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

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
      const res = await api.post("product");
      const data = res.data;

      console.log(data);
      navigate("/products");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Erro ao editar produto.";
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

  useEffect(() => {
    setProducts(mockProducts);
  }, []);

  const calculateDiscount = (price, discount) => {
    if (!discount || discount <= 0) return null;

    const finalPrice = price - (price * discount) / 100;
    const saved = price - finalPrice;

    return { finalPrice, saved };
  };

  return (
    <Container>
      <h1>Produtos</h1>
      <p>Gerencie seus produtos e promoções</p>

      <Content>
        <ProductGrid>
          {products.map((product) => {
            const discountData = calculateDiscount(
              product.price,
              product.discount
            );

            return (
              <ProductCard key={product.id} hasDiscount={!!product.discount}>
                {product.discount > 0 && (
                  <div className="discount-badge">-{product.discount}%</div>
                )}

                <ProductImage src={product.image} alt={product.name} />

                <ProductInfo>
                  <ProductName>{product.name}</ProductName>

                  <ProductPrice>
                    {discountData ? (
                      <>
                        <span className="old-price">
                          R$ {product.price.toFixed(2)}
                        </span>

                        <span className="final-price">
                          R$ {discountData.finalPrice.toFixed(2)}
                        </span>

                        <span className="saved">
                          Economiza R$ {discountData.saved.toFixed(2)}
                        </span>
                      </>
                    ) : (
                      <span className="final-price">
                        R$ {product.price.toFixed(2)}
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
          </Modal>
        )}
      </Content>
    </Container>
  );
}
