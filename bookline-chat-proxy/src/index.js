const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const BOOKLINE_PROMPT = `Eres el asistente virtual de Bookline, empresa española de IA conversacional para hostelería (restaurantes y hoteles). Productos: asistentes de voz y WhatsApp que gestionan reservas 24/7. Integraciones: TheFork, CoverManager, OpenTable, Restoo y más. Métricas: 200+ agentes activos, 102M€ facturación gestionada, 1800+ empresas, 21+ softwares integrados. Clientes: Goiko, Grupo Azotea, Medplaya, GLH Restaurants, Santo Remedio. Beneficios: no-shows -5/15%, reseñas Google +25%, ticket grupo +30%. Idiomas: español, inglés, francés, alemán, italiano, portugués, catalán. Contacto: +34 993 803 348 / digame@bookline.ai Responde siempre en español, máximo 3 frases, tono amable y profesional. Si preguntan por precios, di que dependen del proyecto y ofrece demo. Si hay problemas técnicos urgentes, da el contacto de soporte directo.`;

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...CORS_HEADERS,
    },
  });
}

function textResponse(text, status = 200) {
  return new Response(text, {
    status,
    headers: {
      "Content-Type": "text/plain;charset=UTF-8",
      ...CORS_HEADERS,
    },
  });
}

async function insertSupabaseRecord(env, table, record) {
  if (!env.SUPABASE_URL || !env.SUPABASE_KEY) return;

  const url = `${env.SUPABASE_URL.replace(/\/+$/, "")}/rest/v1/${table}`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      apikey: env.SUPABASE_KEY,
      Authorization: `Bearer ${env.SUPABASE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(Array.isArray(record) ? record : [record]),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "Supabase error");
    throw new Error(`Supabase insert failed: ${response.status} ${errorText}`);
  }
}

async function handleChat(request, env, ctx) {
  const body = await request.json();
  const {
    message,
    history,
    session_id,
    page_url,
    intent_matched,
    accion_triggered,
  } = body;

  if (!message || typeof message !== "string") {
    return jsonResponse({ error: "Falta el campo message" }, 400);
  }

  const timestamp = new Date().toISOString();
  const fallbackReply =
    "En este momento no puedo procesar tu consulta. Escríbenos directamente a digame@bookline.ai o por WhatsApp al +34 993 803 348.";

  let reply = fallbackReply;

  if (env.GROQ_API_KEY) {
    const groqBody = {
      model: "llama-3.3-70b-versatile",
      max_tokens: 400,
      messages: [
        { role: "system", content: BOOKLINE_PROMPT },
        ...(Array.isArray(history) ? history : []),
        { role: "user", content: message },
      ],
    };

    const groqResponse = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.GROQ_API_KEY}`,
        },
        body: JSON.stringify(groqBody),
      }
    );

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text().catch(() => "Error en Groq");
      throw new Error(`Groq API error: ${groqResponse.status} ${errorText}`);
    }

    const groqData = await groqResponse.json();
    const content =
      groqData?.choices?.[0]?.message?.content || groqData?.output?.[0]?.content;
    reply = typeof content === "string" && content.trim().length > 0 ? content : fallbackReply;
  }

  ctx.waitUntil(
    (async () => {
      try {
        const records = [
          {
            session_id,
            role: "user",
            content: message,
            intent_matched,
            accion_triggered,
            page_url,
            timestamp,
          },
          {
            session_id,
            role: "bot",
            content: reply,
            intent_matched,
            accion_triggered,
            page_url,
            timestamp,
          },
        ];
        await insertSupabaseRecord(env, "messages", records);
      } catch (error) {
        console.warn("Supabase async insert failed:", error);
      }
    })()
  );

  return jsonResponse({ reply, session_id });
}

async function handleLog(request, env, ctx) {
  const body = await request.json();
  const { session_id, user_message, bot_reply, page_url, intent_matched, accion_triggered } = body;

  const timestamp = new Date().toISOString();

  ctx.waitUntil(
    (async () => {
      try {
        await insertSupabaseRecord(env, "messages", [
          {
            session_id,
            role: "user",
            content: user_message,
            intent_matched,
            accion_triggered: accion_triggered ?? null,
            page_url,
            timestamp,
          },
          {
            session_id,
            role: "bot",
            content: bot_reply,
            intent_matched: null,
            accion_triggered: null,
            page_url,
            timestamp,
          },
        ]);
      } catch (error) {
        console.warn("Supabase log insert failed:", error);
      }
    })()
  );

  return jsonResponse({ ok: true });
}

async function handleLead(request, env) {
  const body = await request.json();
  const { session_id, nombre, email, intent_origen, page_url } = body;

  if (!session_id || !nombre || !email) {
    return jsonResponse({ error: "Faltan campos obligatorios" }, 400);
  }

  const timestamp = new Date().toISOString();

  await insertSupabaseRecord(env, "leads", {
    session_id,
    nombre,
    email,
    intent_origen,
    page_url,
    timestamp,
  });

  return jsonResponse({ ok: true });
}

export default {
  async fetch(request, env, ctx) {
    try {
      const url = new URL(request.url);
      const pathname = url.pathname;

      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }

      if (request.method !== "POST") {
        return jsonResponse({ error: "Método no permitido" }, 405);
      }

      if (pathname === "/api/chat") {
        return await handleChat(request, env, ctx);
      }

      if (pathname === "/api/lead") {
        return await handleLead(request, env);
      }

      if (pathname === "/api/log") {
        return await handleLog(request, env, ctx);
      }

      return jsonResponse({ error: "Ruta no encontrada" }, 404);
    } catch (error) {
      return jsonResponse({ error: error.message || "Error interno" }, 500);
    }
  },
};
