// Network-only: never cache financial records or authentication responses.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => { if(event.request.mode === 'navigate' && new URL(event.request.url).origin === self.location.origin) event.respondWith(fetch(event.request, {cache:"no-store"}).catch(() => new Response('<html lang="ar" dir="rtl"><meta charset="utf-8"><h2>يرجى الاتصال بالإنترنت ثم إعادة فتح النظام.</h2></html>', {headers:{'Content-Type':'text/html; charset=utf-8'},status:503}))); });

// V49
