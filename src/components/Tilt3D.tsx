import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Objeto "3D": inclina-se em perspetiva conforme a posição do rato,
 * flutua suavemente e projeta uma sombra que acompanha o movimento.
 * Usa apenas transformações CSS (leve, sem WebGL).
 */
export function Tilt3D({ children, className = "", max = 10, float = true }: { children: ReactNode; className?: string; max?: number; float?: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const cfg = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-max, max]), cfg);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [max, -max]), cfg);
  const shadowX = useTransform(rotY, (v) => `${-v * 1.6}px`);
  const glareX = useTransform(mx, [-0.5, 0.5], ["20%", "80%"]);
  const glareY = useTransform(my, [-0.5, 0.5], ["15%", "85%"]);
  const glare = useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgb(255 255 255 / 0.35), transparent 55%)`);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`relative [perspective:1200px] ${className}`}>
      <motion.div
        animate={float && !reduce ? { y: [0, -14, 0] } : undefined}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <motion.div style={reduce ? undefined : { rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }} className="relative">
          {children}
          {!reduce && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: glare }} />}
        </motion.div>
      </motion.div>
      {/* sombra no "chão" */}
      <motion.div
        aria-hidden="true"
        className="mx-auto -mt-6 h-6 w-2/3 rounded-[50%] bg-ink/25 blur-xl"
        style={reduce ? undefined : { x: shadowX }}
        animate={float && !reduce ? { scaleX: [1, 0.86, 1], opacity: [0.7, 0.45, 0.7] } : undefined}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
