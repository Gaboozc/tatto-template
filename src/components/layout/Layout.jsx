// Navbar, Footer y WhatsApp para estudio de tatuajes
import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, MapPin, Phone, Mail, Clock, Instagram } from "lucide-react"
import { PlaceholderLogo } from "../ui/PlaceholderLogo"
import { content } from "../../data/content"

// Navbar — negro sólido con borde rojo inferior
export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <>
      <motion.nav
        initial={{ y: -64, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: "rgba(10,10,10,0.97)",
          backdropFilter: "blur(12px)",
          borderBottom: scrolled ? "1px solid rgba(192,57,43,0.3)" : "1px solid rgba(160,160,160,0.06)",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex items-center justify-between h-16 md:h-18">
            <Link to="/"><PlaceholderLogo size="sm" light /></Link>

            {/* Links desktop */}
            <div className="hidden md:flex items-center gap-8">
              {content.nav.links.map((link) => (
                <Link key={link.href} to={link.href}
                  className="text-xs tracking-[0.2em] uppercase font-semibold transition-colors duration-200 relative"
                  style={{
                    color: location.pathname === link.href ? "#c0392b" : "rgba(240,240,240,0.5)",
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "13px",
                  }}
                >
                  {link.label}
                  {location.pathname === link.href && (
                    <motion.span layoutId="activeTattoo"
                      className="absolute -bottom-1 left-0 right-0 h-px"
                      style={{ background: "#c0392b" }}
                    />
                  )}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link to="/reservar"
                className="hidden md:inline-flex px-5 py-2.5 text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-200"
                style={{ background: "#c0392b", color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}
                onMouseEnter={e => e.currentTarget.style.background = "#a93226"}
                onMouseLeave={e => e.currentTarget.style.background = "#c0392b"}
              >
                {content.nav.ctaText}
              </Link>
              <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ color: "#f0f0f0" }}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Menú móvil */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-start px-10"
            style={{ background: "#0a0a0a" }}
          >
            {content.nav.links.map((link, i) => (
              <motion.div key={link.href}
                initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link to={link.href}
                  className="block font-display text-5xl mb-4 tracking-wider"
                  style={{ color: location.pathname === link.href ? "#c0392b" : "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.32 }} className="mt-6">
              <Link to="/reservar"
                className="inline-flex px-7 py-3 text-sm tracking-widest uppercase font-semibold"
                style={{ background: "#c0392b", color: "#f0f0f0", fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {content.nav.ctaText}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// Footer oscuro con borde rojo superior
export const Footer = () => (
  <footer style={{ background: "#080808", borderTop: "2px solid #c0392b" }}>
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

        {/* Logo y datos */}
        <div>
          <PlaceholderLogo size="sm" light className="mb-4" />
          <p className="text-sm leading-relaxed mb-3" style={{ color: "rgba(240,240,240,0.35)", fontFamily: "'Barlow Condensed', sans-serif" }}>
            {content.business.description}
          </p>
          <p className="text-xs font-semibold mb-4" style={{ color: "#c0392b", fontFamily: "'Barlow Condensed', sans-serif" }}>
            🛡️ {content.business.hygiene}
          </p>
          <div className="flex gap-3">
            {[
              { href: content.business.social.instagram, label: "IG" },
              { href: content.business.social.tiktok,    label: "TK" },
              { href: content.business.social.facebook,  label: "FB" },
            ].filter(s => s.href).map(({ href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center text-xs font-bold transition-all duration-200"
                style={{ border: "1px solid rgba(192,57,43,0.25)", color: "rgba(240,240,240,0.35)", fontFamily: "'Bebas Neue', sans-serif" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#c0392b"; e.currentTarget.style.color = "#c0392b" }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(192,57,43,0.25)"; e.currentTarget.style.color = "rgba(240,240,240,0.35)" }}
              >{label}</a>
            ))}
          </div>
        </div>

        {/* Navegación */}
        <div>
          <h4 className="text-[10px] tracking-[0.3em] uppercase mb-5 font-semibold" style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>Navegación</h4>
          <ul className="space-y-2.5">
            {content.nav.links.map(link => (
              <li key={link.href}>
                <Link to={link.href} className="text-sm transition-colors duration-200"
                  style={{ color: "rgba(240,240,240,0.35)", fontFamily: "'Barlow Condensed', sans-serif" }}
                  onMouseEnter={e => e.target.style.color = "#c0392b"}
                  onMouseLeave={e => e.target.style.color = "rgba(240,240,240,0.35)"}
                >{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Artistas */}
        <div>
          <h4 className="text-[10px] tracking-[0.3em] uppercase mb-5 font-semibold" style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>Artistas</h4>
          <ul className="space-y-2">
            {content.artists.map(a => (
              <li key={a.id} className="text-sm" style={{ color: "rgba(240,240,240,0.35)" }}>
                <span style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>→ </span>
                {a.name} <span style={{ color: "rgba(240,240,240,0.2)", fontSize: "11px" }}>· {a.specialty}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="text-[10px] tracking-[0.3em] uppercase mb-5 font-semibold" style={{ color: "#c0392b", fontFamily: "'Bebas Neue', sans-serif" }}>Contacto</h4>
          <ul className="space-y-3">
            {[
              { Icon: MapPin, val: `${content.business.address}, ${content.business.city}` },
              { Icon: Phone,  val: content.business.phone },
              { Icon: Mail,   val: content.business.email },
              { Icon: Clock,  val: content.business.hours.weekdays },
            ].map(({ Icon, val }, i) => (
              <li key={i} className="flex items-start gap-2">
                <Icon size={12} className="mt-0.5 shrink-0" style={{ color: "#c0392b" }} />
                <span className="text-xs" style={{ color: "rgba(240,240,240,0.35)" }}>{val}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="h-px mb-5" style={{ background: "rgba(240,240,240,0.05)" }} />
      <div className="flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-xs" style={{ color: "rgba(240,240,240,0.15)" }}>{content.footer.copyright}</p>
        <a href={content.footer.creditUrl} target="_blank" rel="noopener noreferrer"
          className="text-xs transition-colors duration-200" style={{ color: "rgba(240,240,240,0.15)" }}
          onMouseEnter={e => e.target.style.color = "#c0392b"}
          onMouseLeave={e => e.target.style.color = "rgba(240,240,240,0.15)"}
        >{content.footer.credit}</a>
      </div>
    </div>
  </footer>
)

// Botón flotante de WhatsApp
export const WhatsAppButton = () => {
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(content.booking.whatsappMessage)}`
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.div className="absolute inset-0 rounded-full" style={{ background: "rgba(37,211,102,0.25)" }}
        animate={{ scale: [1, 1.6, 1.6], opacity: [0.5, 0, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.a href={waUrl} target="_blank" rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg"
        style={{ background: "#25D366" }}
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
        aria-label="Reservar por WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </motion.a>
    </div>
  )
}
