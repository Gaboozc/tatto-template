// ============================================================
// content.js — Contenido editable del Estudio de Tatuajes
// ============================================================

export const content = {

  business: {
    name:        "{{Nombre del Estudio}}",
    nameShort:   "{{STUDIO}}",
    tagline:     "{{Arte permanente. Sin compromisos.}}",
    description: "{{Estudio de tatuajes y piercings con más de X años de trayectoria. Especialistas en arte personalizado con los más altos estándares de higiene y seguridad.}}",
    founded:     "{{2015}}",
    phone:       "{{+52 55 0000 0000}}",
    whatsapp:    "{{5215500000000}}",
    email:       "{{info@tuestudio.com}}",
    address:     "{{Calle y número, Colonia}}",
    city:        "{{Ciudad, Estado}}",
    hours: {
      weekdays: "Martes a Sábado: 11:00 – 21:00",
      sunday:   "Domingo: 12:00 – 18:00",
      monday:   "Lunes: Cerrado",
    },
    social: {
      instagram: "{{https://instagram.com/tuestudio}}",
      tiktok:    "{{https://tiktok.com/@tuestudio}}",
      facebook:  "{{https://facebook.com/tuestudio}}",
    },
    // Información de higiene — importante para este nicho
    hygiene: "{{Agujas estériles de un solo uso · Autoclave certificado · Tintas veganas}}",
  },

  // Hero
  hero: {
    eyebrow:    "{{Est. {{año}} · {{Ciudad}}}}",
    headline:   "{{Tu piel\nes el\nlienzo}}",
    subheadline:"{{Transformamos ideas en arte permanente. Cada tatuaje es una conversación entre tu historia y nuestra técnica.}}",
    cta: { primary: "Ver Portafolio", secondary: "Reservar Cita" },
    image: "https://images.unsplash.com/photo-1598971457999-ca1ef48a9a41?w=1600&q=85",
    stats: [
      { value: "{{+1,500}}", label: "Tatuajes realizados" },
      { value: "{{8+}}",     label: "Años de experiencia" },
      { value: "{{5}}",      label: "Artistas en el estudio" },
    ],
  },

  // Portafolio de trabajos
  portfolio: [
    {
      id: 1,
      title: "{{Retrato Realista}}",
      artist: "{{Nombre Artista}}",
      style: "Realismo",
      image: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=800&q=80",
      featured: true,
    },
    {
      id: 2,
      title: "{{Floral Blackwork}}",
      artist: "{{Nombre Artista}}",
      style: "Blackwork",
      image: "https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?w=800&q=80",
      featured: true,
    },
    {
      id: 3,
      title: "{{Geométrico Fino}}",
      artist: "{{Nombre Artista}}",
      style: "Fine Line",
      image: "https://images.unsplash.com/photo-1542856391-3dbd8e4c3f27?w=800&q=80",
      featured: true,
    },
    {
      id: 4,
      title: "{{Old School Clásico}}",
      artist: "{{Nombre Artista}}",
      style: "Old School",
      image: "https://images.unsplash.com/photo-1583247958740-72a4e0e9cc1e?w=800&q=80",
      featured: false,
    },
    {
      id: 5,
      title: "{{Acuarela Abstracta}}",
      artist: "{{Nombre Artista}}",
      style: "Watercolor",
      image: "https://images.unsplash.com/photo-1570294646112-27ce4f174e5f?w=800&q=80",
      featured: false,
    },
    {
      id: 6,
      title: "{{Neo Traditional}}",
      artist: "{{Nombre Artista}}",
      style: "Neo Traditional",
      image: "https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=800&q=80",
      featured: false,
    },
    {
      id: 7,
      title: "{{Japonés Irezumi}}",
      artist: "{{Nombre Artista}}",
      style: "Japonés",
      image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800&q=80",
      featured: false,
    },
    {
      id: 8,
      title: "{{Micro Realismo}}",
      artist: "{{Nombre Artista}}",
      style: "Micro Realismo",
      image: "https://images.unsplash.com/photo-1598971457999-ca1ef48a9a41?w=800&q=80",
      featured: false,
    },
  ],

  // Estilos disponibles — para filtros en portafolio
  styles: ["Todos", "Realismo", "Blackwork", "Fine Line", "Old School", "Watercolor", "Neo Traditional", "Japonés", "Micro Realismo"],

  // Artistas del estudio
  artists: [
    {
      id: 1,
      name: "{{Nombre del Artista}}",
      specialty: "Realismo & Retratos",
      bio: "{{Especialista en realismo fotográfico y retratos. Más de X años tatuando, con clientes en México, EUA y Europa.}}",
      photo: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&q=80",
      instagram: "{{@artista}}",
      styles: ["Realismo", "Retratos", "Blackwork"],
      available: true,
    },
    {
      id: 2,
      name: "{{Nombre del Artista}}",
      specialty: "Fine Line & Geométrico",
      bio: "{{Artista especializada en líneas finas y geometría sagrada. Diseños únicos y delicados que envejecen perfecto.}}",
      photo: "https://images.unsplash.com/photo-1598971457999-ca1ef48a9a41?w=400&q=80",
      instagram: "{{@artista2}}",
      styles: ["Fine Line", "Geométrico", "Micro Realismo"],
      available: true,
    },
    {
      id: 3,
      name: "{{Nombre del Artista}}",
      specialty: "Japonés & Neo Traditional",
      bio: "{{10 años de experiencia en estilo japonés tradicional e irezumi. Mangas y espaldas completas son su especialidad.}}",
      photo: "https://images.unsplash.com/photo-1570294646112-27ce4f174e5f?w=400&q=80",
      instagram: "{{@artista3}}",
      styles: ["Japonés", "Neo Traditional", "Old School"],
      available: false,
    },
  ],

  // Servicios
  services: [
    {
      id: 1,
      title: "Tatuaje Personalizado",
      description: "{{Diseño exclusivo creado en colaboración con el artista. Desde pequeños detalles hasta piezas de cuerpo completo. Primera consulta sin costo.}}",
      priceFrom: "${{500}}",
      priceNote: "Precio según tamaño y complejidad",
      duration: "Desde 1 hora",
      includes: ["Consulta de diseño", "Boceto digital previo", "Sesión de tatuaje", "Kit de cuidados post-tattoo"],
    },
    {
      id: 2,
      title: "Flash Tattoo",
      description: "{{Diseños prediseñados listos para tatuar. Precios fijos, disponibilidad inmediata. Perfectos para tu primer tatuaje o para completar una colección.}}",
      priceFrom: "${{300}}",
      priceNote: "Precio fijo por diseño",
      duration: "30 min – 2 horas",
      includes: ["Diseño seleccionado del catálogo", "Sin espera de boceto", "Kit de cuidados"],
    },
    {
      id: 3,
      title: "Piercing",
      description: "{{Piercings corporales y faciales con joyería de implant grade titanium. Procedimiento seguro, rápido y con seguimiento de cicatrización.}}",
      priceFrom: "${{350}}",
      priceNote: "Incluye joyería de titanio",
      duration: "15 – 30 min",
      includes: ["Joyería de titanio implant grade", "Procedimiento estéril", "Guía de cuidados", "Revisión a los 30 días"],
    },
    {
      id: 4,
      title: "Cover Up & Restauración",
      description: "{{¿Tienes un tatuaje que ya no te representa? Lo cubrimos o restauramos. Evaluación previa sin costo para analizar posibilidades.}}",
      priceFrom: "${{800}}",
      priceNote: "Precio según complejidad del cover",
      duration: "Depende del tamaño",
      includes: ["Consulta de evaluación", "Propuesta de diseño", "Sesión de cover", "Seguimiento de cicatrización"],
    },
  ],

  // Proceso de reserva
  booking: {
    headline:        "{{Reserva tu Cita}}",
    subheadline:     "{{Cuéntanos tu idea, el artista que te interesa y el área del cuerpo. Te respondemos en menos de 24 horas.}}",
    whatsappMessage: "Hola, me gustaría reservar una cita para un tatuaje. ¿Tienen disponibilidad?",
    cta:             "Reservar por WhatsApp",
    note:            "{{Se requiere depósito del 30% para confirmar la cita. El depósito se descuenta del precio final.}}",
    steps: [
      { num: "01", title: "Escríbenos",     desc: "{{Mándanos tu idea, referencias visuales y el área del cuerpo que quieres tatuar.}}" },
      { num: "02", title: "Consulta",       desc: "{{Te conectamos con el artista ideal para tu estilo. Primera consulta sin costo y sin compromiso.}}" },
      { num: "03", title: "Boceto",         desc: "{{El artista prepara el diseño. Lo revisamos contigo antes de la sesión hasta que quede perfecto.}}" },
      { num: "04", title: "Sesión",         desc: "{{El día de tu cita, relajado y con la piel hidratada. Nosotros nos encargamos del resto.}}" },
    ],
  },

  // Cuidados — importante para este nicho
  aftercare: {
    title:  "Cuidados Post-Tattoo",
    steps: [
      "{{Mantén el tatuaje cubierto las primeras 2-4 horas}}",
      "{{Lava suavemente con jabón neutro sin fragancia}}",
      "{{Aplica crema sin perfume en capa fina, 2-3 veces al día}}",
      "{{Evita el sol directo y el agua del mar o alberca por 3 semanas}}",
      "{{No rasques ni peles las costras — el diseño se perderá}}",
    ],
  },

  nav: {
    links: [
      { label: "Inicio",      href: "/"            },
      { label: "Portafolio",  href: "/portafolio"  },
      { label: "Servicios",   href: "/servicios"   },
      { label: "Reservar",    href: "/reservar"    },
    ],
    ctaText: "Reservar Cita",
  },

  footer: {
    tagline:   "{{Arte que dura para siempre.}}",
    copyright: `© ${new Date().getFullYear()} {{Nombre del Estudio}}. Todos los derechos reservados.`,
    credit:    "Diseñado por AlphaDev Studios",
    creditUrl: "https://alphadevstudios.com",
  },
}

export default content
