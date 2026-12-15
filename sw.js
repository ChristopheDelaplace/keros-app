// Le web et la PWA de mykeros sont retirés (15/12/2026). Ce service worker remplace l'ancien :
// il vide les caches, se désinscrit et recharge les pages ouvertes, pour que la PWA installée
// affiche la page d'accueil actuelle au lieu de l'ancienne application.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});
