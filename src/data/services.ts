/**
 * ============================================================
 *  SERVIÇOS
 * ============================================================
 *  - "featured: true" → aparece na página inicial (recomendado: 6).
 *  - As imagens ficam em /public/images/... ; use o caminho a partir de "/images".
 *    Se existir uma versão "-960.webp" ao lado de "-1920.webp", o site usa-a
 *    automaticamente em ecrãs pequenos.
 */
export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  featured: boolean;
};

export const services: Service[] = [
  {
    slug: "pintura-de-interiores",
    title: "Pintura de Interiores",
    short: "Salas, quartos, corredores e cozinhas com acabamento uniforme e duradouro.",
    description:
      "A pintura de interiores é muito mais do que mudar a cor de uma parede. Protegemos o mobiliário e os pavimentos, tratamos fissuras e imperfeições e aplicamos tintas adequadas a cada divisão, para um resultado limpo, homogéneo e pensado para durar. Realizamos pintura de interiores em Braga, no Porto e em todo o Norte de Portugal.",
    benefits: [
      "Proteção de pavimentos, mobiliário e caixilharias",
      "Reparação de pequenas fissuras e imperfeições antes de pintar",
      "Escolha de tintas adequadas a cada divisão (zonas húmidas, alto tráfego)",
      "Limpeza do espaço no final dos trabalhos",
    ],
    image: "/images/photos/sala-neutra-1920.webp",
    imageAlt: "Sala de estar contemporânea com paredes em tons neutros e iluminação suave",
    featured: true,
  },
  {
    slug: "pintura-residencial",
    title: "Pintura Residencial",
    short: "Soluções completas para a sua casa, da primeira demão ao último detalhe.",
    description:
      "Tratamos a sua casa com o cuidado que ela merece. Planeamos os trabalhos de pintura residencial de forma a minimizar o incómodo para a família, com prazos claros e uma organização rigorosa em cada divisão. Uma solução pensada para quem procura pintores em Braga e arredores com atenção ao detalhe.",
    benefits: [
      "Planeamento por divisões para reduzir o incómodo",
      "Aconselhamento na escolha de cores e acabamentos",
      "Trabalho organizado, limpo e respeitador da sua casa",
      "Orçamento detalhado e sem compromisso",
    ],
    image: "/images/photos/sala-jantar-1920.webp",
    imageAlt: "Sala de jantar luminosa com paredes brancas e grandes janelas",
    featured: true,
  },
  {
    slug: "pintura-comercial",
    title: "Pintura Comercial",
    short: "Espaços comerciais cuidados que transmitem confiança a quem os visita.",
    description:
      "A imagem de um espaço comercial influencia a perceção de clientes e parceiros. Realizamos pintura comercial em Braga e no Norte de Portugal com flexibilidade de horários, para que o seu negócio continue a funcionar com o mínimo de interrupções possível.",
    benefits: [
      "Planeamento flexível, ajustado ao horário do seu negócio",
      "Acabamentos resistentes para zonas de grande circulação",
      "Respeito pelas cores e pela identidade da sua marca",
      "Coordenação simples, com um único interlocutor",
    ],
    image: "/images/photos/rececao-marmore-1920.webp",
    imageAlt: "Receção de espaço comercial com balcão em mármore e paredes claras",
    featured: true,
  },
  {
    slug: "pintura-de-apartamentos",
    title: "Pintura de Apartamentos",
    short: "Ideal para mudanças, arrendamentos e renovações rápidas e bem executadas.",
    description:
      "Seja para entrar numa casa nova, preparar um imóvel para arrendamento ou simplesmente renovar o ambiente, a pintura de apartamentos exige rapidez e rigor. Organizamos os trabalhos para devolver o espaço pronto a habitar, com um acabamento limpo em paredes e tetos.",
    benefits: [
      "Ideal antes de mudanças, vendas ou arrendamentos",
      "Paredes e tetos com acabamento uniforme",
      "Trabalho eficiente, com prazos acordados à partida",
      "Atenção a rodapés, aros de portas e remates",
    ],
    image: "/images/photos/apartamento-vazio-1920.webp",
    imageAlt: "Apartamento vazio com paredes brancas recém-pintadas e pavimento em madeira",
    featured: true,
  },
  {
    slug: "pintura-de-moradias",
    title: "Pintura de Moradias",
    short: "Moradias renovadas por dentro, com um olhar atento a cada espaço.",
    description:
      "Uma moradia tem exigências próprias: pés-direitos altos, escadas, várias divisões e diferentes superfícies. Planeamos a pintura de moradias de forma integrada, para que todo o espaço tenha um acabamento coerente e cuidado.",
    benefits: [
      "Planeamento integrado de todas as divisões",
      "Experiência em escadas, pés-direitos altos e zonas de difícil acesso",
      "Coerência de cores e acabamentos em toda a casa",
      "Acompanhamento próximo do início ao fim",
    ],
    image: "/images/photos/moradia-moderna-1920.webp",
    imageAlt: "Moradia contemporânea com fachada clara e jardim",
    featured: true,
  },
  {
    slug: "pintura-de-escritorios",
    title: "Pintura de Escritórios",
    short: "Ambientes de trabalho renovados, sem parar a sua empresa.",
    description:
      "Um escritório bem cuidado melhora o bem-estar da equipa e a imagem da empresa. Executamos a pintura de escritórios por fases ou fora do horário laboral, sempre que necessário, protegendo equipamentos e postos de trabalho.",
    benefits: [
      "Trabalho por fases ou fora do horário laboral",
      "Proteção de equipamentos e postos de trabalho",
      "Tintas de baixo odor sempre que possível",
      "Ambientes mais luminosos e profissionais",
    ],
    image: "/images/photos/escritorio-open-1920.webp",
    imageAlt: "Escritório moderno em open space com grandes janelas",
    featured: false,
  },
  {
    slug: "pintura-de-espacos-comerciais",
    title: "Pintura de Lojas e Espaços Comerciais",
    short: "Lojas, restaurantes e showrooms prontos para receber clientes.",
    description:
      "Lojas, cafés, restaurantes, clínicas ou showrooms: cada espaço comercial precisa de estar impecável para receber o público. Ajustamos o planeamento à abertura do espaço e entregamos um acabamento à altura da sua marca.",
    benefits: [
      "Calendário pensado para aberturas e remodelações",
      "Acabamentos laváveis e resistentes",
      "Atenção à iluminação e à leitura das cores no espaço",
      "Entrega do espaço limpo e pronto a abrir",
    ],
    image: "/images/photos/loja-boutique-1920.webp",
    imageAlt: "Interior de loja com paredes brancas, prateleiras e expositores minimalistas",
    featured: false,
  },
  {
    slug: "pintura-de-paredes-e-tetos",
    title: "Pintura de Paredes e Tetos",
    short: "Superfícies lisas e uniformes, sem marcas nem diferenças de tom.",
    description:
      "Paredes e tetos são as superfícies que mais definem um espaço. Preparamos cada superfície com cuidado — limpeza, reparação e primário quando necessário — para garantir uma cor uniforme e um acabamento sem marcas.",
    benefits: [
      "Preparação correta de cada superfície",
      "Aplicação de primário quando necessário",
      "Tetos sem marcas de rolo nem manchas",
      "Remates precisos entre paredes, tetos e rodapés",
    ],
    image: "/images/photos/divisao-cinza-1920.webp",
    imageAlt: "Divisão vazia com paredes em cinza claro e teto branco recém-pintados",
    featured: false,
  },
  {
    slug: "renovacao-e-repintura",
    title: "Renovação e Repintura",
    short: "Devolvemos vida a espaços cansados, com um resultado como novo.",
    description:
      "Com o tempo, as paredes perdem cor, acumulam marcas e pequenas fissuras. A renovação e repintura devolve frescura ao espaço, seja para valorizar um imóvel, preparar uma venda ou simplesmente mudar de ambiente.",
    benefits: [
      "Avaliação do estado das superfícies existentes",
      "Tratamento de fissuras, marcas e pequenos danos",
      "Mudança de cor com cobertura uniforme",
      "Valorização do imóvel",
    ],
    image: "/images/photos/pintor-parede-branca-1920.webp",
    imageAlt: "Pintor a renovar uma parede branca de grande dimensão",
    featured: true,
  },
  {
    slug: "acabamentos-interiores",
    title: "Acabamentos Interiores",
    short: "Os detalhes que fazem a diferença: remates, rodapés, portas e aros.",
    description:
      "São os detalhes que distinguem um bom trabalho de um trabalho excelente. Cuidamos dos remates, rodapés, portas, aros e pequenas superfícies, para que o resultado final seja coerente e verdadeiramente acabado.",
    benefits: [
      "Remates limpos e precisos",
      "Pintura de portas, aros e rodapés",
      "Uniformidade entre diferentes superfícies",
      "Um resultado final coerente em todo o espaço",
    ],
    image: "/images/photos/parede-dois-tons-1920.webp",
    imageAlt: "Pormenor de parede pintada em dois tons de bege com remate diagonal preciso",
    featured: false,
  },
];

export const featuredServices = services.filter((s) => s.featured);
