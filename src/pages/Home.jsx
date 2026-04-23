// Home page del estudio de tatuajes
import { motion } from "framer-motion"
import { pageTransition } from "../styles/animations"
import { Hero, PortfolioPreview, Artists, BookingCTA } from "../components/sections/Sections"

export const Home = () => (
  <motion.main initial="initial" animate="animate" exit="exit" variants={pageTransition}>
    <Hero />
    <PortfolioPreview />
    <Artists />
    <BookingCTA />
  </motion.main>
)
export default Home
