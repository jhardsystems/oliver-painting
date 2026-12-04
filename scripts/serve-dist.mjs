/**
 * Servidor de teste local que imita as regras do .htaccess (Apache/HostGator):
 *   ficheiro real -> serve ; /pagina -> pagina.html ; caso contrário -> 404.html (estado 404)
 * Uso: npm run serve:dist   (depois de npm run build)  ->  http://localhost:4174
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const port = Number(process.env.PORT) || 4174;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain",
};
const isFile = async (p) => (await stat(p).catch(() => null))?.isFile() ?? false;

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (path.length > 1 && path.endsWith("/")) {
    res.writeHead(301, { Location: path.slice(0, -1) });
    return res.end();
  }
  const safe = normalize(path).replace(/^([/\\])+/, "");
  let file = join(dist, safe || "index.html");
  let status = 200;
  if (!(await isFile(file))) {
    if (await isFile(file + ".html")) file += ".html";
    else {
      file = join(dist, "404.html");
      status = 404;
    }
  }
  const body = await readFile(file);
  res.writeHead(status, { "Content-Type": types[extname(file)] || "application/octet-stream" });
  res.end(body);
  console.log(status, path, "->", file.replace(dist, ""));
}).listen(port, () => console.log(`Teste do build (regras Apache) em http://localhost:${port}`));
