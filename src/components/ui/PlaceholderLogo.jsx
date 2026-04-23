// Logo placeholder — aguja estilizada para estudio de tatuajes
import { motion } from "framer-motion"

export const PlaceholderLogo = ({ className = "", size = "md", light = false }) => {
  const s = {
    sm: { t: "text-sm",  sub: "text-[8px]",  i: 26 },
    md: { t: "text-base", sub: "text-[9px]", i: 32 },
    lg: { t: "text-lg",  sub: "text-[10px]", i: 38 },
  }[size] || { t: "text-base", sub: "text-[9px]", i: 32 }

  const tc = light ? "#f0f0f0" : "#0a0a0a"
  const bg = light ? "rgba(240,240,240,0.08)" : "rgba(10,10,10,0.08)"

  return (
    <motion.div className={`inline-flex items-center gap-2.5 cursor-default select-none ${className}`}
      whileHover={{ opacity: 0.85 }} transition={{ duration: 0.2 }}
    >
      {/* SVG de aguja de tatuar estilizada */}
      <svg width={s.i} height={s.i} viewBox="0 0 36 36" fill="none">
        {/* Fondo */}
        <rect width="36" height="36" rx="4" fill={light ? "rgba(192,57,43,0.15)" : "rgba(192,57,43,0.12)"} />
        {/* Cuerpo de la aguja — línea diagonal */}
        <line x1="8" y1="28" x2="26" y2="8" stroke="#c0392b" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Punta de la aguja */}
        <circle cx="26" cy="8" r="2" fill="#c0392b"/>
        {/* Tinta — gota en la base */}
        <ellipse cx="9" cy="27" rx="3" ry="2" fill="#c0392b" opacity="0.6" transform="rotate(-45 9 27)"/>
        {/* Detalle del mango */}
        <line x1="8" y1="28" x2="11" y2="31" stroke={tc} strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
      </svg>

      <div className="flex flex-col leading-none gap-0.5">
        <span className={`${s.t} font-display tracking-[0.1em] uppercase`}
          style={{ color: light ? "#f0f0f0" : "#0a0a0a", fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Tu Estudio
        </span>
        <span className={`${s.sub} tracking-[0.2em] uppercase font-medium`}
          style={{ color: "#c0392b" }}
        >
          Tattoo & Piercing
        </span>
      </div>
    </motion.div>
  )
}

export default PlaceholderLogo
