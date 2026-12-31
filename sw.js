// إشعارات NC Store
self.addEventListener("push", e => e.waitUntil((async () => {
  let n = null;
  try {
    const s = await self.registration.pushManager.getSubscription();
    const r = await fetch("/api/push/latest", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ endpoint: s.endpoint }) });
    n = (await r.json()).note;
  } catch (x) {}
  await self.registration.showNotification(n ? n.title : "NC Store", { body: n ? n.body : "لديك إشعار جديد", icon: "/icon-192.png", badge: "/icon-192.png", dir: "rtl", lang: "ar", tag: n ? "nc-" + n.id : "nc" });
})()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => l.length ? l[0].focus() : clients.openWindow("/")));
});
