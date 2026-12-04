import { useEffect } from "react";
import { businessConfig } from "../config/business";

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Atualiza título, descrição, canónico e Open Graph ao navegar.
 * (O HTML estático de cada página é gerado no build por scripts/postbuild.mjs.)
 */
export function Seo({ title, description, path, image = "/images/brand/og-oliver-painting.jpg", noindex }: { title: string; description: string; path: string; image?: string; noindex?: boolean }) {
  useEffect(() => {
    const url = `${businessConfig.siteUrl}${path === "/" ? "/" : path}`;
    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:image"]', "property", "og:image", `${businessConfig.siteUrl}${image}`);
    setMeta('meta[name="robots"]', "name", "robots", noindex ? "noindex, follow" : "index, follow");
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
  }, [title, description, path, image, noindex]);
  return null;
}
