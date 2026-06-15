/* TarimaH — Propuesta UX 2 · datos de ejemplo (sin backend) */
window.MOCK = {
  user: { name: 'Ana Robles', initials: 'AR', email: 'ana@parteaguas.mx', show: 'Parteaguas' },

  /* Sugerencias de nombre que ofrece Tari si el usuario no sabe */
  nameIdeas: ['Parteaguas', 'La Columna Libre', 'Café y Política', 'Voz Clara', 'El Subrayado'],

  topicIdeas: ['Política', 'Economía', 'Cultura', 'Tecnología', 'Sociedad', 'Un poco de todo'],

  tones: [
    { label: 'Cercano y directo', desc: 'Como hablarle a un amigo inteligente' },
    { label: 'Formal y serio', desc: 'Tono institucional y cuidado' },
    { label: 'Crítico con humor', desc: 'Ironía y filo, sin perder la sonrisa' },
    { label: 'Narrativo', desc: 'Historias, ritmo y metáforas' }
  ],

  colors: [
    { hex: '#0056d3', name: 'Azul' },
    { hex: '#d82d05', name: 'Rojo' },
    { hex: '#c1db83', name: 'Verde' },
    { hex: '#7c3aed', name: 'Morado' },
    { hex: '#059669', name: 'Esmeralda' },
    { hex: '#d97706', name: 'Ámbar' },
    { hex: '#db2777', name: 'Rosa' },
    { hex: '#2a2a28', name: 'Negro' }
  ],

  voices: [
    { id: 'valentina', name: 'Valentina', desc: 'Cálida y cercana' },
    { id: 'emilio', name: 'Emilio', desc: 'Grave y pausado' },
    { id: 'camila', name: 'Camila', desc: 'Enérgica y juvenil' },
    { id: 'dario', name: 'Darío', desc: 'Narrador documental' }
  ],

  /* Ideas "listas para ti" en el inicio */
  suggestions: [
    { tag: 'Política', title: 'La reforma judicial y el silencio de los medios regionales', why: 'Tres semanas de silencio fuera de la capital. Tu audiencia lo está comentando.' },
    { tag: 'Economía', title: 'El dólar como refugio: lo que nadie te explica', why: 'La dolarización informal avanza en sectores medios. Tema fresco y tuyo.' },
    { tag: 'Tecnología', title: 'IA en las redacciones: ¿aliada o amenaza?', why: 'Encaja con tu estilo crítico y con lo que más compartes.' }
  ],

  /* Historias del usuario, en lenguaje humano */
  stories: [
    { slug: 'reforma-judicial', emoji: '⚖️', title: 'La reforma judicial y el silencio de los medios regionales', when: 'Hoy', state: 'borrador', stateLabel: 'En borrador' },
    { slug: 'dolar-refugio', emoji: '💵', title: 'El dólar como refugio: lo que nadie te explica', when: 'Ayer', state: 'lista', stateLabel: 'Lista para revisar' },
    { slug: 'nearshoring', emoji: '🏭', title: 'Nearshoring: la promesa que aún no aterriza', when: 'Hace 3 días', state: 'lista', stateLabel: 'Lista para revisar' },
    { slug: 'elecciones-mapa', emoji: '🗳️', title: 'Elecciones intermedias: el mapa que nadie está leyendo', when: 'Hace 1 semana', state: 'publicada', stateLabel: 'Publicada' },
    { slug: 'ia-redacciones', emoji: '🤖', title: 'IA en las redacciones: ¿aliada o amenaza?', when: 'Hace 2 semanas', state: 'publicada', stateLabel: 'Publicada' }
  ],

  /* Texto de ejemplo para el detalle de la historia */
  article: {
    paragraphs: [
      'Hay silencios que informan más que cualquier portada. Mientras en la capital la reforma judicial ocupa mesas de análisis, columnas y noticieros estelares, en buena parte de los estados el tema apenas existe: tres semanas de discusión legislativa han pasado por las redacciones regionales casi de puntillas.',
      'No es pereza periodística, o no solamente. Es la consecuencia de una década de adelgazamiento: redacciones que perdieron a sus reporteros de tribunales, convenios publicitarios que volvieron incómodo el escrutinio local y audiencias acostumbradas a que lo importante siempre ocurra "allá".',
      'El problema es que esta reforma se aplicará, precisamente, en los juzgados de "acá". La distancia entre donde se discute la norma y donde se vivirán sus efectos nunca fue tan grande.',
      'Quizá la pregunta incómoda no es por qué los medios regionales callan, sino a quién le sirve ese silencio.'
    ]
  },

  /* Preguntas frecuentes para la ayuda conversacional */
  faqs: [
    { q: '¿Necesito saber de tecnología?', a: 'Para nada 🙂 Tú me cuentas tu idea como se la contarías a un amigo, y yo me encargo del resto: texto, podcast, imágenes y video.' },
    { q: '¿Puedo usar mi propia voz?', a: 'Sí. Puedes elegir una de mis voces o, más adelante, clonar la tuya con unos minutos de audio. Tu podcast sonará como tú.' },
    { q: '¿Cómo aprendes mi estilo?', a: 'Con lo que platicamos en el onboarding y con cada historia que creas. Mientras más escribimos juntas, más me parezco a ti.' },
    { q: '¿Mis textos son privados?', a: 'Totalmente. Tu contenido es tuyo: no lo comparto ni lo uso para entrenar a nadie. Puedes borrarlo cuando quieras.' },
    { q: '¿Puedo cambiar mi nombre o color?', a: 'Cuando quieras, desde "Tu perfil". Y no llenas formularios: me lo dices conversando y yo lo actualizo.' }
  ]
};
