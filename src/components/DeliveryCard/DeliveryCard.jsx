import { useState, useEffect } from "react";

import api from "../../services/api";
import showMessage from "../../utils/showMessage";
import formatMZN from "../../utils/formatMZN";
import Button from "../../components/Button/Button";
import Modal from "../../components/Modal/Modal";
import { urlBase } from "../../services/url";

import {
  Card,
  Header,
  SubTitle,
  Code,
  Actions,
  Item,
  FormGroup,
  Input,
  ProductsList,
  ProductCard,
  Image,
  Content,
  ProductTitle,
  Quantity,
  P,
} from "./DeliveryCard.styles";
import { FaEye } from "react-icons/fa";
import { FaCheckDouble } from "react-icons/fa6";

export default function DeliveryCard({ delivery }) {
  const [status, setStatus] = useState("");
  const [statusCard, setStatusCard] = useState("");
  const [receivingMethod, setReceivingMethod] = useState("");
  const [deliveryType, setDeliveryType] = useState("");

  const [message, setMessage] = useState({ status: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [confirmCode, setConfirmCode] = useState("");
  const [detailsModalOpen, setDdetailsModalOpen] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);

  useEffect(() => {
    switch (delivery.status) {
      case "pending":
        setStatus("Pendente");
        setStatusCard("pending");
        break;
      case "offered":
        setStatus("Sendo Ofertado");
        setStatusCard("ongoing");
        break;
      case "collect":
        setStatus("Em coleta");
        setStatusCard("ongoing");
        break;
      case "route":
        setStatus("Em transito");
        setStatusCard("ongoing");
        break;
      case "delivered":
        setStatus("Entregue");
        setStatusCard("completed");
        break;
      case "canceled":
        setStatus("Cancelada");
        setStatusCard("canceled");
        break;
      default:
        break;
    }

    switch (delivery.delivery.type) {
      case "district":
        setDeliveryType("Distrital");
        break;
      case "province":
        setDeliveryType("Provincial");
        break;
      case "country":
        setDeliveryType("Nacional");
        break;
      default:
        break;
    }

    switch (delivery.delivery.receivingMethod) {
      case "drop_of":
        setReceivingMethod("Entrega na Casa");
        break;
      case "pickup":
        setReceivingMethod("Levantamento na Loja");
        break;
      default:
        break;
    }
  }, []);

  async function handleConfirm(id) {
    setLoading(true);
    try {
      if (!confirmCode)
        return setMessage({
          status: "error",
          message: "Coloque o codigo da entrega",
        });

      if (confirmCode.length < 5)
        return setMessage({
          status: "error",
          message: "Codigo incopleto",
        });

      const res = await api.post(`/confirm-delivery/${id}`, { confirmCode });
      const data = res.data;

      setMessage({
        status: "success",
        message: data.message,
      });
    } catch (err) {
      console.log(err);
      const msg = err.response?.data?.message || "Erro ao confirmar entrega";
      setMessage({
        status: "error",
        message: msg,
      });
    } finally {
      setLoading(false);
    }
  }

  if (message.message) {
    showMessage(message.message, message.status);
    setMessage({ status: "", message: "" });
  }

  return (
    <Card className={statusCard}>
      <Header>
        <SubTitle>
          Entrega: <Code className="status">{delivery.codes.delivery}</Code>
        </SubTitle>

        <Actions>
          <Button
            className="secundaryBtn"
            onClick={() => setConfirmModalOpen(true)}
            icon={<FaCheckDouble />}
            text="Confirmar"
          />
          <Button
            className="primaryBtn"
            onClick={() => setDdetailsModalOpen(true)}
            icon={<FaEye />}
            text="Detalhes"
          />
        </Actions>
      </Header>

      <Item>
        <strong>Status:</strong> <p className="status">{status}</p>
      </Item>
      <Item>
        <strong>Valor de Venda:</strong>{" "}
        <p>{formatMZN(delivery.financials.buyer.subtotal)}</p>
      </Item>
      <Item>
        <strong>Taxa da Entrega:</strong>{" "}
        <p>{formatMZN(delivery.financials.company.rate)}</p>
      </Item>
      <Item>
        <strong>Ganho Total:</strong>{" "}
        <p>{formatMZN(delivery.financials.company.gain)}</p>
      </Item>

      {detailsModalOpen && (
        <Modal
          title={`Detalhes da Entrega ${delivery.codes.delivery}`}
          onClose={() => setDdetailsModalOpen(false)}>
          <FormGroup>
            <strong>Codigo:</strong> {delivery.codes.delivery}
          </FormGroup>
          <FormGroup>
            <strong>Status:</strong>
            <p className="status">{status}</p>
          </FormGroup>
          <FormGroup>
            <strong>Tipo de Entrega:</strong> <p>{deliveryType}</p>
          </FormGroup>
          <FormGroup>
            <strong>Forma de Recebimento:</strong> <p>{receivingMethod}</p>
          </FormGroup>
          <FormGroup>
            <strong>Tempo Estimado de Entrega:</strong>{" "}
            <p>{delivery.delivery.estimatedTime}</p>
          </FormGroup>
          <FormGroup>
            <strong>Valor de Venda:</strong>
            <p>{formatMZN(delivery.financials.buyer.subtotal)}</p>
          </FormGroup>
          <FormGroup>
            <strong>Taxa da Entrega:</strong>
            <p>{formatMZN(delivery.financials.company.rate)}</p>
          </FormGroup>
          <FormGroup>
            <strong>Ganho Total:</strong>
            <p>{formatMZN(delivery.financials.company.gain)}</p>
          </FormGroup>

          <ProductsList>
            <FormGroup>
              <strong>Produtos Comprados:</strong>
            </FormGroup>
            {delivery.products &&
              delivery.products.map((product) => (
                <ProductCard key={product._id}>
                  <Quantity>
                    <p>{product.quantity}X</p>
                  </Quantity>
                  <Image
                    src={`${urlBase}/product/${product._id}/image`}
                    alt={product.name}
                  />
                  <Content>
                    <ProductTitle>{product.name}</ProductTitle>
                    <P>Preco Unitario: {formatMZN(product.unitPrice)}</P>
                    <P>Total: {formatMZN(product.total)}</P>
                  </Content>
                </ProductCard>
              ))}
          </ProductsList>
        </Modal>
      )}
      {confirmModalOpen && (
        <Modal
          title={`Confirmar a Entrega ${delivery.codes.delivery}`}
          onClose={() => setConfirmModalOpen(false)}>
          <Input
            type="text"
            placeholder="Codigo de Coleta..."
            value={confirmCode}
            onChange={(e) => setConfirmCode(e.target.value)}
            required
          />
          <Button
            disabled={loading}
            className="primaryBtn"
            onClick={() => handleConfirm(delivery._id)}
            icon={<FaCheckDouble />}
            text="Confirmar"
          />
        </Modal>
      )}
    </Card>
  );
}
