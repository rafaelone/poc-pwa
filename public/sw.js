// Service Worker para PWA - Versão com caching robusto
const CACHE_NAME = 'pwa-apple-poc-v1';
const RUNTIME_CACHE = 'pwa-runtime-v1';

// Recursos essenciais para cachear na instalação
const PRECACHE_URLS = [
  '/',
  '/manifest.json',
  '/icon-192x192.png',
  '/icon-512x512.png',
];

// Install - cacheia recursos essenciais
self.addEventListener('install', (event) => {
  console.log('[SW] Install event');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Pre-caching essential resources');
        return cache.addAll(PRECACHE_URLS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate - limpa caches antigos
self.addEventListener('activate', (event) => {
  console.log('[SW] Activate event');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
            console.log('[SW] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch - Estratégia Network First com fallback para cache
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignora requisições que não são do mesmo origin
  if (url.origin !== location.origin) {
    return;
  }

  // Para HTML, sempre tenta rede primeiro
  if (request.headers.get('accept').includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Clona e cacheia a resposta
          const responseToCache = response.clone();
          caches.open(RUNTIME_CACHE)
            .then((cache) => cache.put(request, responseToCache));
          return response;
        })
        .catch(() => {
          // Se falhar, tenta buscar do cache
          return caches.match(request)
            .then((cachedResponse) => {
              return cachedResponse || caches.match('/');
            });
        })
    );
    return;
  }

  // Para outros recursos (CSS, JS, imagens)
  event.respondWith(
    caches.match(request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          // Encontrou no cache, retorna mas atualiza em background
          fetch(request)
            .then((response) => {
              if (response && response.status === 200) {
                caches.open(RUNTIME_CACHE)
                  .then((cache) => cache.put(request, response.clone()));
              }
            })
            .catch(() => { }); // Ignora erros de atualização em background

          return cachedResponse;
        }

        // Não está no cache, busca da rede
        return fetch(request)
          .then((response) => {
            if (!response || response.status !== 200) {
              return response;
            }

            // Cacheia para uso futuro
            const responseToCache = response.clone();
            caches.open(RUNTIME_CACHE)
              .then((cache) => cache.put(request, responseToCache));

            return response;
          });
      })
  );
});

// Mensagens do cliente (opcional, para debug)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

console.log('[SW] Service Worker loaded successfully');
