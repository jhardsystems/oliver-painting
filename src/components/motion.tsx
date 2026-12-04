import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef, type ReactNode } from "react";
import { Img } from "./Img";

export const ease = [0.22, 1, 0.36, 1] as const;
export const easeRoll = [0.65, 0, 0.35, 1] as const;

/** Revela o conteúdo quando entra no ecrã (fade + subida suave) */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p" | "span";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </M>
  );
}

const lineParent: Variants = {
  hidden: {},
  show: (delay: number = 0) => ({ transition: { staggerChildren: 0.07, delayChildren: delay } }),
};
const lineChild: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1, ease } },
};

/**
 * Título com revelação palavra a palavra (máscara por palavra).
 * Use "|" para forçar mudança de linha e *texto* para itálico dourado.
 */
export function SplitHeading({
  text,
  as = "h2",
  className,
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const lines = text.split("|");
  const plain = text.replace(/[|*]/g, " ").replace(/\s+/g, " ").trim();
  const anim = immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag
      className={className}
      aria-label={plain}
      initial={reduce ? false : "hidden"}
      {...anim}
      variants={lineParent}
      custom={delay}
    >
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line
            .trim()
            .split(/(\*[^*]+\*)/)
            .filter(Boolean)
            .flatMap((chunk, ci) => {
              const italic = chunk.startsWith("*");
              return chunk
                .replace(/\*/g, "")
                .split(" ")
                .filter(Boolean)
                .map((word, wi) => (
                  <span key={`${ci}-${wi}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom mr-[0.22em]">
                    <motion.span
                      variants={reduce ? undefined : lineChild}
                      className={`inline-block ${italic ? "italic text-gold-deep" : ""}`}
                    >
                      {word}
                    </motion.span>
                  </span>
                ));
            })}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Imagem com revelação "passagem de rolo": uma faixa dourada atravessa a
 * imagem da esquerda para a direita e descobre a fotografia — a assinatura
 * visual da marca.
 */
export function RollerImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  sizes,
  priority,
  delay = 0,
  parallax = 0,
  immediate = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  delay?: number;
  parallax?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);

  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -15% 0px" } };

  return (
    <motion.div ref={ref} className={`relative overflow-hidden ${className}`} initial={reduce ? false : "hidden"} {...trigger}>
      <motion.div
        className="absolute inset-0"
        variants={{
          hidden: { clipPath: "inset(0 100% 0 0)" },
          show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.35, ease: easeRoll, delay } },
        }}
      >
        <motion.div className="absolute inset-[-8%_0]" style={parallax && !reduce ? { y } : undefined}>
          <motion.div
            className="h-full w-full"
            variants={{
              hidden: { scale: 1.14 },
              show: { scale: 1, transition: { duration: 1.8, ease, delay } },
            }}
          >
            <Img src={src} alt={alt} sizes={sizes} priority={priority} className={`h-full w-full object-cover ${imgClassName}`} />
          </motion.div>
        </motion.div>
      </motion.div>
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[14%] bg-gradient-to-r from-gold/0 via-gold-light/80 to-gold/0 mix-blend-multiply"
          variants={{
            hidden: { x: "-100%", opacity: 0 },
            show: { x: ["-100%", "720%"], opacity: [0, 1, 0], transition: { duration: 1.35, ease: easeRoll, delay } },
          }}
        />
      )}
    </motion.div>
  );
}

/** Imagem com ligeiro efeito de paralaxe ao fazer scroll */
export function ParallaxImage({ src, alt, className = "", amount = 10, sizes }: { src: string; alt: string; className?: string; amount?: number; sizes?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div className="absolute inset-[-12%_0]" style={reduce ? undefined : { y }}>
        <Img src={src} alt={alt} sizes={sizes} className="h-full w-full object-cover" />
      </motion.div>
    </div>
  );
}
