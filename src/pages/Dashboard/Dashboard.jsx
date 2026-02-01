import { useEffect, useState } from "react";

import api from "../../services/api";
import DeliveryCard from "../../components/DeliveryCard/DeliveryCard";
import FinancialCard from "../../components/FinancialCard/FinancialCard";
import formatMZN from "../../utils/formatMZN";

import {
  Container,
  Content,
  Cards,
  Deliveries,
  Title,
} from "./Dashboard.styles";

import { FaMoneyBill, FaWallet } from "react-icons/fa";
import { FaCartShopping, FaTruckFast } from "react-icons/fa6";

const deliveriesRes = [
  {
    _id: "oguf78ajapggag",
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

const financialDataRes = {
  balance: 1797570,
  pendingBalance: 3408,
  totalDeliveries: 20,
  totalProducts: 23,
};

export default function () {
  const [deliveries, setDeliveries] = useState([]);
  const [financial, setFinancial] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const [res1, res2] = await Promise.all([
        api.get("/deliveries"),
        api.get("/financial"),
      ]);

      const latestDeliveries = res1.data.deliveries.slice(0, 3);
      setDeliveries(deliveriesRes);

      const financialData = financialDataRes;
      setFinancial({
        balance: financialData.balance,
        pendingBalance: financialData.pendingBalance,
        totalDeliveries: financialData.totalDeliveries,
        totalProducts: financialData.totalProducts,
      });
    };
    fetchData();
  }, []);

  return (
    <Container>
      <h1>Dashboard</h1>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>

      <Content>
        <Cards>
          <FinancialCard
            value={financial.totalDeliveries}
            desc="Total Entregas"
            icon={<FaTruckFast className="icon" />}
          />
          <FinancialCard
            value={financial.totalProducts}
            desc="Total Produtos"
            icon={<FaCartShopping className="icon" />}
          />
          <FinancialCard
            value={formatMZN(financial.pendingBalance)}
            desc="Saldo Pendente"
            icon={<FaMoneyBill className="icon" />}
          />
          <FinancialCard
            value={formatMZN(financial.balance)}
            desc="Saldo Total"
            icon={<FaWallet className="icon" />}
          />
        </Cards>

        <Deliveries>
          <Title>Ultimas Entregas</Title>
          {deliveries &&
            deliveries.map((delivery) => (
              <DeliveryCard key={delivery._id} delivery={delivery} />
            ))}
        </Deliveries>
      </Content>
    </Container>
  );
}
