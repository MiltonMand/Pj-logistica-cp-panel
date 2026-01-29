import { useState } from "react";

import Button from "../../components/Button/Button";
import showMessage from "../../utils/showMessage";

import {
  Container,
  Content,
  Section,
  SectionHeader,
  Toggle,
  FieldGroup,
  Field,
  Label,
  Input,
  DaySelector,
  DayButton,
  LocationBox,
  PaymentCard,
  PaymentToggle,
  PaymentInput,
  PaymentHeader,
  FeeBox,
} from "./Settings.styles";

import { FiMapPin, FiSave, FiSmartphone } from "react-icons/fi";

const daysOfWeek = [
  { key: "mon", label: "Seg" },
  { key: "tue", label: "Ter" },
  { key: "wed", label: "Qua" },
  { key: "thu", label: "Qui" },
  { key: "fri", label: "Sex" },
  { key: "sat", label: "Sáb" },
  { key: "sun", label: "Dom" },
];

export default function Settings() {
  const [operational, setOperational] = useState({
    isOpen: true,
    type: "fixed",
    schedule: [
      {
        day: "mon",
        start: "08:12",
        end: "16:30",
      },
    ],
    paymentMethods: [
      {
        type: "M-pesa",
        number: "841234567",
      },
      {
        type: "E-mola",
        number: "871234567",
      },
    ],
    serviceArea: "all",
  });
  const [location, setLocation] = useState({
    fullAddress: "",
    coordinates: { lat: null, lng: null },
  });

  const [message, setMessage] = useState({ status: "", message: "" });
  const [loading, setLoading] = useState(false);

  const toggleStatus = () => {
    setOperational((prev) => ({
      ...prev,
      isOpen: prev.isOpen == true ? false : true,
    }));
  };

  const handleTypeChange = (type) => {
    setOperational((prev) => ({
      ...prev,
      type,
      schedule: type == "anytime" ? [] : prev.schedule,
    }));
  };

  const toggleDay = (day) => {
    setOperational((prev) => {
      const exists = prev.schedule.find((d) => d.day == day);

      if (exists) {
        return {
          ...prev,
          schedule: prev.schedule.filter((d) => d.day !== day),
        };
      }

      return {
        ...prev,
        schedule: [...prev.schedule, { day, start: "08:00", end: "17:00" }],
      };
    });
  };

  const updateSchedule = (day, field, value) => {
    setOperational((prev) => ({
      ...prev,
      schedule: prev.schedule.map((d) =>
        d.day == day ? { ...d, [field]: value } : d
      ),
    }));
  };

  const changePaymentMethod = (e) => {
    const { name, value } = e.target;
    setOperational((prev) => ({
      ...prev,
    }));
  };

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;

      setLocation((prev) => ({
        ...prev,
        fullAddress: "Endereço detectado automaticamente",
        coordinates: {
          lat: latitude,
          lng: longitude,
        },
      }));
    });
  };

  const handleSave = () => {
    setMessage({
      status: "success",
      message: "Erro ao editar produto.",
    });
  };

  if (message.message) {
    showMessage(message.message, message.status);
    setMessage({ status: "", message: "" });
  }

  return (
    <Container>
      <h1>Configurações Operacionais</h1>
      <p>Defina quando e como sua loja funciona</p>

      <Content>
        {/* 🔴🟢 STATUS */}
        <Section>
          <SectionHeader>Status da Loja</SectionHeader>

          <Toggle active={operational.isOpen} onClick={toggleStatus}>
            {operational.isOpen ? "ABERTA" : "FECHADA"}
          </Toggle>
        </Section>

        {/* ⏰ HORÁRIO */}
        <Section>
          <SectionHeader>Horário de Funcionamento</SectionHeader>

          <FieldGroup>
            <Field>
              <Label>Tipo de Funcionamento</Label>
              <select
                value={operational.type}
                onChange={(e) => handleTypeChange(e.target.value)}>
                <option value="anytime">Sempre Aberta</option>
                <option value="fixed">Horário Fixo</option>
              </select>
            </Field>
          </FieldGroup>

          {operational.type == "fixed" && (
            <>
              <DaySelector>
                {daysOfWeek.map((day) => (
                  <DayButton
                    key={day.key}
                    active={operational.schedule.some((d) => d.day == day.key)}
                    onClick={() => toggleDay(day.key)}>
                    {day.label}
                  </DayButton>
                ))}
              </DaySelector>

              {operational.schedule.map((d) => (
                <FieldGroup key={d.day}>
                  <Field>
                    <Label>{d.day.toUpperCase()} - Início</Label>
                    <Input
                      type="time"
                      value={d.start}
                      onChange={(e) =>
                        updateSchedule(d.day, "start", e.target.value)
                      }
                    />
                  </Field>

                  <Field>
                    <Label>Fim</Label>
                    <Input
                      type="time"
                      value={d.end}
                      onChange={(e) =>
                        updateSchedule(d.day, "end", e.target.value)
                      }
                    />
                  </Field>
                </FieldGroup>
              ))}
            </>
          )}
        </Section>

        {/* 📍 LOCALIZAÇÃO */}
        <Section>
          <SectionHeader>Localização da Loja</SectionHeader>

          <LocationBox>
            <div>
              <strong>Endereço</strong>
              <p className="note">
                {location.fullAddress || "Nenhuma localização definida"}
              </p>
            </div>

            <button onClick={getLocation}>
              <FiMapPin /> Usar GPS
            </button>
          </LocationBox>

          {location.coordinates.lat && (
            <p className="coords">
              Lat: {location.coordinates.lat} | Lng: {location.coordinates.lng}
            </p>
          )}
        </Section>

        {/* 💳 Métodos de Pagamento */}
        <Section>
          <SectionHeader>Métodos de Pagamento</SectionHeader>

          {/* M-PESA */}
          <PaymentCard active={operational.paymentMethods.type == "M-pesa"}>
            <PaymentHeader>
              <div className="title">
                <FiSmartphone />
                <strong>M-Pesa</strong>
              </div>

              <PaymentToggle>
                <input
                  type="checkbox"
                  name="mpesa"
                  checked={operational.paymentMethods.type == "M-pesa"}
                  onChange={changePaymentMethod}
                />
                <span />
              </PaymentToggle>
            </PaymentHeader>

            {operational.paymentMethods.type == "M-pesa" && (
              <Field>
                <Label>Número M-Pesa</Label>
                <PaymentInput
                  name="mpesaNumber"
                  placeholder="84 / 85 "
                  value={
                    operational.paymentMethods.find(
                      (method) => method.type == "M-pesa"
                    )?.number
                  }
                  onChange={changePaymentMethod}
                />
              </Field>
            )}
          </PaymentCard>

          {/* EMOLA */}
          <PaymentCard active={operational.paymentMethods.type == "E-mola"}>
            <PaymentHeader>
              <div className="title">
                <FiSmartphone />
                <strong>eMola</strong>
              </div>

              <PaymentToggle>
                <input
                  type="checkbox"
                  name="emolaEnabled"
                  checked={operational.paymentMethods.type == "E-mola"}
                  onChange={changePaymentMethod}
                />
                <span />
              </PaymentToggle>
            </PaymentHeader>

            {operational.paymentMethods.type == "E-mola" && (
              <Field>
                <Label>Número eMola</Label>
                <PaymentInput
                  name="emolaNumber"
                  placeholder="86 / 87"
                  value={
                    operational.paymentMethods.find(
                      (method) => method.type == "E-mola"
                    )?.number
                  }
                  onChange={changePaymentMethod}
                />
              </Field>
            )}
          </PaymentCard>
        </Section>

        {/* 💰 Taxas */}
        <Section>
          <SectionHeader>Taxas Aplicadas</SectionHeader>

          <FeeBox>
            <div>
              <span>Taxa da Empresa</span>
              <strong>0%</strong>
            </div>

            <div>
              <span>Taxa do Pagamento</span>
              <strong>20%</strong>
            </div>
          </FeeBox>

          <p className="note">
            Essas taxas são descontadas automaticamente antes do repasse para
            sua loja.
          </p>
        </Section>
        <Button
          disabled={loading}
          className="primaryBtn"
          onClick={handleSave}
          icon={<FiSave />}
          text={loading ? "Salvando..." : "Salvar Configuracoes"}
        />
      </Content>
    </Container>
  );
}
