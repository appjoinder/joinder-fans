// Service worker de Joinder: solo recibe los avisos push. No guarda nada en caché.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title || "AFA te guarda una sorpresa 💙", {
    body: d.body || "Hay una pieza nueva. Métete a descubrirla.",
    icon: "icon-192.png",
    badge: "favicon.png",
    tag: "afa-sorpresa",          // un aviso nuevo reemplaza al anterior
    renotify: true,
    data: { url: d.url || "./?sorpresa" },
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((ws) => {
    for (const w of ws) if (w.url.startsWith(self.registration.scope) && "focus" in w) return w.focus();
    return self.clients.openWindow(url);
  }));
});
