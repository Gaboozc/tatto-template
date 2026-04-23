// Secciones del estudio de tatuajes
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, Shield, CheckCircle } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import {
  heroTitle, heroSubtitle, heroCTA, fadeIn, fadeInUp, fadeInLeft, fadeInRight,
  staggerContainer, scaleIn, staggerSlow, viewportOnce, portfolioHover,
} from "../../styles/animations"

// Hero full screen con imagen dramática y texto masivo
export const Hero = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#0a0a0a" }}>
    {/* Imagen de fondo con zoom lento */}
    <motion.div className="absolute inset-0 z-0" initial={{ scale: 1.07 }} animate={{ scale: 1 }} transition={{ duration: 2, ease: "easeOut" }}>
      <img src={content.hero.image} alt="Artista tatuando" className="w-full h-full object-cover img-bw" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(100deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 55%, rgba(10,10,10,0.3) 100%)" }} />
    </motion.div>

    {/* Número decorativo del año de fundación */}
    <div className="absolute bottom-0 right-0 num-deco select-none pointer-events-none pr-8 pb-4">
      {content.business.founded}
    </div>

    {/* Línea vertical decorativa */}
    <div className="absolute top-20 bottom-20 left-[52%] w-px hidden lg:block"
      style={{ background: "linear-gradient(to bottom, transparent, rgba(192,57,43,0.2), transparent)" }}
    />

    {/* Contenido */}
    <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 w-full pt-20">
      <motion.div className="max-w-2xl" initial="hidden" animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
      >
        {/* Eyebrow */}
        <motion.div variants={fadeIn} className="flex items-center gap-3 mb-6">
          <div className="h-0.5 w-8" style={{ background: "#c0392b" }} />
          <span className="text-[11px] tracking-[0.3em] uppercase font-semibold" style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>
            {content.hero.eyebrow}
          </span>
        </motion.div>

        {/* Título masivo Bebas Neue */}
        <motion.h1 variants={heroTitle}
          className="font-display leading-none mb-5"
          style={{
            fontSize: "clamp(5rem, 13vw, 11rem)",
            color: "#f0f0f0",
            fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: "0.02em",
            whiteSpace: "pre-line",
          }}
        >
          {content.hero.headline}
        </motion.h1>

        {/* Línea roja */}
        <motion.div variants={heroSubtitle} className="w-14 h-0.5 mb-5" style={{ background: "#c0392b" }} />

        {/* Subtítulo */}
        <motion.p variants={heroSubtitle} className="text-base md:text-lg leading-relaxed mb-10 font-light"
          style={{ color: "rgba(240,240,240,0.5)", maxWidth: "480px" }}
        >
          {content.hero.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={heroCTA} className="flex flex-col sm:flex-row gap-4 mb-12">
          <Link to="/portafolio"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm tracking-widest uppercase font-semibold transition-all duration-200"
            style={{ background: "#c0392b", color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}
            onMouseEnter={e => e.currentTarget.style.background = "#a93226"}
            onMouseLeave={e => e.currentTarget.style.background = "#c0392b"}
          >
            {content.hero.cta.primary} <ArrowRight size={14} />
          </Link>
          <Link to="/reservar"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm tracking-widest uppercase font-semibold transition-all duration-200"
            style={{ border: "1px solid rgba(240,240,240,0.2)", color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#c0392b"; e.currentTarget.style.color = "#c0392b" }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(240,240,240,0.2)"; e.currentTarget.style.color = "#f0f0f0" }}
          >
            {content.hero.cta.secondary}
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div variants={heroCTA} className="flex flex-wrap gap-10 pt-8"
          style={{ borderTop: "1px solid rgba(240,240,240,0.07)" }}
        >
          {content.hero.stats.map((stat, i) => (
            <div key={i}>
              <div className="font-display text-3xl" style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>{stat.value}</div>
              <div className="text-[11px] tracking-wider uppercase mt-0.5" style={{ color: "rgba(240,240,240,0.3)" }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>

    {/* Badge de higiene en esquina */}
    <motion.div
      className="absolute bottom-6 left-5 md:left-10 flex items-center gap-2 px-4 py-2 z-10"
      style={{ background: "rgba(10,10,10,0.8)", border: "1px solid rgba(192,57,43,0.3)" }}
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
    >
      <Shield size={12} style={{ color: "#c0392b" }} />
      <span className="text-xs font-semibold" style={{ color: "rgba(240,240,240,0.5)" }}>
        {content.business.hygiene}
      </span>
    </motion.div>
  </section>
)

// Preview del portafolio — 3 imágenes BW con hover a color
export const PortfolioPreview = () => {
  const featured = content.portfolio.filter(p => p.featured)
  return (
    <section className="py-24 md:py-28" style={{ background: "#0a0a0a" }}>
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader eyebrow="Nuestro Trabajo" title="Portafolio" className="mb-0" />
          <Link to="/portafolio"
            className="hidden md:inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold transition-colors duration-200"
            style={{ color: "#a0a0a0", fontFamily: "'Bebas Neue', sans-serif" }}
            onMouseEnter={e => e.currentTarget.style.color = "#c0392b"}
            onMouseLeave={e => e.currentTarget.style.color = "#a0a0a0"}
          >
            Ver todo <ArrowRight size={12} />
          </Link>
        </div>

        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-3"
          initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}
        >
          {featured.map((work) => (
            <motion.div key={work.id} variants={scaleIn}
              className="relative overflow-hidden group cursor-ink"
              style={{ height: "380px" }}
            >
              <motion.img src={work.image} alt={work.title}
                className="w-full h-full object-cover img-bw"
                whileHover={{ scale: 1.06 }} transition={{ duration: 0.5 }}
              />
              {/* Overlay con info — aparece en hover */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(to top, rgba(10,10,10,0.9), transparent 50%)" }}
              >
                <span className="style-badge mb-2 inline-block w-fit">{work.style}</span>
                <h3 className="font-display text-xl" style={{ color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}>{work.title}</h3>
                <p className="text-xs" style={{ color: "#a0a0a0" }}>by {work.artist}</p>
              </div>
              {/* Borde rojo en hover */}
              <div className="absolute inset-0 border-0 group-hover:border group-hover:border-blood/40 transition-all duration-300"
                style={{ borderColor: "rgba(192,57,43,0.4)" }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Artistas del estudio
export const Artists = () => (
  <section className="py-24 md:py-28 section-ash">
    <div className="max-w-7xl mx-auto px-5 md:px-10">
      <SectionHeader eyebrow="El Equipo" title="Nuestros Artistas"
        subtitle="Cada artista tiene su estilo único. Encuentra al que mejor conecte con tu visión."
      />
      <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}
      >
        {content.artists.map((artist) => (
          <motion.div key={artist.id} variants={scaleIn}
            className="overflow-hidden group"
            style={{ background: "#0a0a0a", border: "1px solid rgba(160,160,160,0.08)" }}
            whileHover={{ borderColor: "rgba(192,57,43,0.3)" }}
            transition={{ duration: 0.2 }}
          >
            {/* Foto del artista BW → color en hover */}
            <div className="relative h-64 overflow-hidden">
              <motion.img src={artist.photo} alt={artist.name}
                className="w-full h-full object-cover img-bw"
                whileHover={{ scale: 1.05 }} transition={{ duration: 0.5 }}
              />
              {/* Badge de disponibilidad */}
              <div className="absolute top-3 right-3 px-3 py-1 text-[10px] font-bold tracking-widest uppercase"
                style={{
                  background: artist.available ? "rgba(34,197,94,0.9)" : "rgba(160,160,160,0.3)",
                  color: artist.available ? "#ffffff" : "#a0a0a0",
                  fontFamily: "'Bebas Neue', sans-serif",
                }}
              >
                {artist.available ? "Disponible" : "Agenda Llena"}
              </div>
            </div>

            {/* Info */}
            <div className="p-5">
              <h3 className="font-display text-xl mb-0.5"
                style={{ color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}
              >{artist.name}</h3>
              <p className="text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}
              >{artist.specialty}</p>
              <p className="text-sm mb-4 leading-relaxed font-light" style={{ color: "#a0a0a0" }}>{artist.bio}</p>

              {/* Estilos del artista */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {artist.styles.map((style) => (
                  <span key={style} className="style-badge text-[10px] px-2 py-0.5">{style}</span>
                ))}
              </div>

              <div className="pt-3" style={{ borderTop: "1px solid rgba(160,160,160,0.08)" }}>
                <span className="text-xs" style={{ color: "#a0a0a0" }}>{artist.instagram}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
)

// CTA de reserva
export const BookingCTA = () => {
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(content.booking.whatsappMessage)}`
  return (
    <section className="py-20 relative overflow-hidden" style={{ background: "#c0392b" }}>
      {/* Ruido de textura sobre el rojo */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          backgroundSize: "150px",
        }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-5 md:px-10 text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportOnce} transition={{ duration: 0.6 }}>
          <h2 className="font-display mb-3 leading-tight"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {content.booking.headline}
          </h2>
          <p className="text-base mb-8 font-light" style={{ color: "rgba(240,240,240,0.7)" }}>
            {content.booking.subheadline}
          </p>
          <motion.a href={waUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-9 py-4 text-sm tracking-widest uppercase font-semibold transition-all duration-200"
            style={{ background: "#0a0a0a", color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}
            whileHover={{ scale: 1.03, background: "#1a1a1a" }} whileTap={{ scale: 0.97 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#f0f0f0">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            {content.booking.cta}
          </motion.a>
          <p className="mt-4 text-xs" style={{ color: "rgba(240,240,240,0.55)" }}>{content.booking.note}</p>
        </motion.div>
      </div>
    </section>
  )
}
