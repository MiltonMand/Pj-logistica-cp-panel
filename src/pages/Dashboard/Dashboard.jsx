import { useEffect, useState } from "react";

import DeliveryCard from "../../components/DeliveryCard/DeliveryCard";
import FinancialCard from "../../components/FinancialCard/FinancialCard";

import {
  Container,
  Content,
  Cards,
  Deliveries,
  Title,
} from "./Dashboard.styles";

import { FaMoneyBill, FaWallet } from "react-icons/fa";
import { FaCartShopping, FaTruckFast } from "react-icons/fa6";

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

export default function () {
  const [data, setData] = useState([]);

  const [pendingBalance, setPendingBalance] = useState();
  const [balance, setBalance] = useState();
  const [totalDeliveries, setTotalDeliveries] = useState();

  useEffect(() => {
    setData(
      deliveries.slice(0, 3).map((i) => ({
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

    setPendingBalance("550 MZN");
    setBalance("12,300 MZN");
    setTotalDeliveries(18);
  }, []);

  return (
    <Container>
      <h1>Dashboard</h1>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>

      <Content>
        <Cards>
          <FinancialCard
            value={totalDeliveries}
            desc="Total de Entregas"
            icon={<FaTruckFast className="icon" />}
          />
          <FinancialCard
            value={10}
            desc="Total Produtos"
            icon={<FaCartShopping className="icon" />}
          />
          <FinancialCard
            value={pendingBalance}
            desc="Saldo Pendente"
            icon={<FaMoneyBill className="icon" />}
          />
          <FinancialCard
            value={balance}
            desc="Saldo Total"
            icon={<FaWallet className="icon" />}
          />
        </Cards>

        <Deliveries>
          <Title>Ultimas Entregas</Title>
          {data.map((item) => (
            <DeliveryCard key={item.id} data={item} />
          ))}
        </Deliveries>
      </Content>
    </Container>
  );
}
