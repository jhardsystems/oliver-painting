/**
 * ============================================================
 *  INFORMAÇÃO DA EMPRESA — edite apenas este ficheiro
 * ============================================================
 *  Tudo o que aparece no site (cabeçalho, rodapé, contactos,
 *  formulário de orçamento, dados para o Google) vem daqui.
 *
 *  ⚠️  Campos com "X" ou vazios são PLACEHOLDERS: substitua-os
 *      pelos dados reais antes de publicar o site.
 */
export const businessConfig = {
  name: "Oliver Painting",

  /**
   * Número de WhatsApp em formato internacional, APENAS dígitos,
   * sem "+", espaços ou traços. Ex.: 351912345678
   */
  whatsappNumber: "351XXXXXXXXX",

  /** Telefone como deve aparecer no site. Ex.: "+351 912 345 678" (deixe "" para ocultar) */
  phone: "",

  /** Email de contacto. Ex.: "geral@oliverpainting.pt" (deixe "" para ocultar) */
  email: "",

  /** Área de atuação, usada em vários textos do site */
  serviceArea: "Braga e Norte de Portugal",

  /** Cidade da sede (não é indicada morada exata) */
  city: "Braga",
  region: "Braga",
  country: "Portugal",
  countryCode: "PT",

  /** Domínio final do site, SEM barra no fim. Usado no sitemap, canónicos e partilhas. */
  siteUrl: "https://www.oliverpainting.pt",

  /** Assinatura da marca (presente no logótipo) */
  tagline: "E quando vier o que é perfeito, o imperfeito desaparecerá.",

  /** Horário — placeholder, confirme antes de publicar */
  hours: "Segunda a sexta · horário a confirmar",

  /** Redes sociais (deixe "" para ocultar) */
  social: {
    instagram: "",
    facebook: "",
  },
};

/** Localidades servidas (formulário, SEO, secção de área de serviço) */
export const serviceLocations = [
  "Braga",
  "Porto",
  "Guimarães",
  "Barcelos",
  "Vila Nova de Famalicão",
  "Viana do Castelo",
  "Vila Real",
];

/** true quando o número de WhatsApp já foi configurado com dígitos reais */
export const isWhatsappConfigured = () => /^\d{9,15}$/.test(businessConfig.whatsappNumber);

/** Link base de WhatsApp (sem mensagem) */
export const whatsappLink = (text?: string) =>
  `https://wa.me/${businessConfig.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
