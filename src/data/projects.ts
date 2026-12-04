/**
 * ============================================================
 *  PORTEFÓLIO — como adicionar um projeto
 * ============================================================
 *  1. Crie uma pasta em  public/images/projetos/<id-do-projeto>/
 *     e coloque lá as fotografias (de preferência .webp ou .jpg,
 *     com cerca de 1920 px de largura).
 *  2. Copie um dos blocos abaixo, cole-o no topo da lista e altere
 *     os campos. O "id" deve ser único, em minúsculas e sem espaços
 *     (ex.: "moradia-gualtar"). É usado no endereço da página.
 *  3. Coloque "demo: false" nos projetos reais.
 *  4. Execute "npm run build" e envie o conteúdo de dist/ para o HostGator.
 *
 *  ⚠️  Os projetos marcados com demo: true usam fotografias de
 *      demonstração (Unsplash) — substitua-os por trabalhos reais.
 */
export type ProjectCategory = "Residencial" | "Comercial" | "Interiores" | "Renovações";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  description: string;
  /** Lista curta de trabalhos realizados (opcional) */
  scope?: string[];
  cover: string;
  gallery: string[];
  featured: boolean;
  /** true = imagens de demonstração, não é um trabalho real da Oliver Painting */
  demo: boolean;
};

export const projectCategories: ("Todos" | ProjectCategory)[] = [
  "Todos",
  "Residencial",
  "Comercial",
  "Interiores",
  "Renovações",
];

export const projects: Project[] = [
  {
    id: "sala-contemporanea-braga",
    title: "Sala contemporânea",
    category: "Interiores",
    location: "Braga",
    description:
      "Exemplo de pintura de interiores numa sala de estar ampla, com tons neutros e quentes que valorizam a luz natural e os materiais em madeira.",
    scope: ["Pintura de paredes e tetos", "Tons neutros quentes", "Remates em rodapés"],
    cover: "/images/photos/sala-neutra-1920.webp",
    gallery: [
      "/images/photos/sala-neutra-1920.webp",
      "/images/photos/sala-madeira-1920.webp",
      "/images/photos/sala-luz-natural-1920.webp",
    ],
    featured: true,
    demo: true,
  },
  {
    id: "moradia-familiar-guimaraes",
    title: "Moradia familiar",
    category: "Residencial",
    location: "Guimarães",
    description:
      "Exemplo de pintura integral de uma moradia, com coerência de cor entre todas as divisões e acabamento cuidado em zonas de pé-direito alto.",
    scope: ["Pintura integral da moradia", "Escadas e pés-direitos altos", "Quartos e zonas sociais"],
    cover: "/images/photos/moradia-moderna-1920.webp",
    gallery: [
      "/images/photos/moradia-moderna-1920.webp",
      "/images/photos/sala-jantar-1920.webp",
      "/images/photos/quarto-neutro-1920.webp",
    ],
    featured: true,
    demo: true,
  },
  {
    id: "escritorio-open-space-porto",
    title: "Escritório open space",
    category: "Comercial",
    location: "Porto",
    description:
      "Exemplo de pintura de escritórios realizada por fases, para manter a equipa em funcionamento durante os trabalhos.",
    scope: ["Pintura por fases", "Salas de reunião", "Zonas comuns"],
    cover: "/images/photos/escritorio-open-1920.webp",
    gallery: [
      "/images/photos/escritorio-open-1920.webp",
      "/images/photos/sala-reunioes-1920.webp",
      "/images/photos/escritorio-moderno-1920.webp",
    ],
    featured: true,
    demo: true,
  },
  {
    id: "apartamento-t2-famalicao",
    title: "Apartamento T2 renovado",
    category: "Renovações",
    location: "Vila Nova de Famalicão",
    description:
      "Exemplo de renovação e repintura de um apartamento antes de uma mudança, com tratamento de pequenas fissuras e mudança de cor.",
    scope: ["Reparação de fissuras", "Paredes e tetos", "Mudança de cor"],
    cover: "/images/photos/apartamento-vazio-1920.webp",
    gallery: [
      "/images/photos/apartamento-vazio-1920.webp",
      "/images/photos/divisao-cinza-1920.webp",
      "/images/photos/cozinha-branca-1920.webp",
    ],
    featured: true,
    demo: true,
  },
  {
    id: "loja-centro-historico",
    title: "Loja no centro",
    category: "Comercial",
    location: "Braga",
    description:
      "Exemplo de pintura de um espaço comercial com acabamentos laváveis e cores claras que realçam os produtos expostos.",
    scope: ["Acabamentos laváveis", "Planeamento antes da abertura"],
    cover: "/images/photos/loja-boutique-1920.webp",
    gallery: ["/images/photos/loja-boutique-1920.webp", "/images/photos/loja-roupa-1920.webp"],
    featured: true,
    demo: true,
  },
  {
    id: "suite-tons-neutros-barcelos",
    title: "Suíte em tons neutros",
    category: "Interiores",
    location: "Barcelos",
    description:
      "Exemplo de pintura de interiores num quarto principal, com uma paleta suave e um acabamento mate de toque aveludado.",
    scope: ["Acabamento mate", "Paleta suave"],
    cover: "/images/photos/quarto-neutro-1920.webp",
    gallery: ["/images/photos/quarto-neutro-1920.webp", "/images/photos/quarto-elegante-1920.webp"],
    featured: false,
    demo: true,
  },
  {
    id: "rececao-empresarial",
    title: "Receção empresarial",
    category: "Comercial",
    location: "Porto",
    description:
      "Exemplo de renovação da área de receção de uma empresa, onde a primeira impressão é decisiva.",
    scope: ["Zona de receção", "Trabalho fora do horário laboral"],
    cover: "/images/photos/rececao-marmore-1920.webp",
    gallery: ["/images/photos/rececao-marmore-1920.webp", "/images/photos/escritorio-moderno-1920.webp"],
    featured: false,
    demo: true,
  },
  {
    id: "moradia-viana-do-castelo",
    title: "Moradia junto ao mar",
    category: "Residencial",
    location: "Viana do Castelo",
    description:
      "Exemplo de pintura residencial numa moradia contemporânea, com salas amplas e acabamentos claros.",
    scope: ["Salas amplas", "Acabamentos claros"],
    cover: "/images/photos/moradia-branca-1920.webp",
    gallery: [
      "/images/photos/moradia-branca-1920.webp",
      "/images/photos/sala-sofa-curvo-1920.webp",
      "/images/photos/sala-aparador-1920.webp",
    ],
    featured: false,
    demo: true,
  },
  {
    id: "repintura-sala-vila-real",
    title: "Repintura de sala",
    category: "Renovações",
    location: "Vila Real",
    description:
      "Exemplo de repintura de uma sala de estar, com uma nova cor e superfícies preparadas para um acabamento uniforme.",
    scope: ["Preparação de superfícies", "Nova cor"],
    cover: "/images/photos/sala-luz-natural-1920.webp",
    gallery: ["/images/photos/sala-luz-natural-1920.webp", "/images/photos/parede-estuque-1920.webp"],
    featured: false,
    demo: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (id: string) => projects.find((p) => p.id === id);
