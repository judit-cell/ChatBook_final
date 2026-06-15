/**
 * Chatbot flotante Bookline — vanilla JS (sin frameworks).
 * Modo híbrido: data.js primero, Worker proxy si no hay match.
 */

import { intents } from "./data.js";

const OPENING_MESSAGE =
  "¡Hola! Soy el asistente virtual de Bookline. ¿En qué te puedo ayudar? Puedo contarte cómo funciona, resolver tus dudas o ayudarte a solicitar una demo 😊";

const FALLBACK_MESSAGE =
  "Puedo ayudarte con preguntas sobre Bookline, precios, integraciones, soporte o solicitar una demo. ¿Qué te gustaría saber?";

const CHATBOT_COLOR = "#3cccbe";

// ─── Configuración Worker ─────────────────────────────────────────────────────
const WORKER_URL = "https://bookline-chat-proxy.judit-778.workers.dev";
const SESSION_ID = crypto.randomUUID();

/** Normaliza texto: minúsculas y sin acentos para comparar keywords. */
function normalizeText(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .trim();
}

/** Busca la primera intención cuya keyword aparezca en el mensaje del usuario. */
function matchIntent(userText) {
  const normalized = normalizeText(userText);
  if (!normalized) return null;

  for (const intent of intents) {
    if (intent.categoria === "fallback") continue;
    for (const kw of intent.keywords) {
      if (normalized.includes(normalizeText(kw))) {
        return intent;
      }
    }
  }
  return null;
}

/** Registra un intercambio en el Worker sin esperar respuesta del LLM. */
async function logToWorker(userText, botReply, intentMatched, accionTriggered) {
  try {
    await fetch(WORKER_URL + "/api/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_id:       SESSION_ID,
        user_message:     userText,
        bot_reply:        botReply,
        page_url:         window.location.href,
        intent_matched:   intentMatched,
        accion_triggered: accionTriggered ?? null
      })
    });
  } catch (e) {
    // Logging falla silenciosamente — no interrumpe la conversación
  }
}

/** Llama al Worker proxy y devuelve la respuesta como texto. */
async function askWorker(userText, intentMatched = null, accionTriggered = null) {
  const response = await fetch(WORKER_URL + "/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message:          userText,
      history:          [],
      session_id:       SESSION_ID,
      page_url:         window.location.href,
      intent_matched:   intentMatched,
      accion_triggered: accionTriggered
    })
  });
  if (!response.ok) throw new Error(`Worker error: ${response.status}`);
  const data = await response.json();
  return data.reply;
}

/**
 * Crea un bocadillo de mensaje (bot o usuario).
 * Los mensajes del bot admiten HTML (para enlaces clicables).
 * Los mensajes del usuario siempre se escapan por seguridad.
 */
function createBubble(content, role) {
  const row = document.createElement("div");
  row.className = `bookline-chatbot__msg bookline-chatbot__msg--${role}`;

  const bubble = document.createElement("div");
  bubble.className = "bookline-chatbot__bubble";

  if (role === "bot") {
    bubble.innerHTML = content;
  } else {
    bubble.textContent = content;
  }

  row.appendChild(bubble);
  return row;
}

/** Crea botones de decisión Sí/No para el flujo de contacto. */
function createDecisionButtons(onYes, onNo, labelYes = "Sí, me interesa", labelNo = "No, gracias") {
  const row = document.createElement("div");
  row.className = "bookline-chatbot__msg bookline-chatbot__msg--bot";

  const wrap = document.createElement("div");
  wrap.className = "bookline-chatbot__decisions";

  const btnYes = document.createElement("button");
  btnYes.className = "bookline-chatbot__decision-btn bookline-chatbot__decision-btn--yes";
  btnYes.textContent = labelYes;

  const btnNo = document.createElement("button");
  btnNo.className = "bookline-chatbot__decision-btn bookline-chatbot__decision-btn--no";
  btnNo.textContent = labelNo;

  function disableButtons(selected) {
    btnYes.disabled = true;
    btnNo.disabled = true;
    wrap.style.pointerEvents = "none";
    if (selected === "yes") { btnNo.style.opacity  = "0.35"; }
    else                    { btnYes.style.opacity = "0.35"; }
  }

  btnYes.addEventListener("click", () => { disableButtons("yes"); onYes(); });
  btnNo.addEventListener("click",  () => { disableButtons("no");  onNo();  });

  wrap.appendChild(btnYes);
  wrap.appendChild(btnNo);
  row.appendChild(wrap);
  return row;
}

/** Muestra un indicador de "escribiendo..." mientras espera Groq. */
function createTypingIndicator() {
  const row = document.createElement("div");
  row.className = "bookline-chatbot__msg bookline-chatbot__msg--bot bookline-chatbot__typing";
  row.innerHTML = `<div class="bookline-chatbot__bubble">
    <span class="bookline-chatbot__dot"></span>
    <span class="bookline-chatbot__dot"></span>
    <span class="bookline-chatbot__dot"></span>
  </div>`;
  return row;
}

function looksLikeName(text) {
  const trimmed = text.trim();
  if (trimmed.length > 40) return false;
  if (trimmed.length < 2) return false;
  if (/[¿?¡!]/.test(trimmed)) return false;
  const questionWords = [
    "trabajáis","trabajais","tenéis","teneis","podéis","podeis",
    "hacéis","haceis","cuánto","cuanto","cómo","como","qué","que",
    "dónde","donde","cuándo","cuando","quién","quien",
    "funciona","integra","precio","coste","puedo","puedes",
    "hay","tiene","existe","sois","soy","estoy","quiero",
    "necesito","busco","andorra","españa","madrid","barcelona",
    "valencia","sevilla","bilbao","malaga","zaragoza","murcia",
    "palma","mallorca","ibiza","tenerife","gran canaria","alicante",
    "cordoba","valladolid","vigo","gijon","granada","vitoria",
    "pamplona","santander","burgos","salamanca","toledo","cadiz",
    "huelva","almeria","castellon","tarragona","girona","oviedo",
    "badajoz","caceres","albacete","cataluna","andalucia","galicia",
    "canarias","baleares","costa","islas","provincia","ciudad",
    "capital","region","zona","area","comunidad",
    "portugal","francia","italia","reino unido",
    "mexico","colombia","chile","argentina","latam"
  ];
  const normalized = trimmed.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  for (const word of questionWords) {
    const normalizedWord = word.normalize("NFD").replace(/\p{M}/gu, "");
    if (normalized.includes(normalizedWord)) return false;
  }
  if (/\d/.test(trimmed)) return false;
  return true;
}

function looksLikeLocation(text) {
  const locations = [
    "madrid", "barcelona", "valencia", "sevilla", "bilbao",
    "malaga", "zaragoza", "murcia", "palma", "mallorca",
    "ibiza", "tenerife", "alicante", "cordoba", "valladolid",
    "vigo", "gijon", "granada", "vitoria", "pamplona",
    "santander", "burgos", "salamanca", "toledo", "cadiz",
    "huelva", "almeria", "castellon", "tarragona", "girona",
    "oviedo", "badajoz", "caceres", "albacete", "andorra",
    "portugal", "francia", "italia", "mexico", "colombia",
    "chile", "argentina", "canarias", "baleares", "cataluna",
    "andalucia", "galicia"
  ];
  const normalized = text.toLowerCase()
    .normalize("NFD").replace(/\p{M}/gu, "");
  return locations.some(loc => normalized.includes(loc));
}

function initChatbot() {
  const mount = document.getElementById("bookline-chatbot");
  if (!mount) return;

  mount.innerHTML = `
    <div class="bookline-chatbot__widget" data-open="false">
      <div class="bookline-chatbot__panel" aria-hidden="true">
        <header class="bookline-chatbot__header">
          <span class="bookline-chatbot__title">Bookline</span>
          <div class="bookline-chatbot__header-actions">
            <button type="button" class="bookline-chatbot__expand" aria-label="Ampliar chat" title="Ampliar chat">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M1 6V1h5M15 6V1h-5M1 10v5h5M15 10v5h-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <button type="button" class="bookline-chatbot__close" aria-label="Cerrar chat">×</button>
          </div>
        </header>
        <div class="bookline-chatbot__messages" role="log" aria-live="polite"></div>
        <form class="bookline-chatbot__form">
          <label class="bookline-chatbot__sr-only" for="bookline-chatbot-input">Escribe tu mensaje</label>
          <input
            id="bookline-chatbot-input"
            class="bookline-chatbot__input"
            type="text"
            autocomplete="off"
            placeholder="Escribe tu pregunta…"
          />
          <button type="submit" class="bookline-chatbot__send" aria-label="Enviar">Enviar</button>
        </form>
      </div>
      <button type="button" class="bookline-chatbot__toggle" aria-label="Abrir chat de ayuda" aria-expanded="false">
        <svg class="bookline-chatbot__icon" width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"
            fill="currentColor"
          />
          <path d="M7 9h10v2H7zm0-3h7v2H7z" fill="currentColor" />
        </svg>
      </button>
    </div>
  `;

  const widget    = mount.querySelector(".bookline-chatbot__widget");
  const panel     = mount.querySelector(".bookline-chatbot__panel");
  const toggle    = mount.querySelector(".bookline-chatbot__toggle");
  const closeBtn  = mount.querySelector(".bookline-chatbot__close");
  const expandBtn = mount.querySelector(".bookline-chatbot__expand");
  const messagesEl = mount.querySelector(".bookline-chatbot__messages");
  const form      = mount.querySelector(".bookline-chatbot__form");
  const input     = mount.querySelector(".bookline-chatbot__input");
  const sendBtn   = mount.querySelector(".bookline-chatbot__send");

  const SVG_EXPAND   = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 6V1h5M15 6V1h-5M1 10v5h5M15 10v5h-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const SVG_COMPRESS = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 1v5H1M10 1v5h5M6 15v-5H1M10 15v-5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  let opened = false;
  let conversationState = null;
  let capturedName = null;

  function toggleExpand() {
    const isExpanded = panel.classList.toggle("bookline-chatbot__panel--expanded");
    const label = isExpanded ? "Reducir chat" : "Ampliar chat";
    expandBtn.setAttribute("aria-label", label);
    expandBtn.setAttribute("title", label);
    expandBtn.innerHTML = isExpanded ? SVG_COMPRESS : SVG_EXPAND;
    sessionStorage.setItem("bookline_expanded", isExpanded ? "1" : "0");
  }

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function appendOpeningOnce() {
    if (messagesEl.dataset.ready === "1") return;
    messagesEl.appendChild(createBubble(OPENING_MESSAGE, "bot"));
    messagesEl.dataset.ready = "1";
    scrollToBottom();
  }

  function setOpen(next) {
    opened = next;
    widget.dataset.open = next ? "true" : "false";
    panel.setAttribute("aria-hidden", next ? "false" : "true");
    toggle.setAttribute("aria-expanded", next ? "true" : "false");
    if (next) {
      if (sessionStorage.getItem("bookline_expanded") === "1" && !panel.classList.contains("bookline-chatbot__panel--expanded")) {
        panel.classList.add("bookline-chatbot__panel--expanded");
        expandBtn.setAttribute("aria-label", "Reducir chat");
        expandBtn.setAttribute("title", "Reducir chat");
        expandBtn.innerHTML = SVG_COMPRESS;
      }
      appendOpeningOnce();
      input.focus();
    }
  }

  function executeAction(intent) {
    if (!intent || !intent.accion) return;
    if (intent.accion === "scroll_contacto") {
      setTimeout(() => {
        const contactSection = document.getElementById("contacto");
        if (contactSection) {
          setOpen(false);
          contactSection.scrollIntoView({ behavior: "smooth" });
          setTimeout(() => {
            const firstField = document.getElementById("contacto-nombre");
            if (firstField) firstField.focus();
          }, 500);
        } else {
          setOpen(false);
          window.location.href = "../HTML/index.html#contacto";
        }
      }, 3000);
    }
    if (intent.accion === "portal_facturacion") {
      setTimeout(() => {
        const decisions = createDecisionButtons(
          () => {
            window.open("https://app.bookline.ai/signin", "_blank", "noopener,noreferrer");
            messagesEl.appendChild(createBubble("¡Perfecto! Te he abierto el portal en una nueva pestaña. Si tienes cualquier problema accediendo escríbenos a digame@bookline.ai", "bot"));
            scrollToBottom();
          },
          () => {
            messagesEl.appendChild(createBubble("Perfecto, ¿en qué más puedo ayudarte?", "bot"));
            scrollToBottom();
          },
          "Sí, quiero acceder",
          "No, gracias"
        );
        messagesEl.appendChild(decisions);
        scrollToBottom();
      }, 500);
    }
  }

  toggle.addEventListener("click", () => setOpen(!opened));
  closeBtn.addEventListener("click", () => setOpen(false));
  expandBtn.addEventListener("click", toggleExpand);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    messagesEl.appendChild(createBubble(text, "user"));
    input.value = "";
    input.disabled = true;
    sendBtn.disabled = true;
    scrollToBottom();

    // ── Flujo multi-paso: captura de nombre ───────────────────────────────
    if (conversationState === "awaiting_name") {
      conversationState = null;
      input.placeholder = "Escribe tu pregunta…";

      if (!looksLikeName(text)) {
        conversationState = null;
        input.placeholder = "Escribe tu pregunta…";
        input.disabled = false;
        sendBtn.disabled = false;
        const transitionMsg = looksLikeLocation(text)
          ? "Entendido — déjame contarte sobre nuestra cobertura."
          : "Entendido, déjame ayudarte con eso.";
        messagesEl.appendChild(createBubble(transitionMsg, "bot"));
        scrollToBottom();
        const intent = matchIntent(text);
        if (intent) {
          messagesEl.appendChild(createBubble(intent.respuesta, "bot"));
          scrollToBottom();
          logToWorker(text, intent.respuesta, intent.categoria, intent.accion ?? null);
          if (intent.accion && intent.accion !== "preguntar_nombre") {
            executeAction(intent);
          }
        } else {
          const typingEl = createTypingIndicator();
          messagesEl.appendChild(typingEl);
          scrollToBottom();
          try {
            const reply = await askWorker(text, null, null);
            typingEl.remove();
            messagesEl.appendChild(createBubble(reply, "bot"));
          } catch {
            typingEl.remove();
            messagesEl.appendChild(createBubble(FALLBACK_MESSAGE, "bot"));
          }
          scrollToBottom();
        }
        return;
      }

      capturedName = text;
      conversationState = "awaiting_email";
      input.placeholder = "Tu email...";
      messagesEl.appendChild(createBubble(`¡Encantados, ${capturedName}! ¿Y cuál es tu email?`, "bot"));
      scrollToBottom();
      input.disabled = false;
      sendBtn.disabled = false;
      return;
    }

    // ── Flujo multi-paso: captura de email ────────────────────────────────
    if (conversationState === "awaiting_email") {
      conversationState = null;
      input.placeholder = "Escribe tu pregunta…";

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(text)) {
        messagesEl.appendChild(createBubble("No reconozco ese email, ¿puedes escribirlo de nuevo?", "bot"));
        conversationState = "awaiting_email";
        input.placeholder = "Tu email...";
        scrollToBottom();
        input.disabled = false;
        sendBtn.disabled = false;
        return;
      }

      const email  = text;
      const nombre = capturedName;
      capturedName = null;
      messagesEl.appendChild(createBubble(`Perfecto, ${nombre}. Te llevo ahora al formulario para que podamos contactarte sin compromiso.`, "bot"));
      scrollToBottom();

      fetch(WORKER_URL + "/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id:    SESSION_ID,
          nombre:        nombre,
          email:         email,
          intent_origen: "captura_formulario",
          page_url:      window.location.href
        })
      }).catch(() => {});

      setTimeout(() => {
        const contactSection = document.getElementById("contacto");
        const fieldNombre = document.getElementById("contacto-nombre");
        const fieldEmail  = document.getElementById("contacto-email");
        if (contactSection) {
          setOpen(false);
          contactSection.scrollIntoView({ behavior: "smooth" });
          setTimeout(() => {
            if (fieldNombre) fieldNombre.value = nombre;
            if (fieldEmail)  fieldEmail.value  = email;
          }, 400);
        } else {
          setOpen(false);
          window.location.href = `../HTML/index.html?nombre=${encodeURIComponent(nombre)}&email=${encodeURIComponent(email)}#contacto`;
        }
      }, 3000);

      input.disabled = false;
      sendBtn.disabled = false;
      return;
    }

    // 1. Intentar match en data.js
    const intent = matchIntent(text);

    if (intent) {
      // Match encontrado → respuesta instantánea desde data.js
      messagesEl.appendChild(createBubble(intent.respuesta, "bot"));
      scrollToBottom();
      logToWorker(text, intent.respuesta, intent.categoria, intent.accion ?? null);
      if (intent.accion === "preguntar_nombre") {
        input.disabled = true;
        sendBtn.disabled = true;
        const decisions = createDecisionButtons(
          () => {
            conversationState = "awaiting_name";
            input.placeholder = "Escribe tu nombre...";
            input.disabled = false;
            sendBtn.disabled = false;
            messagesEl.appendChild(createBubble("¡Genial! ¿Cómo te llamas?", "bot"));
            scrollToBottom();
            input.focus();
          },
          () => {
            input.disabled = false;
            sendBtn.disabled = false;
            messagesEl.appendChild(createBubble("¡Sin problema! Estoy aquí si tienes más preguntas.", "bot"));
            scrollToBottom();
          }
        );
        messagesEl.appendChild(decisions);
        scrollToBottom();
      } else {
        executeAction(intent);
      }
    } else {
      // Sin match → llamar al Worker proxy con indicador de escritura
      const typingEl = createTypingIndicator();
      messagesEl.appendChild(typingEl);
      scrollToBottom();

      try {
        const reply = await askWorker(text, null, null);
        typingEl.remove();
        messagesEl.appendChild(createBubble(reply, "bot"));
      } catch (err) {
        typingEl.remove();
        messagesEl.appendChild(createBubble(FALLBACK_MESSAGE, "bot"));
        console.warn("Worker error:", err);
      }
      scrollToBottom();
    }

    input.disabled = false;
    sendBtn.disabled = false;
    input.focus();
  });

  mount.style.setProperty("--bookline-chatbot-accent", CHATBOT_COLOR);

  setTimeout(() => {
    if (!opened) {
      setOpen(true);
    }
  }, 15000);
}

document.addEventListener("DOMContentLoaded", initChatbot);
