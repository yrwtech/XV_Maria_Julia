// ==========================================================
// CONFIGURACIÓN PRINCIPAL DE LA INVITACIÓN XV — MARÍA JULIA
// ==========================================================
window.INVITACION = {
  festejada: "María Julia Flores Sandria",
  nombreCorto: "María Julia",
  inicial: "M",

  fechaISO: "2027-01-15T19:00:00-06:00",
  fechaTexto: "15 de enero de 2027",

  familia: {
    padres: ["Sandra Luz Sandria Blanco", "José Luis Melchor Cruz"],
    padrinos: ["Lucía Trinidad Acevedo Espinoza", "Alexis Adolfo Acevedo Espinoza", "Alondra Sandria Blanco"]
  },

  intro: {
    foto: "./assets/fotos/sobre.jpg",
    mensaje: "Tiene algo muy especial que compartir contigo.",
    instruccion: "Toca el sello para descubrir tu invitación",
    hotspot: {
      x: 0.413,
      y: 0.641,
      diametro: 108
    }
  },

  portada: {
    mensaje: "Quiero compartir contigo uno de los días más importantes de mi vida.",
    foto: "./assets/fotos/portada.jpg"
  },

  frase: "Hay momentos que pasan una sola vez, pero viven para siempre en quienes los compartieron.",

  historia: {
    titulo: "Una nueva etapa comienza.",
    texto: "Después de tantos sueños, risas y momentos compartidos, llega una noche que quiero vivir rodeada de las personas que forman parte de mi historia.",
    foto: "./assets/fotos/historia.jpg"
  },

  ubicaciones: [
    {
      tipo: "Misa",
      hora: "19:00 h",
      nombre: "Iglesia de Cristo",
      direccion: "",
      mapa: "",
      foto: "./assets/fotos/ceremonia.jpg"
    },
    {
      tipo: "Recepción",
      hora: "Después de la misa",
      nombre: "Salón MH",
      direccion: "",
      mapa: "",
      foto: "./assets/fotos/recepcion.jpg"
    }
  ],

  itinerario: [
    { fecha: "2027-01-15", hora: "19:00", titulo: "Misa", descripcion: "Iglesia de Cristo", icono: "iglesia" },
    { fecha: "2027-01-15", hora: "Después", titulo: "Recepción", descripcion: "Salón MH", icono: "estrella" }
  ],

  galeria: {
    activa: true,
    capitulos: [
      {
        foto: "./assets/fotos/galeria-01.jpg",
        titulo: "La gran presentación",
        texto: "El vestido, la elegancia y ese instante en que todo comienza."
      },
      {
        foto: "./assets/fotos/galeria-02.jpg",
        titulo: "Mi propia forma de brillar",
        texto: "Un toque contemporáneo, actitud y personalidad para romper la pose clásica."
      },
      {
        foto: "./assets/fotos/galeria-03.jpg",
        titulo: "Movimiento",
        texto: "El vestido cobra vida cuando la fotografía deja de ser una pose."
      },
      {
        foto: "./assets/fotos/detalle-zapatos.jpg",
        titulo: "Los pequeños detalles",
        texto: "Zapatos, textura y accesorios: la historia también vive en lo que casi pasa desapercibido."
      },
      {
        foto: "./assets/fotos/detalle-corona.jpg",
        titulo: "La corona",
        texto: "Un instante íntimo antes de salir y convertirse en protagonista."
      },
      {
        foto: "./assets/fotos/detalle-ramo.jpg",
        titulo: "Entre mis manos",
        texto: "El ramo, la joyería y los detalles completan la memoria del gran día."
      }
    ]
  },

  dressCode: {
    activo: false,
    texto: "Formal elegante. Evita tonos demasiado cercanos al rosa empolvado del vestido de la quinceañera.",
    foto: ""
  },

  regalos: {
    activo: false,
    texto: "Tu presencia es mi mejor regalo. Si deseas tener un detalle conmigo, puedes consultar mi mesa de regalos.",
    enlace: "",
    foto: ""
  },

  finale: {
    foto: "./assets/fotos/finale.jpg",
    frase: "Gracias por formar parte de esta historia.",
    marca: "Creado con YRW Events"
  },

  musica: {
    activa: true,
    archivo: "./assets/audio/musica.mp3"
  },

  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbzdIt8Nv1Uk66RlXbT28s9N7BF2Rsvg-K_FhXjVVcWEYkfgEDH6V6-l5eb6RQVOE8xj/exec",

  rsvp: {
    confirmacion: "Confirmo",
    rechazo: "No asistiré",
    pedirDatosEnRechazo: true
  },
  // Flujo limpio: el RSVP se envía solo por correo.
  whatsappRSVP: {
    activo: false,
    encabezado: "RESPUESTA A LA INVITACIÓN"
  },

  pie: {
    marca: "Invitación digital creada por YRW Tech",
    servicio: "Diseñamos invitaciones digitales personalizadas",
    contacto: "yrw.events@gmail.com"
  }
};
