/**
 * Otimiza imagens para o site (gera WebP em 1920 px e 960 px de largura).
 *
 * Uso:
 *   npm run images -- <pasta-ou-ficheiro> [pasta-de-destino]
 *
 * Exemplos:
 *   npm run images -- "C:/Fotos/moradia-gualtar" public/images/projetos/moradia-gualtar
 *   npm run images -- foto.jpg public/images/projetos/loja
 *
 * Resultado: nome-1920.webp e nome-960.webp (o site escolhe automaticamente a versão certa).
 * PNG com transparência mantêm a transparência.
 */
import sharp from "sharp";
import { mkdirSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join } from "node:path";

const [input, outDir = "public/images/projetos"] = process.argv.slice(2);
if (!input) {
  console.log('Uso: npm run images -- <pasta-ou-ficheiro> [pasta-de-destino]');
  process.exit(1);
}
const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"]);
const files = statSync(input).isDirectory()
  ? readdirSync(input).filter((f) => exts.has(extname(f).toLowerCase())).map((f) => join(input, f))
  : [input];

mkdirSync(outDir, { recursive: true });
const slug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

for (const file of files) {
  const name = slug(basename(file, extname(file)));
  for (const width of [1920, 960]) {
    const out = join(outDir, `${name}-${width}.webp`);
    const info = await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 74, alphaQuality: 90, effort: 5 }).toFile(out);
    console.log(`✔ ${out}  (${Math.round(info.size / 1024)} KB)`);
  }
}
console.log(`\nUse no projects.ts, por exemplo: "/${outDir.replace(/^public\//, "")}/${slug(basename(files[0], extname(files[0])))}-1920.webp"`);
