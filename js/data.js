/**
 * Base de datos de intenciones del chatbot Bookline.
 * Cada intent: categoría, palabras clave y respuesta.
 * accion: "scroll_contacto"  → scroll al formulario
 * accion: "preguntar_nombre" → muestra botones Sí/No antes de capturar datos
 */

export const intents = [

  // ─── Qué es Bookline ──────────────────────────────────────────────────────
  {
    categoria: "que_es_bookline",
    keywords: [
      "qué es bookline", "que es bookline", "qué es esto", "que es esto",
      "de qué trata", "de que trata", "a qué os dedicáis", "a que os dedicais",
      "qué hacéis", "que haceis", "qué ofrecéis", "que ofreceis",
      "cuéntame sobre bookline", "cuentame sobre bookline",
      "qué es", "que es", "quiénes sois", "quienes sois",
      "sobre bookline", "bookline",
      "cómo va", "como va", "de qué se trata", "de que se trata",
      "cuéntame", "cuentame", "cuéntame más", "cuentame mas",
      "me interesa saber más", "me interesa saber mas"
    ],
    respuesta: `Bookline es una empresa de inteligencia artificial conversacional especializada en hostelería. Desarrollamos asistentes de voz y WhatsApp que gestionan reservas 24/7, integrados con los principales motores del sector: TheFork, CoverManager, OpenTable, Restoo y muchos otros. ¿Quieres que te expliquemos cómo encajaría en tu negocio?`,
    accion: "preguntar_nombre",
  },

  // ─── Quiénes son / equipo ─────────────────────────────────────────────────
  {
    categoria: "equipo",
    keywords: [
      "equipo", "fundadores", "quién está detrás", "quien esta detras",
      "quién lo hace", "quien lo hace", "quién creó bookline", "quien creo bookline",
      "dónde estáis", "donde estais", "sede", "oficina", "dónde tenéis la oficina"
    ],
    respuesta:
      "El equipo de Bookline combina ingenieros de voz y NLP, especialistas en integraciones con software de reservas y profesionales con experiencia directa en hostelería. Esa mezcla nos permite diseñar productos que encajan en tu operativa real. ¿Quieres saber más? Visita la sección <a href='quienes-somos.html'>Quiénes somos</a>.",
  },

  // ─── Precios ───────────────────────────────────────────────────────────────
  {
    categoria: "precio",
    keywords: [
      "precio", "precios", "cuánto cuesta", "cuanto cuesta", "cuánto vale",
      "cuanto vale", "cuánto me cuesta", "cuanto me cuesta", "tarifa", "tarifas",
      "coste", "costo", "presupuesto", "planes", "plan", "cuánto es", "cuanto es",
      "cuánto cobráis", "cuanto cobras"
    ],
    respuesta:
      "Los precios dependen del número de locales, canales (voz y/o WhatsApp) y las integraciones. Podemos adaptarlo a tu negocio para maximizar el retorno. ¿Quieres que te preparemos una propuesta personalizada?",
  },

  // ─── Precio multilocal ───────────────────────────────────────────────────
  {
    categoria: "precio_multilocal",
    keywords: [
      "varios restaurantes", "varios hoteles", "varios locales",
      "varios establecimientos", "varios sitios",
      "2 restaurantes", "3 restaurantes", "4 restaurantes", "5 restaurantes",
      "2 hoteles", "3 hoteles", "4 hoteles", "5 hoteles",
      "dos restaurantes", "tres restaurantes", "cuatro restaurantes",
      "dos hoteles", "tres hoteles", "cuatro hoteles",
      "cadena de restaurantes", "cadena de hoteles", "cadena hostelera",
      "grupo de restaurantes", "grupo de hoteles", "grupo hostelero",
      "grupo gastronómico", "grupo gastronomico",
      "franquicia", "franquicias",
      "múltiples locales", "multiples locales",
      "múltiples establecimientos", "multiples establecimientos",
      "tengo locales", "tenemos locales", "tengo restaurantes", "tenemos restaurantes",
      "tengo hoteles", "tenemos hoteles",
      "expandir", "escalar", "escalabilidad",
      "precio para varios", "coste para varios", "cuánto para varios",
      "descuento por volumen", "precio por volumen", "tarifa grupo",
      "tarifa cadena", "contrato multilocal"
    ],
    respuesta: `Los precios dependen del número de locales, canales (voz y/o WhatsApp) y las integraciones necesarias. Para grupos y cadenas trabajamos con tarifas adaptadas al volumen — cuantos más locales, mayor el retorno. ¿Quieres que te preparemos una propuesta personalizada para tu grupo?`,
    accion: "preguntar_nombre",
  },

  // ─── Integraciones ────────────────────────────────────────────────────────
  {
    categoria: "integraciones",
    keywords: [
      "thefork", "covermanager", "opentable", "restoo", "integración",
      "integraciones", "integrar", "pms", "motor de reservas", "motores de reservas",
      "software", "conectar", "compatibilidad", "compatible", "conecta con",
      "se integra", "con qué sistemas", "qué sistemas", "qué software",
      "sistemas de reservas", "plataformas", "con qué trabaja", "reservas online"
    ],
    respuesta: `Nuestros asistentes de voz y WhatsApp se integran con los principales motores de reservas del sector: TheFork, CoverManager, OpenTable, Restoo y muchos otros. ¿Quieres que te expliquemos cómo encajaría en tu negocio?`,
    accion: "preguntar_nombre",
  },

  // ─── Demo ─────────────────────────────────────────────────────────────────
  {
    categoria: "demo",
    keywords: [
      "demo", "probar", "prueba", "solicitar demo", "pedir demo",
      "quiero una demo", "ver demo", "quiero ver cómo funciona",
      "quiero verlo en acción", "quiero una prueba"
    ],
    respuesta:
      "¡Perfecto! Te llevo ahora mismo al formulario para que puedas dejar tus datos y te contactemos para mostrarte cómo funciona en tu negocio.",
    accion: "scroll_contacto",
  },

  // ─── Contacto / más información ───────────────────────────────────────────
  {
    categoria: "contacto",
    keywords: [
      "contacto", "contactar", "hablar con vosotros", "información",
      "más información", "quiero información", "enviadme información",
      "mandadme información"
    ],
    respuesta:
      "Claro, te llevo al formulario de contacto para que puedas dejarnos tus datos y nos ponemos en contacto contigo cuanto antes.",
    accion: "scroll_contacto",
  },

  // ─── Soporte técnico ──────────────────────────────────────────────────────
  {
    categoria: "incidencia_urgente",
    keywords: [
      "se ha caído", "se cayo", "ha dejado de funcionar", "dejo de funcionar",
      "bot caído", "bot caido", "asistente caído", "asistente caido",
      "el bot no responde", "el asistente no responde",
      "no está funcionando", "no esta funcionando",
      "llamadas a mi teléfono", "llamadas a mi telefono",
      "me están entrando las llamadas", "me estan entrando las llamadas",
      "las llamadas no llegan al bot", "el bot no coge las llamadas",
      "no coge el teléfono", "no coge el telefono",
      "el teléfono suena en mi restaurante", "el telefono suena en mi restaurante",
      "problema urgente", "es urgente", "urgente",
      "incidencia", "fallo crítico", "fallo critico",
      "error crítico", "error critico",
      "no atiende llamadas", "no gestiona reservas",
      "whatsapp no responde", "el whatsapp no funciona",
      "bot de whatsapp caído", "bot de whatsapp caido",
      "no manda confirmaciones", "no envía confirmaciones",
      "no envia confirmaciones", "recordatorios no llegan"
    ],
    respuesta: `⚠️ Entendemos que esto es urgente — cada llamada perdida es una reserva que no entra.<br><br>
Contacta ahora con nuestro equipo de soporte técnico:<br><br>
<a href="https://wa.me/34993803348" target="_blank" rel="noopener noreferrer">💬 WhatsApp — respuesta inmediata</a><br>
<a href="tel:+34993803348">📞 Llamar al +34 993 803 348</a><br>
<a href="mailto:digame@bookline.ai">📧 digame@bookline.ai</a><br><br>
Indícanos el nombre de tu negocio y que es una incidencia urgente para atenderte con prioridad.`,
    accion: null,
  },

  // ─── Soporte técnico no urgente ───────────────────────────────────────────
  {
    categoria: "soporte_tecnico",
    keywords: [
      "soporte", "ayuda técnica", "ayuda tecnica",
      "necesito soporte", "necesito ayuda",
      "tengo un problema", "hay un problema", "hay un error",
      "algo va mal", "va mal", "fallo", "error",
      "no va bien", "no funciona bien", "funciona mal",
      "problema con mi bot", "problema con el bot",
      "el bot dice algo incorrecto", "responde mal",
      "el bot se equivoca", "información desactualizada",
      "respuesta incorrecta", "datos incorrectos",
      "asistencia técnica", "asistencia tecnica"
    ],
    respuesta: `Lamentamos que estés teniendo problemas. Nuestro equipo de soporte está aquí para ayudarte:<br><br>
<a href="https://wa.me/34993803348" target="_blank" rel="noopener noreferrer">💬 Escribir por WhatsApp</a><br>
<a href="tel:+34993803348">📞 Llamar al +34 993 803 348</a><br>
<a href="mailto:digame@bookline.ai">📧 digame@bookline.ai</a><br><br>
Cuéntanos qué está pasando y lo resolvemos lo antes posible.`,
    accion: null,
  },

  // ─── Autogestión portal cliente ───────────────────────────────────────────
  {
    categoria: "autogestión",
    keywords: [
      "cambiar horarios", "actualizar horarios", "modificar horarios",
      "cambiar mensaje", "cambiar el saludo", "modificar el saludo",
      "cambiar mensaje de bienvenida", "actualizar mensaje",
      "añadir pregunta frecuente", "añadir faq", "modificar faq",
      "modificar respuestas del bot", "actualizar respuestas",
      "cambiar el número", "cambiar teléfono", "actualizar teléfono",
      "cambiar idioma", "cambiar idioma del bot",
      "configurar", "configuración", "reconfigurar",
      "cómo configuro", "como configuro",
      "cómo cambio", "como cambio",
      "cómo modifico", "como modifico",
      "cómo actualizo", "como actualizo",
      "modificar mi bot", "editar mi bot", "editar mi asistente",
      "personalizar mi bot", "personalizar mi asistente",
      "ajustes del bot", "ajustes de mi asistente",
      "panel de configuración", "panel de control"
    ],
    respuesta: `Puedes gestionar todo esto directamente desde tu portal cliente, sin necesidad de contactar con nadie:<br><br>
<strong>Desde el portal puedes:</strong><br>
✅ Cambiar horarios y disponibilidad<br>
✅ Modificar mensajes y respuestas del bot<br>
✅ Actualizar preguntas frecuentes<br>
✅ Revisar el historial de conversaciones<br>
✅ Gestionar tu facturación<br><br>
¿Quieres acceder ahora?`,
    accion: "portal_facturacion",
  },

  // ─── Hablar con agente ────────────────────────────────────────────────────
  {
    categoria: "agente_humano",
    keywords: [
      "quiero hablar con alguien", "hablar con una persona", "hablar con un agente",
      "agente", "persona real", "humano", "hablar con soporte",
      "quiero hablar con soporte", "puedo hablar con soporte",
      "quiero hablar con vosotros", "llamarme", "que me llamen",
      "que me contacten", "hablar por teléfono", "contactar con una persona",
      "contactar con alguien"
    ],
    respuesta: `Por supuesto, puedes hablar directamente con nuestro equipo:<br><br>
<a href="https://wa.me/34993803348" target="_blank" rel="noopener noreferrer">💬 Escribir por WhatsApp</a><br>
<a href="tel:+34993803348">📞 Llamar al +34 993 803 348</a><br><br>
Estaremos encantados de atenderte.`,
  },

  // ─── Portal cliente ───────────────────────────────────────────────────────
  {
    categoria: "portal_cliente",
    keywords: [
      "portal cliente", "mi cuenta", "acceder a mi cuenta", "login",
      "iniciar sesión", "entrar a mi cuenta", "panel de control",
      "dashboard", "área cliente", "área de cliente", "acceso cliente",
      "plataforma", "abrir app", "mi aplicación", "la aplicación de bookline", "no puedo acceder",
      "problema para entrar", "no puedo entrar"
    ],
    respuesta: `Puedes acceder a tu portal cliente aquí:<br><br>
<a href="https://app.bookline.ai/signin" target="_blank" rel="noopener noreferrer">🔐 Abrir portal cliente</a><br><br>
Si tienes problemas para entrar, contacta con nuestro equipo:<br>
<a href="https://wa.me/34993803348" target="_blank" rel="noopener noreferrer">💬 Escribir por WhatsApp</a><br>
<a href="tel:+34993803348">📞 Llamar al +34 993 803 348</a>`,
  },

  // ─── Idiomas ──────────────────────────────────────────────────────────────
  {
    categoria: "idiomas",
    keywords: [
      "idiomas", "multilingüe", "multilingue", "inglés", "francés",
      "alemán", "italiano", "turistas", "traducción", "idioma", "extranjeros",
      "varios idiomas", "otros idiomas", "habla inglés", "habla otros idiomas"
    ],
    respuesta:
      "El asistente puede atender en múltiples idiomas, lo que permite captar reservas de clientes internacionales sin esfuerzo adicional por parte de tu equipo.",
  },

  // ─── Funcionalidades ──────────────────────────────────────────────────────
  {
    categoria: "funcionalidades",
    keywords: [
      "qué hace", "cómo funciona", "funciones", "características",
      "qué puede hacer", "para qué sirve", "qué ofrece", "qué incluye",
      "cómo trabaja", "explícame",
      "como funciona", "que hace", "como va", "explícame más", "explicame mas"
    ],
    respuesta: `Bookline automatiza la gestión de llamadas y WhatsApp: realiza reservas, responde preguntas frecuentes, gestiona cambios y confirma citas, todo 24/7 y en varios idiomas. ¿Quieres ver cómo funcionaría en tu negocio?`,
    accion: "preguntar_nombre",
  },

  // ─── Asistente de voz ─────────────────────────────────────────────────────
  {
    categoria: "voz",
    keywords: [
      "llamadas", "teléfono", "voz", "responder llamadas",
      "asistente de voz", "llamada", "contesta el teléfono",
      "atiende llamadas", "gestión de llamadas"
    ],
    respuesta:
      "Nuestro asistente de voz responde llamadas automáticamente, gestiona reservas y consultas en tiempo real, incluso fuera de horario o en momentos de alta demanda.",
  },

  // ─── WhatsApp ─────────────────────────────────────────────────────────────
  {
    categoria: "whatsapp",
    keywords: [
      "whatsapp", "mensajes", "chat", "confirmaciones", "recordatorios",
      "asistente de whatsapp", "gestión whatsapp"
    ],
    respuesta:
      "Con WhatsApp puedes gestionar reservas, enviar confirmaciones, recordatorios y hacer seguimiento automático a clientes de forma instantánea.",
  },

  // ─── Campañas ─────────────────────────────────────────────────────────────
  {
    categoria: "campañas",
    keywords: [
      "campañas", "marketing", "promociones", "reactivar",
      "clientes perdidos", "campaña", "captación"
    ],
    respuesta:
      "Bookline permite lanzar campañas segmentadas por WhatsApp para reactivar clientes, promocionar disponibilidad y aumentar reservas directas.",
  },

  // ─── No-shows ─────────────────────────────────────────────────────────────
  {
    categoria: "no_shows",
    keywords: [
      "no show", "no-show", "cancelaciones", "no vienen", "ausencias",
      "clientes que no vienen", "reducir cancelaciones", "recordatorios"
    ],
    respuesta:
      "Reducimos los no-shows mediante recordatorios automáticos por WhatsApp antes de la reserva, mejorando la ocupación de tu negocio.",
  },

  // ─── Beneficios ───────────────────────────────────────────────────────────
  {
    categoria: "beneficios",
    keywords: [
      "beneficios", "ventajas", "por qué usar", "por qué bookline",
      "qué ventajas tiene", "por qué os elijo", "qué me aporta"
    ],
    respuesta:
      "Bookline te ayuda a aumentar reservas, reducir carga operativa, mejorar la experiencia del cliente y no perder oportunidades de ingresos. Todo sin aumentar tu equipo.",
  },

  // ─── Problema de negocio ──────────────────────────────────────────────────
  {
    categoria: "problema",
    keywords: [
      "pierdo llamadas", "no contesto", "no doy abasto",
      "muchas llamadas", "clientes se van", "no puedo atender",
      "me pierdo reservas", "pierdo reservas", "teléfono suena y no puedo"
    ],
    respuesta:
      "Eso es muy habitual en hostelería. Bookline responde automáticamente todas las llamadas para que no pierdas ninguna reserva, incluso en los momentos de más demanda.",
  },

  // ─── Tiempo de implementación ─────────────────────────────────────────────
  {
    categoria: "tiempo",
    keywords: [
      "cuánto tarda", "cuanto tarda", "implementación", "activar",
      "instalación", "tiempo de activación", "cuándo empiezo",
      "cuándo puedo empezar", "cuánto tiempo", "proceso de alta",
      "cómo me doy de alta", "cómo empiezo"
    ],
    respuesta:
      "El proceso tiene 3 pasos: reunión inicial, configuración del asistente y activación con tu proveedor de telefonía. En pocos días puedes estar operativo.",
  },

  // ─── Seguridad / privacidad ───────────────────────────────────────────────
  {
    categoria: "seguridad",
    keywords: [
      "seguridad", "privacidad", "datos", "gdpr", "rgpd",
      "protección de datos", "mis datos", "datos de clientes",
      "es seguro", "confidencialidad"
    ],
    respuesta:
      "Bookline cumple con el RGPD y la normativa de protección de datos vigente. Los datos de tus clientes se tratan con total confidencialidad y no se comparten con terceros.",
  },

  // ─── Contrato / permanencia ───────────────────────────────────────────────
  {
    categoria: "contrato",
    keywords: [
      "contrato", "permanencia", "compromiso", "puedo cancelar",
      "baja", "darme de baja", "duración", "meses mínimos",
      "hay permanencia", "me puedo ir cuando quiera"
    ],
    respuesta:
      "Las condiciones contractuales las acordamos en el proceso de alta según tu caso de uso. Para más detalles, solicita una demo y te lo explicamos sin compromiso.",
    accion: "scroll_contacto",
  },

  // ─── Tipo de negocio ──────────────────────────────────────────────────────
  {
    categoria: "negocio",
    keywords: [
      "restaurante", "restaurantes", "hotel", "hoteles", "camping", "campings",
      "taxi", "taxis", "negocio", "empresa", "hostelería", "hosteleria",
      "hospitality", "para qué negocios", "para que negocios",
      "qué tipo de negocio", "que tipo de negocio",
      "sirve para hoteles", "sirve para restaurantes",
      "también para hoteles", "tambien para hoteles",
      "peluquería", "peluqueria", "clínica", "clinica", "farmacia",
      "gimnasio", "tienda", "comercio", "retail", "otro sector",
      "otros sectores", "mi negocio", "mi empresa",
      "para qué sectores", "para que sectores", "qué sectores",
      "que sectores", "a quién va dirigido", "a quien va dirigido",
      "para quién es", "para quien es", "qué tipo de empresas",
      "que tipo de empresas", "puedo poner", "puedo usar",
      "funciona para", "vale para", "sirve para"
    ],
    respuesta: `Bookline está especializado en el sector <strong>hospitality</strong>: restaurantes, hoteles y campings. Son los negocios donde la gestión de reservas y la atención al cliente por teléfono y WhatsApp marca más la diferencia.<br><br>
Si tu negocio es de otro sector, es posible que no seamos la solución más adecuada para ti, pero puedes consultarnos y te orientamos sin compromiso:<br><br>
<a href="https://wa.me/34993803348" target="_blank" rel="noopener noreferrer">💬 Escribir por WhatsApp</a><br>
<a href="tel:+34993803348">📞 Llamar al +34 993 803 348</a><br>
<a href="mailto:digame@bookline.ai">📧 digame@bookline.ai</a>`,
  },

  // ─── ROI / resultados ─────────────────────────────────────────────────────
  {
    categoria: "roi",
    keywords: [
      "rentabilidad", "roi", "ingresos", "ganar más", "retorno",
      "cuánto gano", "vale la pena", "merece la pena", "resultados",
      "casos de éxito", "ejemplos", "qué resultados"
    ],
    respuesta:
      "Nuestros clientes capturan reservas que antes se perdían fuera de horario, reducen no-shows hasta un 15% y aumentan reseñas positivas en Google más de un 25%. El retorno depende de tu volumen, pero lo calculamos juntos en la demo.",
  },

  // ─── Competencia / qué os diferencia ─────────────────────────────────────
  {
    categoria: "competencia",
    keywords: [
      "competencia", "alternativas", "otras opciones", "vs", "comparar",
      "diferencia con", "mejor que", "qué os diferencia", "por qué vosotros"
    ],
    respuesta:
      "A diferencia de chatbots genéricos, Bookline está especializado en hostelería: integración real con motores de reservas, gestión de disponibilidad en tiempo real y soporte continuo. No somos un bot de preguntas frecuentes, actuamos sobre tu operativa.",
  },

  // ─── Prueba gratuita ──────────────────────────────────────────────────────
  {
    categoria: "prueba_gratuita",
    keywords: [
      "prueba gratuita", "gratis", "free trial", "probar gratis",
      "sin coste", "sin compromiso", "periodo de prueba", "trial"
    ],
    respuesta:
      "Ofrecemos una demo personalizada sin coste para que veas cómo funcionaría en tu negocio concreto. ¿Te la preparamos?",
    accion: "scroll_contacto",
  },

  // ─── Respuestas afirmativas → formulario ──────────────────────────────────
  {
    categoria: "redirigir_formulario",
    keywords: [
      "sí", "si", "vale", "ok", "claro", "perfecto", "adelante",
      "me interesa", "quiero propuesta", "quiero presupuesto",
      "preparadme una propuesta", "enviadme el formulario",
      "formulario", "quiero solicitar demo", "quiero una propuesta",
      "mándame información", "mandame información", "envíame información",
      "quiero que me contactéis", "contactadme", "genial", "de acuerdo"
    ],
    respuesta:
      "Perfecto. Te llevo al formulario para que puedas dejar tus datos y recibir una propuesta personalizada.",
    accion: "scroll_contacto",
  },

  // ─── Horarios ─────────────────────────────────────────────────────────────
  {
    categoria: "horarios",
    keywords: [
      "horario", "horarios", "cuando atiende", "cuándo atiende", "disponible",
      "disponibilidad", "fuera de horario", "24 horas", "24/7", "fin de semana",
      "festivos", "noche", "madrugada", "horario de atención"
    ],
    respuesta: `El asistente virtual de Bookline está disponible <strong>24/7, los 365 días del año</strong>, incluyendo noches, fines de semana y festivos.<br><br>
Nuestro equipo humano de soporte atiende de <strong>lunes a viernes de 9:00 a 18:00 h</strong>.<br><br>
¿Quieres ver cómo encajaría en tu negocio?`,
    accion: "preguntar_nombre",
  },

  // ─── Idiomas soportados ───────────────────────────────────────────────────
  {
    categoria: "idiomas_soportados",
    keywords: [
      "idioma", "idiomas", "lengua", "lenguas", "inglés", "francés", "alemán",
      "italiano", "portugués", "catalán", "multilingüe", "multilingue",
      "habla inglés", "habla otros idiomas", "idiomas disponibles"
    ],
    respuesta: `Los asistentes de Bookline atienden en <strong>7 idiomas</strong>:<br><br>
🇪🇸 Español &nbsp;·&nbsp; 🇬🇧 Inglés &nbsp;·&nbsp; 🇫🇷 Francés &nbsp;·&nbsp; 🇩🇪 Alemán<br>
🇮🇹 Italiano &nbsp;·&nbsp; 🇵🇹 Portugués &nbsp;·&nbsp; Catalán<br><br>
El asistente detecta automáticamente el idioma del cliente y responde en consecuencia. ¿Te gustaría saber más?`,
    accion: "preguntar_nombre",
  },

  // ─── Integraciones PMS ───────────────────────────────────────────────────
  {
    categoria: "integraciones_pms",
    keywords: [
      "pms", "opera", "mews", "cloudbeds", "property management",
      "sistema de gestión hotelera", "integración hotelera", "hotel",
      "software hotel", "gestión hotelera", "pms hotelero"
    ],
    respuesta: `Bookline se integra con los principales <strong>PMS hoteleros</strong>, entre ellos <strong>Opera, Mews y Cloudbeds</strong>.<br><br>
Las integraciones permiten consultar disponibilidad, gestionar reservas y actualizar datos en tiempo real desde el asistente.<br><br>
Los detalles técnicos dependen de cada proyecto. ¿Quieres que te preparemos una demo personalizada?`,
    accion: "preguntar_nombre",
  },

  // ─── Testimonios ─────────────────────────────────────────────────────────
  {
    categoria: "testimonios",
    keywords: [
      "clientes", "referencias", "casos de éxito", "quien usa bookline",
      "quién usa bookline", "ejemplos", "testimonios", "goiko", "azotea",
      "medplaya", "restaurante cliente", "hotel cliente", "caso real"
    ],
    respuesta: `Algunos de nuestros clientes:<br><br>
🍔 <strong>Goiko</strong> — cadena de hamburgueserías líder en España<br>
🍽️ <strong>Grupo Azotea</strong> — grupo de restauración premium en Madrid<br>
🏖️ <strong>Medplaya</strong> — cadena hotelera con establecimientos en la costa española<br><br>
Gestionan miles de reservas al mes con los asistentes de Bookline. ¿Quieres ver cómo funcionaría en tu negocio?`,
    accion: "preguntar_nombre",
  },

  // ─── WhatsApp Business ───────────────────────────────────────────────────
  {
    categoria: "whatsapp_business",
    keywords: [
      "whatsapp business", "api de whatsapp", "api oficial", "meta",
      "whatsapp api", "cuenta verificada", "número verificado",
      "whatsapp oficial", "cuenta de empresa whatsapp"
    ],
    respuesta: `Sí, Bookline utiliza la <strong>API oficial de WhatsApp Business de Meta</strong>.<br><br>
Esto garantiza que el número esté verificado, los mensajes sean seguros y la cuenta cumpla con las políticas de Meta. No se usan soluciones de terceros ni automatizaciones no oficiales.<br><br>
¿Quieres que te expliquemos cómo integrarlo en tu negocio?`,
    accion: "preguntar_nombre",
  },

  // ─── Facturación ─────────────────────────────────────────────────────────
  {
    categoria: "facturacion",
    keywords: [
      "factura", "facturas", "facturación", "facturacion",
      "reclamar factura", "descargar factura", "ver factura",
      "mis facturas", "factura pendiente", "factura incorrecta",
      "error en la factura", "problema con la factura",
      "cobro", "cobros", "me han cobrado", "cargo", "cargos",
      "pago", "pagos", "mis pagos", "historial de pagos",
      "mi cuenta", "gestionar cuenta", "datos de mi cuenta",
      "mi suscripción", "mi suscripcion", "mi contrato",
      "renovación", "renovacion", "baja", "darme de baja",
      "cancelar suscripción", "cancelar suscripcion",
      "plan contratado", "mi plan", "cambiar plan",
      "información de mi cuenta", "informacion de mi cuenta"
    ],
    respuesta: `Puedes encontrar todos los datos asociados a tu facturación entrando en el portal cliente, en el apartado de facturación. Ahí podrás descargar toda la información relacionada a tu bot y cuenta.<br><br>
¿Quieres acceder ahora al portal?`,
    accion: "portal_facturacion",
  },

  // ─── Fallback ─────────────────────────────────────────────────────────────
  {
    categoria: "fallback",
    keywords: [],
    respuesta:
      "Puedo ayudarte con preguntas sobre Bookline, precios, integraciones, soporte o solicitar una demo. ¿Qué te gustaría saber?",
  },
];