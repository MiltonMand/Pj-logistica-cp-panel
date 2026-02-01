import { useEffect, useState } from "react";

import DeliveryCard from "../../components/DeliveryCard/DeliveryCard";
import Button from "../../components/Button/Button";
import api from "../../services/api";
import showMessage from "../../utils/showMessage";

import {
  Container,
  Content,
  ButtondCard,
  Input,
  Cards,
} from "./Deliveries.styles";

import { FaSearch } from "react-icons/fa";

const deliveriesRes = [
  {
    _id: "oguf78ajapggag",
    codes: {
      collect: "50553",
      receive: "50553",
      delivery: "87634",
      tracking: "50553",
    },
    products: [
      {
        productId: "put8anntat",
        name: "arroz",
        image: "../../assets/images/rice.jpg",
        unitPrice: 240,
        quantity: 2,
        total: 480,
      },
      {
        productId: "put8anntat",
        name: "arroz",
        image: "../../assets/images/rice.jpg",
        unitPrice: 240,
        quantity: 2,
        total: 480,
      },
    ],
    delivery: {
      type: "district",
      receivingMethod: "drop_of",
      estimatedTime: "2 dias",
      baseFee: 150,
    },
    financials: {
      company: {
        rate: 0,
        gain: 750,
      },
      buyer: {
        subtotal: 200,
      },
    },
    status: "pending",
  },
  {
    _id: "oguapgjapggag",
    codes: {
      collect: "50553",
      receive: "50553",
      delivery: "50553",
      tracking: "50553",
    },
    products: [
      {
        productId: "put8anntat",
        name: "arroz",
        image: "../../assets/images/rice.jpg",
        unitPrice: 240,
        quantity: 2,
        total: 480,
      },
    ],
    delivery: {
      type: "district",
      receivingMethod: "drop_of",
      estimatedTime: "2 dias",
      baseFee: 150,
    },
    financials: {
      company: {
        rate: 0,
        gain: 750,
      },
      buyer: {
        subtotal: 200,
      },
    },
    status: "collect",
  },
];

export default function Deliveries() {
  const [deliveries, setDeliveries] = useState([]);
  const [deliveryCode, setDeliveryCode] = useState();
  const [message, setMessage] = useState({ status: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const res = await api.get("/deliveries");
      const data = res.data;

      const latestDeliveries = data.deliveries.slice(0, 3);
      setDeliveries(deliveriesRes);
    };
    fetchData();
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    try {
      if (!deliveryCode)
        return setMessage({
          status: "error",
          message: "Coloque o codigo da entrega",
        });

      if (deliveryCode.length < 5)
        return setMessage({
          status: "error",
          message: "Codigo incopleto",
        });

      const res = await api.get(`/delivery-code/${deliveryCode}`);
      const data = res.data;
      setDeliveries([data.delivery]);

      setMessage({
        status: "success",
        message: data.message,
      });
    } catch (err) {
      console.log(err);
      const msg = err.response?.data?.message || "Erro ao procurar entrega";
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
      <h1>Entregas</h1>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>

      <Content>
        <ButtondCard>
          <Input
            type="text"
            placeholder="Codigo da Entrega"
            value={deliveryCode}
            onChange={(e) => setDeliveryCode(e.target.value)}
            required
          />
          <Button
            disabled={loading}
            className="primaryBtn"
            onClick={handleSearch}
            icon={<FaSearch className="icon" />}
            text="Pesquisar"
          />
        </ButtondCard>
        <Cards>
          {deliveries.map((item) => (
            <DeliveryCard key={item._id} delivery={item} />
          ))}
        </Cards>
      </Content>
    </Container>
  );
}
