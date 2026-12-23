// «¿Nos invitas un café?» de Joinder con Mercado Pago Checkout Pro.
// - GET /api/apoyo?estado        → {listo:true|false}  (¿ya está la clave en Vercel?)
// - GET /api/apoyo?monto=100     → {url}  link de pago de Mercado Pago (regresa a Joinder al terminar)
// - GET /api/apoyo?pago=123456   → {ok, estado, monto}  confirma con Mercado Pago si el pago de verdad entró
// No guardamos nada: ni nombre, ni correo, ni tarjeta. Mercado Pago cobra; aquí solo preguntamos el estado.
// La clave vive SOLO en Vercel (MP_ACCESS_TOKEN). Nunca en el código ni en el chat.
const TOKEN = process.env.MP_ACCESS_TOKEN;
const MONTOS = [10, 20, 50, 100, 200, 500];
// Regresa a la misma dirección desde la que entró la persona (así no pierde lo guardado en su celular).
const HOSTS = ["joinder.mx", "joinder-fans.vercel.app"];
const siteFor = (req) => { const h = String((req.headers && (req.headers["x-forwarded-host"] || req.headers.host)) || "").split(",")[0].trim().toLowerCase(); return "https://" + (HOSTS.includes(h) ? h : "joinder.mx"); };
const MP = "https://api.mercadopago.com";

async function mp(path, opt = {}) {
  const r = await fetch(MP + path, {
    ...opt,
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json", ...(opt.headers || {}) },
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("mp " + r.status + " " + (j.message || ""));
  return j;
}

// Si la clave es de PRUEBA (cuenta de prueba de Mercado Pago), no la usamos: la app se queda con los links mpago.la.
let REAL = null;
async function esReal() {
  if (!TOKEN) return false;
  if (TOKEN.startsWith("TEST-")) return false;
  if (REAL !== null) return REAL;
  try { const u = await mp("/users/me"); REAL = !((u.tags || []).includes("test_user")); } catch (e) { return false; }
  return REAL;
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const q = req.query || {};
  const real = await esReal();
  if ("estado" in q) return res.status(200).json({ listo: real, prueba: !!TOKEN && !real });
  if (!real && !q.pago) return res.status(503).json({ error: TOKEN ? "clave de prueba" : "sin clave" });
  if (!TOKEN) return res.status(503).json({ error: "sin clave" });
  try {
    if (q.monto) {
      const m = parseInt(q.monto, 10);
      if (!MONTOS.includes(m)) return res.status(400).json({ error: "monto" });
      const SITE = siteFor(req);
      const ref = "apoyo-" + m + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      const pref = await mp("/checkout/preferences", {
        method: "POST",
        headers: { "X-Idempotency-Key": ref },
        body: JSON.stringify({
          items: [{ id: "apoyo-" + m, title: "Apoyo voluntario a Joinder", description: "Un café para que la historia siga", category_id: "others", quantity: 1, currency_id: "MXN", unit_price: m }],
          back_urls: { success: SITE + "/?apoyo=ok", pending: SITE + "/?apoyo=pendiente", failure: SITE + "/?apoyo=no" },
          auto_return: "approved",
          external_reference: ref,
          statement_descriptor: "JOINDER",
          binary_mode: false,
        }),
      });
      return res.status(200).json({ url: pref.init_point });
    }
    if (q.pago) {
      const id = String(q.pago).replace(/\D/g, "");
      if (!id) return res.status(400).json({ error: "pago" });
      const p = await mp("/v1/payments/" + id);
      const nuestro = String(p.external_reference || "").startsWith("apoyo-");
      return res.status(200).json({ ok: nuestro && p.status === "approved", estado: nuestro ? p.status : "otro", monto: nuestro ? p.transaction_amount : null });
    }
    return res.status(400).json({ error: "falta parámetro" });
  } catch (e) {
    return res.status(502).json({ error: "mercado pago no respondió" });
  }
};
