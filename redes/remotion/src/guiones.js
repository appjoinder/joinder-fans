// Los 7 guiones. Cada uno: gancho (0-2 s), 3 pasos, cierre con pregunta.
// Colores de personaje = los mismos que usa Joinder en su perfil.
export const GUIONES = [
  {
    id: "01-crush-mensajes", publica: "2026-12-15", cta: "¿Quién es tu match?", ctaSub: "El quiz te espera en Joinder",
    gancho: "Dime cómo contestas un mensaje y te digo quién eres",
    gEmoji: "📱",
    pasos: [
      { emoji: "💬", titulo: "Contestas «Va.» y ya", sub: "Eres Pepe: pocas palabras, todas en serio.", foto: "pepe", color: "#C0272D" },
      { emoji: "🎙️", titulo: "Mandas audios de 5 minutos", sub: "Eres Pako: coquetea en tres idiomas.", foto: "pako", color: "#F2A93B" },
      { emoji: "🙄", titulo: "Dices «aquí no hay drama»", sub: "Eres Rodrigo. (Sí hay drama.)", foto: "rodrigo", color: "#7A1F3D" },
    ],
    cierre: "¿Cuál eres tú?",
    cierreSub: "Escríbelo en comentarios. Si eres los tres, te entiendo.",
  },
  {
    id: "02-mejor-amigo", publica: "2026-12-14", cta: "Nando llega a Joinder el 10 de enero", ctaSub: "Únete. Conecta. Haz match.", pill: "💘 ¿Le das match?",
    gancho: "Si te pasan estas 3 cosas con tu mejor amigo, ya valiste",
    gEmoji: "🫣",
    pasos: [
      { emoji: "✍️", titulo: "Reescribes un mensaje 4 veces", sub: "Y al final mandas «jaja».", foto: "nando", color: "#2456C8" },
      { emoji: "☕", titulo: "Te sabes su café de memoria", sub: "Sin azúcar, sin preguntar.", foto: "joaquin", color: "#1E4D3B" },
      { emoji: "😶", titulo: "Te dan celos sus planes", sub: "Y ni siquiera son novios.", foto: "nando", color: "#2456C8" },
    ],
    cierre: "A Nando le pasaron las tres. ¿Y a ti?",
    cierreSub: "Pon en comentarios cuántas: 1, 2 o 3.",
  },
  {
    id: "03-cafe", publica: "2026-12-16", cta: "Café gratis, con tu nombre bien escrito", ctaSub: "Te lo prepara Jano en Joinder",
    gancho: "Tu café dice más de ti que tu horóscopo",
    gEmoji: "☕",
    pasos: [
      { emoji: "🖤", titulo: "Café negro, sin azúcar", sub: "Te gusta el drama. Eres Rodrigo.", foto: "rodrigo", color: "#7A1F3D" },
      { emoji: "🍓", titulo: "Refresher de fresa", sub: "Romántico de clóset. Eres Nando.", foto: "nando", color: "#2456C8" },
      { emoji: "😴", titulo: "Lo que sea, pero no me hables", sub: "Vas a tu ritmo. Eres Adrián.", foto: "adrian", color: "#8FA98F" },
    ],
    cierre: "¿Tú qué pides?",
    cierreSub: "Comenta tu orden. Jano te la escribe con tu nombre bien escrito.",
  },
  {
    id: "04-kevin-existe", publica: "2026-12-17", cta: "Kevin llega a Joinder el 17 de enero", ctaSub: "¿Llegará?",
    gancho: "Nadie ha visto al novio de Ana. Nadie.",
    gEmoji: "🕵️",
    pasos: [
      { emoji: "🍁", titulo: "Dice que vive en Canadá", sub: "Muy conveniente.", foto: "kevin", color: "#1FB5A8" },
      { emoji: "🎵", titulo: "Ama a los Backstreet Boys", sub: "Eso sí suena a alguien real.", foto: "kevin", color: "#1FB5A8" },
      { emoji: "📵", titulo: "Nunca prende la cámara", sub: "Nunca. Ni una vez.", foto: "kevin", color: "#1FB5A8" },
    ],
    cierre: "¿Kevin existe?",
    cierreSub: "Vota en comentarios: 🍁 sí existe · 👻 se lo inventó",
  },
  {
    id: "05-cierra-el-ciclo", publica: "2026-12-20", cta: "«Cierra el Ciclo» · 23 de diciembre", ctaSub: "Y el soundtrack de Azul, en Joinder",
    gancho: "Hay gente que no se va. La tienes que soltar tú.",
    gEmoji: "🔁",
    pasos: [
      { emoji: "👀", titulo: "Revisas si vio tu historia", sub: "Y sí la vio. Y no dijo nada.", foto: "nando", color: "#2456C8" },
      { emoji: "🔙", titulo: "Relees chats viejos", sub: "Buscando algo que no está.", foto: "pepe", color: "#C0272D" },
      { emoji: "🚪", titulo: "Ya no duele igual", sub: "Ahí es cuando se cierra el ciclo.", foto: "adrian", color: "#8FA98F" },
    ],
    cierre: "«Cierra el Ciclo» sale el 23 de diciembre",
    cierreSub: "¿A quién se la dedicas? Con nombre o sin nombre, abajo.",
  },
  {
    id: "06-tu-color", publica: "2026-12-18", cta: "¿Quién es tu match?", ctaSub: "El quiz te espera en Joinder",
    gancho: "Elige un color sin pensarlo. Ya.",
    gEmoji: "🌈",
    pasos: [
      { emoji: "💙", titulo: "Azul", sub: "Amas en silencio y escribes de más. Como Nando.", foto: "nando", color: "#2456C8" },
      { emoji: "🩷", titulo: "Rosa", sub: "Tú armas la fiesta. Y el outfit. Como Beto.", foto: "beto", color: "#FF2E93" },
      { emoji: "❤️", titulo: "Rojo", sub: "Pocas palabras, todas en serio. Como Pepe.", foto: "pepe", color: "#C0272D" },
    ],
    cierre: "¿Qué color elegiste?",
    cierreSub: "Comenta tu color y te digo quién es tu match.",
  },
  {
    id: "07-chisme-la-j", publica: "2026-12-19", cta: "La J ya se metió a Joinder", ctaSub: "Y tiene MUCHO que contar.",
    gancho: "Tengo tres chismes y solo puedo contar uno. Mentira: los tres.",
    gEmoji: "📰", gFoto: "laj",
    pasos: [
      { emoji: "🪩", titulo: "Beto ya tiene outfit de Año Nuevo", sub: "Y discreto no es.", foto: "beto", color: "#FF2E93" },
      { emoji: "⏺️", titulo: "Pepe contestó «Va.»", sub: "Alguien lleva 3 días analizando ese punto.", foto: "pepe", color: "#C0272D" },
      { emoji: "☕", titulo: "Jano escribió bien un nombre difícil", sub: "Hubo lágrimas.", foto: "jano", color: "#1F3A5F" },
    ],
    cierre: "¿Qué chisme investigo después?",
    cierreSub: "Déjalo abajo. Esta J continuará. XOXO",
  },
];
