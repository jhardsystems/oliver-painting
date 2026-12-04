import { motion, useReducedMotion } from "motion/react";
import { easeRoll } from "./motion";

/**
 * Mapa esquemático do Norte de Portugal: posições relativas calculadas a partir
 * das coordenadas reais de cada cidade. Braga ao centro, como sede.
 */
const cities = [
  { name: "Viana do Castelo", x: 46, y: 65, anchor: "start" as const, dx: 12, dy: -8 },
  { name: "Barcelos", x: 127, y: 158, anchor: "end" as const, dx: -12, dy: -6 },
  { name: "Guimarães", x: 254, y: 211, anchor: "start" as const, dx: 12, dy: 4 },
  { name: "V. N. de Famalicão", x: 166, y: 229, anchor: "end" as const, dx: -12, dy: 16 },
  { name: "Porto", x: 131, y: 381, anchor: "start" as const, dx: 12, dy: 4 },
  { name: "Vila Real", x: 466, y: 293, anchor: "end" as const, dx: -12, dy: 4 },
];
const braga = { x: 204, y: 147 };

export function ServiceAreaMap() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 520 440" className="h-auto w-full" role="img" aria-label="Mapa esquemático: sede em Braga e serviço em Viana do Castelo, Barcelos, Guimarães, Vila Nova de Famalicão, Porto e Vila Real">
      <defs>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="var(--color-stone)" />
        </pattern>
        <linearGradient id="sea" x1="0" x2="1">
          <stop offset="0" stopColor="var(--color-sand)" stopOpacity="1" />
          <stop offset="1" stopColor="var(--color-sand)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="520" height="440" fill="url(#dots)" opacity=".7" />
      {/* faixa atlântica */}
      <path d="M0 0 H40 C36 70 50 110 70 170 C88 240 100 320 112 440 H0 Z" fill="url(#sea)" />
      <path d="M40 0 C36 70 50 110 70 170 C88 240 100 320 112 440" fill="none" stroke="var(--color-gold)" strokeOpacity=".5" strokeWidth="1" strokeDasharray="3 5" />
      <text x="18" y="300" transform="rotate(-90 18 300)" className="fill-muted" fontSize="9" letterSpacing="3.5">OCEANO ATLÂNTICO</text>

      {[70, 150, 240].map((r, i) => (
        <motion.circle
          key={r}
          cx={braga.x}
          cy={braga.y}
          r={r}
          fill="none"
          stroke="var(--color-gold)"
          strokeOpacity={0.35 - i * 0.08}
          strokeDasharray="2 6"
          initial={reduce ? false : { scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2 + i * 0.15, ease: easeRoll }}
          style={{ transformOrigin: `${braga.x}px ${braga.y}px` }}
        />
      ))}

      {cities.map((c, i) => (
        <g key={c.name}>
          <motion.line
            x1={braga.x}
            y1={braga.y}
            x2={c.x}
            y2={c.y}
            stroke="var(--color-ink)"
            strokeOpacity=".28"
            strokeWidth="1"
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.5 + i * 0.12, ease: easeRoll }}
          />
          <motion.g
            initial={reduce ? false : { opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1 + i * 0.12 }}
          >
            <circle cx={c.x} cy={c.y} r="5" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="1.4" />
            <text x={c.x + c.dx} y={c.y + c.dy} textAnchor={c.anchor} fontSize="13" fontWeight="600" className="fill-ink">
              {c.name}
            </text>
          </motion.g>
        </g>
      ))}

      <circle cx={braga.x} cy={braga.y} r="16" fill="var(--color-gold)" opacity=".18">
        {!reduce && <animate attributeName="r" values="12;24;12" dur="3.2s" repeatCount="indefinite" />}
      </circle>
      <circle cx={braga.x} cy={braga.y} r="8" fill="var(--color-ink)" stroke="var(--color-gold)" strokeWidth="2.5" />
      <text x={braga.x + 16} y={braga.y - 10} fontSize="20" fontWeight="600" fontFamily="var(--font-display)" className="fill-ink">
        Braga
      </text>
      <text x={braga.x + 16} y={braga.y + 6} fontSize="9" letterSpacing="2.5" className="fill-gold-deep" fontWeight="700">
        SEDE
      </text>
    </svg>
  );
}
