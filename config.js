// ÚNICO archivo que se toca por cliente. index.html no se toca nunca.
// Sección sin datos = sección que desaparece sola. Deja [] o borra la clave.
// ponytail: .js y no .json para que index.html abra con doble clic (file:// bloquea fetch)
// Textos y fotos de dogcaremadrid.es y del PDF del Caninas Social Club 2026/2027 (1 dic 2026).
const CONFIG = {
  url: "https://barrypets.github.io/dogcare",
  demo: true,
  nombre: "Dog Care Madrid",
  claim: "Donde los perros vuelven a ser perros",
  subclaim: "Guardería canina y educación en Navalagamella. Acompañamos y cuidamos a tu perro en un entorno natural de 20.000 m² en pleno monte.",
  color: "#5E7F2E",
  logo: "assets/logo.png",
  logoAlto: 52,
  titulos: "",
  fondo: "#f4f6ee",

  telefono: "+34 640 77 33 65",
  whatsapp: "34640773365",           // el del PDF del Club («escribiendo vía WhatsApp al 640 77 33 65»)
  whatsappMensaje: "Hola, he visto vuestra web y quería información",
  email: "dogcaremadrid@gmail.com",
  direccion: "Navalagamella, Madrid",
  mapa: "https://maps.google.com/?q=Dog+Care+Madrid+Navalagamella",
  instagram: "https://www.instagram.com/dogcaremad",

  // Reserva de DEMO (assets/reserva-demo.js): imita barrypets, no guarda nada. Mismos servicios y precios
  // que la cuenta demo (uid A1iGT5eDsQMvw2hSXFNsvw4rfbh2). Horario y precios de guardería y educación: de EJEMPLO.
  // Al darse de alta: negocio = su uid real y BORRA maqueta, confirma, horas y servicios.
  barrypets: {
    negocio: "demo",
    formato: "servicios",
    local: "",
    tarjeta: false,
    maqueta: true,
    confirma: true,                  // nadie entra sin valoración: cada reserva es una solicitud que confirmáis vosotros
    horas: { semana: [8 * 60, 19 * 60], finde: [10 * 60, 14 * 60] },
    servicios: [
      { cat: "Guardería", nombre: "Valoración y adaptación", precio: 30, min: 120, foto: "assets/7.jpg",
        texto: "Antes de entrar en la guardería conocemos a tu perro. Si entra, la adaptación se hace de forma progresiva." },
      { cat: "Guardería", nombre: "Guardería de día en la naturaleza", precio: 25, min: 600, foto: "assets/1.jpg",
        texto: "Grupos reducidos y equilibrados, socialización supervisada y periodos de descanso de calidad. Bono de 10 días disponible." },
      { cat: "Educación", nombre: "Educación canina: asesoría", precio: 60, min: 90, foto: "assets/edu.jpg",
        texto: "Educación sin métodos aversivos. Asesorías y programas personalizados para comprender la raíz de los comportamientos." },
      { cat: "Caninas Social Club", nombre: "Evaluación para el Club", precio: 40, min: 60, foto: "assets/2.jpg",
        texto: "Todos los perros que quieran incorporarse deben ser evaluados. Después, 120 € al mes, mínimo 3 meses." }
    ],
    titulo: "Reserva en un minuto",
    texto: "Elige el servicio y el día. Te confirmamos la reserva nosotros."
  },

  hero: "assets/hero.jpg",

  cifras: [
    ["20.000 m²", "de libertad en plena naturaleza"],
    ["Grupos", "reducidos y equilibrados"],
    ["0", "métodos aversivos"],
    ["Navalagamella", "Madrid"]
  ],

  serviciosTexto: "Mucho más que un lugar donde dejar a tu perro.",
  servicios: [
    { icono: "leaf",           titulo: "Guardería de día",      texto: "Un espacio de libertad gestionada en la naturaleza: espacios abiertos, gestión emocional y socialización supervisada." },
    { icono: "graduation-cap", titulo: "Educación canina realista", texto: "Asesorías y programas personalizados para comprender la raíz de los comportamientos, sin métodos aversivos." },
    { icono: "users",          titulo: "Caninas Social Club",   texto: "Grupos de desarrollo: acompañamiento a familias con perro en un espacio guiado para mejorar la comunicación." },
    { icono: "calendar",       titulo: "Eventos caninos",       texto: "Talleres técnicos, jornadas de convivencia, eventos solidarios y quedadas de grupos de perros." }
  ],

  puntos: [
    "Valoración previa: conocemos a tu perro antes de empezar",
    "Adaptación progresiva a la guardería",
    "Supervisamos los niveles de estrés y garantizamos el descanso",
    "Los perros son familia, no clientes"
  ],

  galeria: ["assets/1.jpg", "assets/2.jpg", "assets/3.jpg", "assets/4.jpg", "assets/5.jpg", "assets/6.jpg"],

  faq: [
    { p: "¿Cómo empieza mi perro en la guardería?", r: "Realizamos una valoración para conocer mejor a tu perro. Si entra en guardería, el proceso de adaptación se realiza de forma progresiva." },
    { p: "¿Qué es el Caninas Social Club?",         r: "Un club de etología y bienestar canino: 6 sesiones presenciales de 2 horas por trimestre, generalmente fines de semana alternos por la mañana, y 4 tutorías online." },
    { p: "¿Cuánto cuesta el Club?",                 r: "Evaluación 40 €, después 120 € al mes con un periodo mínimo de 3 meses. Las plazas son muy limitadas." },
    { p: "¿Qué métodos de educación usáis?",        r: "Educación sin métodos aversivos, priorizando la comunicación fluida y un vínculo basado en la confianza." }
  ],

  horario: [["Horarios y plazas", "Pregúntanos por WhatsApp"]],   // no publican horario

  formulario: {
    intro: "Hola, quería información:",
    boton: "Enviar por WhatsApp",
    campos: [
      { id: "nombre", etiqueta: "Tu nombre", tipo: "texto", pista: "Tu nombre", requerido: true },
      { id: "perro",  etiqueta: "Tu perro (nombre, raza y edad)", tipo: "texto", pista: "Kira, mestiza, 2 años", requerido: true },
      { id: "asunto", etiqueta: "Qué necesitas", tipo: "lista", requerido: true,
        opciones: ["Guardería de día", "Educación canina", "Caninas Social Club", "Eventos"] },
      { id: "cuando", etiqueta: "Cuéntanos un poco", tipo: "area", max: 300, pista: "Cómo es tu perro y qué buscáis" }
    ]
  },

  cta: "Cuéntanos qué necesitas",
  ctaTexto: "Escríbenos por WhatsApp y empezamos con una valoración de tu perro.",

  legal: { razonSocial: "", nif: "", domicilio: "", registro: "" }
};
