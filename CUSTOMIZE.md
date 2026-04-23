# 🖤 Guía de Personalización — Template Estudio de Tatuajes

---

## ✅ Requisitos
```bash
npm install && npm run dev
```

## 📝 Paso 1 — Datos del estudio
`src/data/content.js` → `business`:
```js
name:    "Dark Matter Tattoo Studio",
founded: "2015",
phone:   "+52 55 1234 5678",
whatsapp:"5215512345678",
hygiene: "Agujas estériles · Autoclave certificado · Tintas veganas",
```

## 🎨 Paso 2 — Portafolio
`content.js` → `portfolio`. Cada trabajo:
- `style` — Estilo del tatuaje (debe coincidir exactamente con un valor en `styles[]`)
- `image` — URL de foto real (Cloudinary recomendado)
- `featured: true` — Aparece en la Home (máximo 3)

## 🧑‍🎨 Paso 3 — Artistas
`content.js` → `artists`:
- `available: true/false` — Controla el badge de disponibilidad
- `styles[]` — Lista de estilos del artista para los badges
- `instagram` — Muestra el handle en la card

## 💉 Paso 4 — Servicios y precios
`content.js` → `services`. Actualiza `priceFrom`, `priceNote` y `duration` por servicio.

## 🎨 Paso 5 — Colores
`src/styles/theme.js`:
```js
primary: "#c0392b",  // Rojo sangre → tu color de acento
void:    "#0a0a0a",  // Negro → fondo base
```
También actualiza `:root` en `src/index.css`.

## 🖼️ Paso 6 — Logo
`src/components/ui/PlaceholderLogo.jsx` → reemplaza el SVG por:
```jsx
<img src="/logo.svg" alt="Logo" style={{ height: s.i }} />
```

## ❌ Desactivar textura de ruido
En `src/index.css` elimina o comenta el bloque `body::before`.

## ❌ Desactivar BW en imágenes
En `src/index.css` cambia `.img-bw { filter: grayscale(0%); }`.

## 🚀 Deploy
```bash
npm run build  →  vercel.com
```

**AlphaDev Studios** · [alphadevstudios.com](https://alphadevstudios.com)
