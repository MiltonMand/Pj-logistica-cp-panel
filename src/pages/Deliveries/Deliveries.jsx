import { useEffect, useState } from "react";

import DeliveryCard from "../../components/DeliveryCard/DeliveryCard";
import Button from "../../components/Button/Button";

import {
  Container,
  Content,
  ButtondCard,
  Input,
  Cards,
} from "./Deliveries.styles";

import { FaSearch } from "react-icons/fa";

const deliveries = [
  {
    _id: "fyeapjapt",
    status: "route",
    getType: "delivery",
    deliveryType: "district",
    gain: 1240,
    rate: 0,
    subtotal: 1240,
    code: "7S3A3",
  },
  {
    _id: "fapgajapt",
    status: "delivered",
    getType: "collect",
    deliveryType: "district",
    gain: 330,
    rate: 20,
    subtotal: 350,
    code: "9S3A3",
  },
  {
    _id: "faptwjapt",
    status: "canceled",
    getType: "delivery",
    deliveryType: "province",
    gain: 12300,
    rate: 0,
    subtotal: 12300,
    code: "0S3J3",
  },
  {
    _id: "fapjayept",
    status: "pending",
    getType: "delivery",
    deliveryType: "district",
    gain: 120,
    rate: 0,
    subtotal: 120,
    code: "2S3A8",
  },
];

export default function Deliveries() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(
      deliveries.map((i) => ({
        id: i._id,
        status: i.status,
        getType: i.getType,
        deliveryType: i.deliveryType,
        gain: i.gain,
        rate: i.rate,
        subtotal: i.subtotal,
        code: i.code,
      }))
    );
  }, []);

  return (
    <Container>
      <h1>Entregas</h1>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>

      <Content>
        <ButtondCard>
          <Input placeholder="Codigo" />
          <Button
            className="primaryBtn"
            onClick={() => alert("search")}
            icon={<FaSearch className="icon" />}
            text="Pesquisar"
          />
        </ButtondCard>
        <Cards>
          {data.map((item) => (
            <DeliveryCard key={item.id} data={item} />
          ))}
        </Cards>
      </Content>
    </Container>
  );
}
