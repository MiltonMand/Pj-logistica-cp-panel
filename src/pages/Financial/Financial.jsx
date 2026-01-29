import { useEffect, useState } from "react";

import {
  Container,
  Content,
  SelectCard,
  Select,
  Cards,
} from "./Financial.styles";
import FinancialCard from "../../components/FinancialCard/FinancialCard";

import { FaMoneyBill, FaWallet, FaCreditCard } from "react-icons/fa";
import { FaPercent, FaTruckFast, FaTruckPlane } from "react-icons/fa6";

export default function Financial() {
  const [pendingBalance, setPendingBalance] = useState();
  const [balance, setBalance] = useState();
  const [profitMargin, setProfitMargin] = useState();
  const [totalCost, setTotalCost] = useState();
  const [totalDeliveries, setTotalDeliveries] = useState();
  const [pendingDeliveries, setPendingDeliveries] = useState();
  const [canceledDeliveries, setCanceledDeliveries] = useState();
  const [districtDeliveries, setDistrictDeliveries] = useState();
  const [provinceDeliveries, setProvinceDeliveries] = useState();
  const [countryDeliveries, setCountryDeliveries] = useState();

  useEffect(() => {
    setPendingBalance("550 MZN");
    setBalance("12,300 MZN");
    setTotalCost("1300 MZN");
    setProfitMargin("97%");
    setTotalDeliveries(18);
    setPendingDeliveries(1);
    setCanceledDeliveries(0);
    setDistrictDeliveries(17);
    setProvinceDeliveries(1);
    setCountryDeliveries(0);
  }, []);

  return (
    <Container>
      <h1>Financas</h1>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>

      <Content>
        <SelectCard>
          <Select name="filter" required>
            <option value="">Sempre</option>
            <option value="agricultura">5 anos</option>
            <option value="supermarket">1 ano</option>
            <option value="servicos">1 mes</option>
            <option value="industria">Hoje</option>
          </Select>
        </SelectCard>

        <Cards>
          <FinancialCard
            value={balance}
            desc="Saldo Total"
            icon={<FaWallet className="icon" />}
          />
          <FinancialCard
            value={pendingBalance}
            desc="Saldo Pendente"
            icon={<FaMoneyBill className="icon" />}
          />
          <FinancialCard
            value={totalCost}
            desc="Custos Totais"
            icon={<FaCreditCard className="icon" />}
          />
          <FinancialCard
            value={profitMargin}
            desc="Margem de Lucro"
            icon={<FaPercent className="icon" />}
          />
          <FinancialCard
            value={totalDeliveries}
            desc="Total de Entregas"
            icon={<FaTruckPlane className="icon" />}
          />
          <FinancialCard
            value={pendingDeliveries}
            desc="Entregas Pendentes"
            icon={<FaTruckPlane className="icon" />}
          />
          <FinancialCard
            value={canceledDeliveries}
            desc="Entregas Canceladas"
            icon={<FaTruckPlane className="icon" />}
          />
          <FinancialCard
            value={districtDeliveries}
            desc="Entregas Distritais"
            icon={<FaTruckFast className="icon" />}
          />
          <FinancialCard
            value={provinceDeliveries}
            desc="Entregas Provinciais"
            icon={<FaTruckFast className="icon" />}
          />
          <FinancialCard
            value={countryDeliveries}
            desc="Entregas Nacionais"
            icon={<FaTruckFast className="icon" />}
          />
        </Cards>
      </Content>
    </Container>
  );
}
