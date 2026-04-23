// Variantes Framer Motion — movimientos precisos y oscuros para el estudio

export const fadeInUp = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.55 } },
}
export const fadeInLeft = {
  hidden:  { opacity: 0, x: -45 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } },
}
export const fadeInRight = {
  hidden:  { opacity: 0, x: 45 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } },
}
export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
}
export const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}
export const staggerSlow = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
}
// Hero — entrada dramática con ligero skew
export const heroTitle = {
  hidden:  { opacity: 0, y: 80, skewY: 2 },
  visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
}
export const heroSubtitle = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut", delay: 0.25 } },
}
export const heroCTA = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.45 } },
}
export const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: "easeOut" } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.22 } },
}
export const viewportOnce = { once: true, margin: "-80px" }
// Hover en portfolio — revela color sobre BW
export const portfolioHover = { scale: 1.03, transition: { duration: 0.35 } }
