// Encabezado de sección — estilo dark ink con línea de sangre
import { motion } from "framer-motion"
import { fadeInUp, viewportOnce } from "../../styles/animations"

const SectionHeader = ({ eyebrow, title, subtitle, align = "left", light = true, className = "" }) => {
  const tc   = light ? "#f0f0f0" : "#0a0a0a"
  const tsub = light ? "#a0a0a0" : "#6b6b6b"

  return (
    <motion.div
      className={`mb-12 relative ${align === "center" ? "text-center" : ""} ${className}`}
      initial="hidden" whileInView="visible" viewport={viewportOnce} variants={fadeInUp}
    >
      {/* Eyebrow */}
      {eyebrow && (
        <div className={`flex items-center gap-3 mb-3 ${align === "center" ? "justify-center" : ""}`}>
          <div className="w-6 h-0.5" style={{ background: "#c0392b" }} />
          <span className="text-[11px] tracking-[0.3em] uppercase font-semibold"
            style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {eyebrow}
          </span>
        </div>
      )}

      {/* Título Bebas Neue */}
      <h2 className="font-display leading-tight mb-3"
        style={{
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          color: tc,
          fontFamily: "'Bebas Neue', sans-serif",
          letterSpacing: "0.03em",
        }}
      >
        {title}
      </h2>

      {/* Línea roja corta */}
      <div className={`w-10 h-0.5 mb-4 ${align === "center" ? "mx-auto" : ""}`}
        style={{ background: "#c0392b" }}
      />

      {subtitle && (
        <p className={`text-base leading-relaxed max-w-xl ${align === "center" ? "mx-auto" : ""}`}
          style={{ color: tsub, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 300 }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
export default SectionHeader
