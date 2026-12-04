/**
 * Títulos e descrições de cada página (Google e redes sociais).
 * Este ficheiro é lido pelo site e pelo script de build
 * (scripts/postbuild.mjs), que gera o HTML de cada página e o sitemap.xml.
 */
import { businessConfig } from "../config/business.ts";

export type PageSeo = { path: string; title: string; description: string };

const brand = businessConfig.name;

export const pageSeo: Record<string, PageSeo> = {
  home: {
    path: "/",
    title: `Empresa de Pintura em Braga e Norte | ${brand}`,
    description:
      "Pintores em Braga com serviço em todo o Norte de Portugal. Pintura de interiores, residencial e comercial, moradias e escritórios. Peça já o seu orçamento.",
  },
  services: {
    path: "/servicos",
    title: `Serviços de Pintura em Braga e Porto | ${brand}`,
    description:
      "Pintura de interiores, residencial e comercial, apartamentos, moradias, escritórios e repintura em Braga, Porto, Guimarães e todo o Norte de Portugal.",
  },
  portfolio: {
    path: "/portfolio",
    title: `Portefólio de Pintura em Braga e Norte | ${brand}`,
    description:
      "Conheça exemplos de trabalhos de pintura residencial, comercial e de interiores da Oliver Painting no Norte de Portugal.",
  },
  quote: {
    path: "/orcamento",
    title: `Pedir Orçamento de Pintura | ${brand}`,
    description:
      "Peça um orçamento de pintura sem compromisso. Descreva o seu projeto e envie o pedido diretamente pelo WhatsApp. Braga, Porto e Norte de Portugal.",
  },
  contact: {
    path: "/contactos",
    title: `Contactos | ${brand} — Pintores em Braga`,
    description:
      "Fale com a Oliver Painting, empresa de pintura sediada em Braga com serviço em todo o Norte de Portugal. Contacto por WhatsApp, telefone ou email.",
  },
};

/** Perguntas frequentes (página de Serviços + dados estruturados FAQ para o Google) */
export const faqs = [
  {
    q: "Em que zonas trabalham?",
    a: "Estamos sediados em Braga e trabalhamos em todo o Norte de Portugal, incluindo Porto, Guimarães, Barcelos, Vila Nova de Famalicão, Viana do Castelo, Vila Real e localidades vizinhas.",
  },
  {
    q: "Como posso pedir um orçamento?",
    a: "Preencha o formulário de orçamento: a mensagem é preparada automaticamente e enviada por si através do WhatsApp. Também pode contactar-nos diretamente pelos contactos indicados no site.",
  },
  {
    q: "O orçamento tem algum custo?",
    a: "Não. O pedido de orçamento é gratuito e sem compromisso.",
  },
  {
    q: "Trabalham em espaços comerciais em funcionamento?",
    a: "Sim. Sempre que possível, ajustamos o planeamento ao horário do seu negócio, trabalhando por fases para reduzir interrupções.",
  },
];
