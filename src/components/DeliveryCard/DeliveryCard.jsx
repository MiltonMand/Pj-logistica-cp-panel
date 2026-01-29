import { useState, useEffect } from "react";

import api from "../../services/api";
import showMessage from "../../utils/showMessage";
import Button from "../../components/Button/Button";
import Modal from "../../components/Modal/Modal";

import {
  Card,
  Header,
  SubTitle,
  Code,
  Actions,
  Item,
  FormGroup,
  Input,
} from "./DeliveryCard.styles";
import { FaEye } from "react-icons/fa";
import { FaCheckDouble } from "react-icons/fa6";

export default function DeliveryCard({ data }) {
  const [statusType, setStatusType] = useState("");
  const [statusTypeUpdated, setStatusTypeUpdated] = useState("");
  const [deliveryTypeUpdated, setDeliveryTypeUpdated] = useState("");
  const [getTypeUpdated, setGetTypeUpdated] = useState("");
  const [subtotalPrice, setSubtotalPrice] = useState("");
  const [ratePrice, setRatePrice] = useState("");
  const [gainPrice, setGainPrice] = useState("");

  const [message, setMessage] = useState({ status: "", message: "" });
  const [confirmCode, setConfirmCode] = useState("");
  const [detailsModalOpen, setDdetailsModalOpen] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);

  useEffect(() => {
    if (data.status == "pending") {
      setStatusType("pending");
    } else if (data.status == "delivered") {
      setStatusType("completed");
    } else if (data.status == "canceled") {
      setStatusType("canceled");
    } else {
      setStatusType("ongoing");
    }

    if (data.status == "pending") {
      setStatusTypeUpdated("Sendo Oferdato");
    } else if (data.status == "collect") {
      setStatusTypeUpdated("Em Coleta");
    } else if (data.status == "route") {
      setStatusTypeUpdated("Em Transito");
    } else if (data.status == "delivered") {
      setStatusTypeUpdated("Entregue");
    } else {
      setStatusTypeUpdated("Cancelado");
    }

    if (data.deliveryType == "district") {
      setDeliveryTypeUpdated("Distrital");
    } else if (data.deliveryType == "province") {
      setDeliveryTypeUpdated("Provincial");
    } else {
      setDeliveryTypeUpdated("Nacional");
    }

    if (data.getType == "delivery") {
      setGetTypeUpdated("Entrega");
    } else {
      setGetTypeUpdated("Coleta");
    }

    setSubtotalPrice(`${data.subtotal} MZN`);
    setRatePrice(`${data.rate} MZN`);
    setGainPrice(`${data.gain} MZN`);
  }, []);

  async function handleConfirm() {
    try {
      const res = await api.post(`/confirm-delivery/${data.id}`);
      const data = res.data;
    } catch (error) {
      console.log(err);
      const msg =
        err.response?.data?.message || "Erro ao confirmar entrega";
      setMessage({
        status: "error",
        message: msg,
      });
    }
  }

  if (message.message) {
    showMessage(message.message, message.status);
    setMessage({ status: "", message: "" });
  }

  return (
    <Card className={statusType}>
      <Header>
        <SubTitle>
          Entrega: <Code className="status">{data.code}</Code>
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
        <strong>Forma de Recebimento:</strong> <p>{getTypeUpdated}</p>
      </Item>
      <Item>
        <strong>Status:</strong> <p className="status">{statusTypeUpdated}</p>
      </Item>
      <Item>
        <strong>Valor da Venda:</strong> <p>{subtotalPrice}</p>
      </Item>
      <Item>
        <strong>Taxas:</strong> <p>{ratePrice}</p>
      </Item>
      <Item>
        <strong>Ganho:</strong> <p>{gainPrice}</p>
      </Item>

      {detailsModalOpen && (
        <Modal title={`Detalhes da Entrega ${data.code}`} onClose={() => setDdetailsModalOpen(false)}>
          <FormGroup>
            <strong>Codigo:</strong> {data.code}
          </FormGroup>
          <FormGroup>
            <strong>Forma de Recebimento:</strong> <p>{getTypeUpdated}</p>
          </FormGroup>
          <FormGroup>
            <strong>Status:</strong>
            <p className="status">{statusTypeUpdated}</p>
          </FormGroup>
          <FormGroup>
            <strong>Valor da Venda:</strong> <p>{subtotalPrice}</p>
          </FormGroup>
          <FormGroup>
            <strong>Taxas:</strong> <p>{ratePrice}</p>
          </FormGroup>
          <FormGroup>
            <strong>Ganho:</strong> <p>{gainPrice}</p>
          </FormGroup>
        </Modal>
      )}
      {confirmModalOpen && (
        <Modal
          title={`Confirmar a Entrega ${data.code}`}
          onClose={() => setConfirmModalOpen(false)}>
          <Input
            type="text"
            placeholder="Codigo da Entrega..."
            value={confirmCode}
            onChange={(e) => setConfirmCode(e.target.value)}
            required
          />
          <Button
            className="primaryBtn"
            onClick={() => handleConfirm}
            icon={<FaCheckDouble />}
            text="Confirmar"
          />
        </Modal>
      )}
    </Card>
  );
}
