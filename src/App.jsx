// App.jsx — router del estudio de tatuajes
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import { Navbar, Footer, WhatsAppButton } from "./components/layout/Layout"
import Home from "./pages/Home"
import { PortafolioPage, ServiciosPage, ReservarPage } from "./pages/Pages"

const App = () => {
  const location = useLocation()
  return (
    <div className="min-h-screen" style={{ background: "#0a0a0a" }}>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"            element={<Home />} />
          <Route path="/portafolio"  element={<PortafolioPage />} />
          <Route path="/servicios"   element={<ServiciosPage />} />
          <Route path="/reservar"    element={<ReservarPage />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
export default App
