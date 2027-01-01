self.addEventListener("push", event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_) {}
  event.waitUntil(self.registration.showNotification(data.title || "AlitaBlog", {
    body: data.body || "A fresh story is waiting on AlitaBlog.",
    icon: "/favicon.svg",
    badge: "/favicon.svg",
    data: { url: data.url || "https://alitablog.name.ng/" },
    vibrate: [120, 60, 120],
    tag: "alitablog-new-story",
    renotify: true
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "/", self.location.origin).href;
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    const existing = list.find(client => new URL(client.url).origin === self.location.origin);
    if (existing) { existing.navigate(target); return existing.focus(); }
    return clients.openWindow(target);
  }));
});