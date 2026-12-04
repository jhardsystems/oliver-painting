/**
 * Pós-build: gera um ficheiro HTML por página (com título, descrição, canónico,
 * Open Graph e dados estruturados próprios), o sitemap.xml, o robots.txt e o 404.html.
 *
 * Resultado em dist/:
 *   index.html, servicos.html, portfolio.html, orcamento.html, contactos.html,
 *   portfolio/<id>.html, 404.html, sitemap.xml, robots.txt, .htaccess
 *
 * O .htaccess faz com que /servicos sirva servicos.html (sem necessidade de Node no servidor).
 * Requer Node.js 22.18+ (lê diretamente os ficheiros .ts de configuração).
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { businessConfig, serviceLocations } from "../src/config/business.ts";
import { faqs, pageSeo } from "../src/data/seo.ts";
import { projects } from "../src/data/projects.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const site = businessConfig.siteUrl.replace(/\/$/, "");
const ogDefault = "/images/brand/og-oliver-painting.jpg";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const isPlaceholder = (v) => !v || /X{3,}/.test(v);

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HousePainter",
  "@id": `${site}/#empresa`,
  name: businessConfig.name,
  url: `${site}/`,
  logo: `${site}/images/brand/logo-oliver-painting.jpg`,
  image: `${site}${ogDefault}`,
  slogan: businessConfig.tagline,
  description:
    "Empresa de pintura sediada em Braga. Pintura de interiores, residencial e comercial, apartamentos, moradias, escritórios, renovação e repintura no Norte de Portugal.",
  address: {
    "@type": "PostalAddress",
    addressLocality: businessConfig.city,
    addressRegion: businessConfig.region,
    addressCountry: businessConfig.countryCode,
  },
  areaServed: [...serviceLocations.map((name) => ({ "@type": "City", name })), { "@type": "AdministrativeArea", name: "Norte de Portugal" }],
  knowsLanguage: "pt-PT",
  ...(!isPlaceholder(businessConfig.phone) ? { telephone: businessConfig.phone } : {}),
  ...(!isPlaceholder(businessConfig.email) ? { email: businessConfig.email } : {}),
  ...(Object.values(businessConfig.social).some(Boolean) ? { sameAs: Object.values(businessConfig.social).filter(Boolean) } : {}),
};

const website = { "@context": "https://schema.org", "@type": "WebSite", name: businessConfig.name, url: `${site}/`, inLanguage: "pt-PT" };

function head({ title, description, path, image = ogDefault, noindex = false, jsonld = [] }) {
  const url = `${site}${path}`;
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow"}" />`,
    noindex ? "" : `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_PT" />`,
    `<meta property="og:site_name" content="${esc(businessConfig.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(site + image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="geo.region" content="PT-03" />`,
    `<meta name="geo.placename" content="Braga" />`,
    ...jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`),
  ]
    .filter(Boolean)
    .join("\n    ");
}

function render(meta) {
  return template.replace(/<!--SEO:START-->[\s\S]*?<!--SEO:END-->/, head(meta));
}

function write(file, html) {
  const out = join(dist, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

const pages = [
  { file: "index.html", seo: pageSeo.home, jsonld: [localBusiness, website], priority: "1.0" },
  {
    file: "servicos.html",
    seo: pageSeo.services,
    jsonld: [
      localBusiness,
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
    priority: "0.9",
  },
  { file: "portfolio.html", seo: pageSeo.portfolio, priority: "0.8" },
  { file: "orcamento.html", seo: pageSeo.quote, priority: "0.9" },
  { file: "contactos.html", seo: pageSeo.contact, jsonld: [localBusiness], priority: "0.7" },
];

for (const p of pages) write(p.file, render({ ...p.seo, jsonld: p.jsonld }));

for (const pr of projects) {
  write(
    `portfolio/${pr.id}.html`,
    render({
      title: `${pr.title} · ${pr.location} | ${businessConfig.name}`,
      description: pr.description.slice(0, 155),
      path: `/portfolio/${pr.id}`,
      image: pr.cover.replace(/-1920\.webp$/, "-960.webp"),
      // projetos de demonstração não são indexados pelo Google
      noindex: pr.demo,
    }),
  );
}

write("404.html", render({ title: `Página não encontrada | ${businessConfig.name}`, description: "A página que procura não existe.", path: "/404", noindex: true }));

const today = new Date().toISOString().slice(0, 10);
const urls = [
  ...pages.map((p) => ({ loc: `${site}${p.seo.path}`, priority: p.priority })),
  ...projects.filter((p) => !p.demo).map((p) => ({ loc: `${site}/portfolio/${p.id}`, priority: "0.6" })),
];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`)
    .join("\n")}\n</urlset>\n`,
);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

if (!existsSync(join(dist, ".htaccess"))) console.warn("⚠️  dist/.htaccess em falta — verifique public/.htaccess");

const warnings = [];
if (!/^\d{9,15}$/.test(businessConfig.whatsappNumber)) warnings.push("Número de WhatsApp por configurar (src/config/business.ts)");
if (!businessConfig.phone) warnings.push("Telefone por preencher");
if (!businessConfig.email) warnings.push("Email por preencher");
if (projects.every((p) => p.demo)) warnings.push("Portefólio só com projetos de demonstração");

console.log(`\n✔ Páginas geradas: ${pages.length + projects.length + 1} · sitemap com ${urls.length} URL(s) · domínio ${site}`);
if (warnings.length) console.log("\nℹ️  Por completar antes de publicar:\n  - " + warnings.join("\n  - ") + "\n");
