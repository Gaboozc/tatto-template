# Template Estudio de Tatuajes & Piercings — AlphaDev Studios

Sitio web para estudios de tatuajes y piercings.
Estética **Dark Ink Studio**: negro absoluto, rojo sangre, Bebas Neue agresiva, imágenes BW→color en hover.

## 🚀 Inicio rápido
```bash
npm install && npm run dev
```

## 📄 Páginas (Tier 2 — 4 páginas)
| Ruta | Contenido |
|---|---|
| `/` | Hero full-screen + Portfolio preview 3 imágenes + Artistas + CTA rojo |
| `/portafolio` | Grid completo con filtros por estilo (Realismo, Blackwork, Fine Line, etc.) |
| `/servicios` | 4 servicios con precios, entregables y duración — layout editorial |
| `/reservar` | Proceso de 4 pasos + cuidados post-tattoo + datos del estudio |

## 🎨 Paleta
| Token | Color | Uso |
|---|---|---|
| `blood` | `#c0392b` | Rojo sangre — acento principal |
| `void` | `#0a0a0a` | Negro absoluto — fondo |
| `ash` | `#1a1a1a` | Negro ceniza — cards y secciones |
| `smoke` | `#f0f0f0` | Blanco humo — texto principal |

## ✨ Características únicas
- Textura de ruido en `body::before` — sensación de tinta impresa
- Imágenes BW con transición a color en hover (`.img-bw`)
- Filtros de portafolio por estilo con AnimatePresence
- Badge de disponibilidad por artista (Disponible / Agenda Llena)
- Sección de cuidados post-tattoo en página de reservas
- CTA rojo con fondo de ruido — máximo impacto
- Números decorativos oversized en cada banner de página

## 🛡️ Higiene
El badge de higiene aparece en el hero y el footer. Actualiza `business.hygiene` en `content.js`.

## ✏️ Personalización → CUSTOMIZE.md
## 📞 Soporte → AlphaDev Studios · alphadevstudios.com
*Template #25 — Sistema de templates por nicho v1.0*
