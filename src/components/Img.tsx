import type { ImgHTMLAttributes } from "react";

/**
 * Imagem responsiva. Se o ficheiro terminar em "-1920.webp", o site
 * usa automaticamente a versão "-960.webp" em ecrãs mais pequenos.
 */
export function srcSetFor(src: string) {
  if (/-1920\.webp$/.test(src)) {
    const small = src.replace(/-1920\.webp$/, "-960.webp");
    return `${small} 960w, ${src} 1920w`;
  }
  return undefined;
}

type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string; priority?: boolean };

export function Img({ src, alt, priority, sizes = "100vw", className, ...rest }: Props) {
  return (
    <img
      src={src}
      srcSet={srcSetFor(src)}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
      {...rest}
    />
  );
}
