// Replaces the old offline helper at /mealquest-app/: it removes itself and its saved
// copies, then reloads open pages so they reach the redirect to /grocery-guild/.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
  })());
});
