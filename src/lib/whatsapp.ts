import { businessConfig, whatsappLink } from "../config/business.ts";

export type QuoteData = {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  locationOther: string;
  property: string;
  size: string;
  date: string;
  description: string;
};

export const emptyQuote: QuoteData = {
  name: "",
  phone: "",
  email: "",
  service: "",
  location: "",
  locationOther: "",
  property: "",
  size: "",
  date: "",
  description: "",
};

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
};

/** Gera a mensagem de pedido de orçamento, em português de Portugal */
export function buildQuoteMessage(q: QuoteData): string {
  const opt = (v: string) => (v.trim() ? v.trim() : "Não indicado");
  const location =
    q.location === "Outra localização" && q.locationOther.trim()
      ? q.locationOther.trim()
      : q.location;

  return [
    `Olá! Gostaria de solicitar um orçamento à ${businessConfig.name}.`,
    "",
    `Nome: ${q.name.trim()}`,
    `Telefone: ${q.phone.trim()}`,
    `Email: ${opt(q.email)}`,
    `Serviço pretendido: ${q.service}`,
    `Localização: ${location}`,
    `Tipo de imóvel: ${q.property}`,
    `Dimensão aproximada: ${opt(q.size)}`,
    `Data pretendida: ${q.date ? formatDate(q.date) : "Não indicada"}`,
    "",
    "Descrição do projeto:",
    q.description.trim(),
    "",
    "Aguardo o vosso contacto.",
    "Obrigado!",
  ].join("\n");
}

export const buildQuoteUrl = (q: QuoteData) => whatsappLink(buildQuoteMessage(q));

export type QuoteErrors = Partial<Record<keyof QuoteData, string>>;

export function validateQuote(q: QuoteData): QuoteErrors {
  const e: QuoteErrors = {};
  if (q.name.trim().length < 3) e.name = "Indique o seu nome completo.";
  const digits = q.phone.replace(/\D/g, "");
  if (!digits) e.phone = "Indique um número de telefone para o podermos contactar.";
  else if (digits.length < 9 || digits.length > 15) e.phone = "Verifique o número de telefone (mínimo 9 dígitos).";
  if (q.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(q.email.trim()))
    e.email = "O email não parece válido. Pode deixar este campo em branco.";
  if (!q.service) e.service = "Escolha o tipo de serviço.";
  if (!q.location) e.location = "Escolha a localização do projeto.";
  if (q.location === "Outra localização" && !q.locationOther.trim())
    e.locationOther = "Indique a localidade.";
  if (!q.property) e.property = "Escolha o tipo de imóvel.";
  if (q.description.trim().length < 15)
    e.description = "Descreva o projeto com um pouco mais de detalhe (mínimo 15 caracteres).";
  return e;
}
