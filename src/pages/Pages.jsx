// Páginas del estudio de tatuajes
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle } from "lucide-react"
import { content } from "../data/content"
import { pageTransition, staggerContainer, scaleIn, fadeInUp, fadeInLeft, fadeInRight, viewportOnce } from "../styles/animations"
import { BookingCTA } from "../components/sections/Sections"
import SectionHeader from "../components/ui/SectionHeader"

// Página de portafolio completo con filtros por estilo
export const PortafolioPage = () => {
  const [active, setActive] = useState("Todos")
  const filtered = active === "Todos" ? content.portfolio : content.portfolio.filter(p => p.style === active)

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      {/* Banner */}
      <div className="pt-24 pb-12 relative overflow-hidden" style={{ background: "#0a0a0a" }}>
        <div className="num-deco absolute bottom-0 right-4 opacity-50">INK</div>
        <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-0.5" style={{ background: "#c0392b" }} />
            <span className="text-[11px] tracking-[0.3em] uppercase font-semibold" style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>Nuestro Arte</span>
          </div>
          <h1 className="font-display" style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)", color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}>Portafolio</h1>
        </div>
      </div>

      {/* Filtros por estilo */}
      <div className="sticky top-16 z-30 py-3 overflow-x-auto" style={{ background: "rgba(10,10,10,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(192,57,43,0.15)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex gap-5 min-w-max">
          {content.styles.map(style => (
            <button key={style} onClick={() => setActive(style)}
              className="text-xs tracking-[0.18em] uppercase whitespace-nowrap font-semibold transition-colors duration-200 py-1"
              style={{
                color: active === style ? "#c0392b" : "rgba(240,240,240,0.3)",
                borderBottom: active === style ? "1px solid #c0392b" : "1px solid transparent",
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "13px",
              }}
            >{style}</button>
          ))}
        </div>
      </div>

      {/* Grid de trabajos */}
      <section className="py-12" style={{ background: "#0a0a0a" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <AnimatePresence mode="wait">
            <motion.div key={active} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              initial="hidden" animate="visible" variants={staggerContainer}
            >
              {filtered.map((work) => (
                <motion.div key={work.id} variants={scaleIn}
                  className="relative overflow-hidden group cursor-ink"
                  style={{ height: "300px" }}
                >
                  <motion.img src={work.image} alt={work.title}
                    className="w-full h-full object-cover img-bw"
                    whileHover={{ scale: 1.06 }} transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "linear-gradient(to top, rgba(10,10,10,0.92), transparent 55%)" }}
                  >
                    <span className="style-badge mb-1.5 inline-block w-fit text-[10px]">{work.style}</span>
                    <p className="font-display text-lg" style={{ color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}>{work.title}</p>
                    <p className="text-xs" style={{ color: "#a0a0a0" }}>by {work.artist}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <BookingCTA />
    </motion.div>
  )
}

// Página de servicios con precios y entregables
export const ServiciosPage = () => (
  <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
    <div className="pt-24 pb-12 relative overflow-hidden" style={{ background: "#0a0a0a" }}>
      <div className="num-deco absolute bottom-0 right-4 opacity-40">SVC</div>
      <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-6 h-0.5" style={{ background: "#c0392b" }} />
          <span className="text-[11px] tracking-[0.3em] uppercase font-semibold" style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>Lo que hacemos</span>
        </div>
        <h1 className="font-display" style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)", color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}>Servicios</h1>
      </div>
    </div>

    <section className="py-14" style={{ background: "#0a0a0a" }}>
      <div className="max-w-5xl mx-auto px-5 md:px-10 space-y-0">
        {content.services.map((service, i) => (
          <motion.div key={service.id} variants={fadeInUp}
            initial="hidden" whileInView="visible" viewport={viewportOnce}
            className="py-10 grid grid-cols-1 md:grid-cols-12 gap-8"
            style={{ borderBottom: "1px solid rgba(240,240,240,0.06)" }}
          >
            {/* Número */}
            <div className="md:col-span-1">
              <span className="font-display text-4xl"
                style={{ color: "rgba(192,57,43,0.25)", fontFamily: "'Bebas Neue', sans-serif" }}
              >{String(service.id).padStart(2, "0")}</span>
            </div>

            {/* Contenido */}
            <div className="md:col-span-7">
              <h2 className="font-display text-3xl md:text-4xl mb-2"
                style={{ color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}
              >{service.title}</h2>
              <p className="text-base leading-relaxed mb-5 font-light" style={{ color: "#a0a0a0", maxWidth: "500px" }}>
                {service.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {service.includes.map((item, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <CheckCircle size={12} style={{ color: "#c0392b" }} />
                    <span className="text-sm font-light" style={{ color: "#a0a0a0" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Precio y duración */}
            <div className="md:col-span-4 flex flex-col justify-start gap-2">
              <div className="p-5" style={{ border: "1px solid rgba(192,57,43,0.2)" }}>
                <p className="text-xs tracking-widest uppercase mb-1 font-semibold" style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>Desde</p>
                <p className="font-display text-3xl" style={{ color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}>{service.priceFrom}</p>
                <p className="text-xs mt-1 font-light" style={{ color: "#a0a0a0" }}>{service.priceNote}</p>
                <div className="h-px my-3" style={{ background: "rgba(240,240,240,0.06)" }} />
                <p className="text-xs font-light" style={{ color: "#a0a0a0" }}>⏱ {service.duration}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
    <BookingCTA />
  </motion.div>
)

// Página de reservar — proceso de 4 pasos + cuidados post-tattoo
export const ReservarPage = () => {
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(content.booking.whatsappMessage)}`
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      <div className="pt-24 pb-12 relative overflow-hidden" style={{ background: "#0a0a0a" }}>
        <div className="num-deco absolute bottom-0 right-4 opacity-40">BKG</div>
        <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-0.5" style={{ background: "#c0392b" }} />
            <span className="text-[11px] tracking-[0.3em] uppercase font-semibold" style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>Agenda tu sesión</span>
          </div>
          <h1 className="font-display" style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)", color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}>Reservar</h1>
        </div>
      </div>

      <section className="py-16 md:py-24" style={{ background: "#0a0a0a" }}>
        <div className="max-w-5xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

            {/* Proceso de reserva */}
            <motion.div initial="hidden" animate="visible" variants={fadeInLeft}>
              <h2 className="font-display text-3xl mb-2" style={{ color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}>
                {content.booking.headline}
              </h2>
              <div className="w-10 h-0.5 mb-5" style={{ background: "#c0392b" }} />
              <p className="text-base font-light mb-10 leading-relaxed" style={{ color: "#a0a0a0" }}>
                {content.booking.subheadline}
              </p>

              {/* Pasos */}
              <div className="space-y-6 mb-10">
                {content.booking.steps.map((step) => (
                  <div key={step.num} className="flex gap-4">
                    <div className="w-10 h-10 flex items-center justify-center shrink-0 font-bold text-sm"
                      style={{ background: "#c0392b", color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}
                    >{step.num}</div>
                    <div>
                      <h4 className="font-display text-lg mb-0.5" style={{ color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}>
                        {step.title}
                      </h4>
                      <p className="text-sm font-light leading-relaxed" style={{ color: "#a0a0a0" }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Botón de WhatsApp */}
              <motion.a href={waUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full py-4 text-sm tracking-widest uppercase font-semibold transition-all duration-200"
                style={{ background: "#25D366", color: "#ffffff", fontFamily: "'Bebas Neue', sans-serif" }}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                {content.booking.cta}
              </motion.a>
              <p className="text-center text-xs mt-3 font-light" style={{ color: "rgba(240,240,240,0.3)" }}>{content.booking.note}</p>
            </motion.div>

            {/* Datos + cuidados post-tattoo */}
            <motion.div initial="hidden" animate="visible" variants={fadeInRight} className="space-y-5">

              {/* Datos del estudio */}
              <div className="p-7" style={{ background: "#111111", border: "1px solid rgba(240,240,240,0.06)" }}>
                <h3 className="font-display text-xl mb-5" style={{ color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}>El Estudio</h3>
                {[
                  { label: "Dirección",  val: `${content.business.address}, ${content.business.city}` },
                  { label: "Teléfono",   val: content.business.phone },
                  { label: "Email",      val: content.business.email },
                  { label: "Mar–Sáb",    val: content.business.hours.weekdays },
                  { label: "Domingo",    val: content.business.hours.sunday },
                  { label: "Lunes",      val: content.business.hours.monday },
                ].map(({ label, val }) => (
                  <div key={label} className="py-2.5" style={{ borderBottom: "1px solid rgba(240,240,240,0.04)" }}>
                    <p className="text-[10px] tracking-[0.2em] uppercase mb-0.5 font-semibold" style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>{label}</p>
                    <p className="text-sm font-light" style={{ color: "rgba(240,240,240,0.5)" }}>{val}</p>
                  </div>
                ))}
              </div>

              {/* Cuidados post-tattoo */}
              <div className="p-7" style={{ background: "#111111", border: "1px solid rgba(192,57,43,0.2)" }}>
                <h3 className="font-display text-xl mb-4" style={{ color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}>
                  {content.aftercare.title}
                </h3>
                <div className="space-y-3">
                  {content.aftercare.steps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5"
                        style={{ background: "rgba(192,57,43,0.15)", color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}
                      >{i + 1}</div>
                      <p className="text-sm font-light" style={{ color: "#a0a0a0" }}>{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
