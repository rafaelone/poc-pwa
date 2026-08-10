// TaskFlow Service Worker - Versão 1.0
const CACHE_VERSION = 'taskflow-v1.0.0';
const CACHE_NAME = `${CACHE_VERSION}-static`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;
const DATA_CACHE = `${CACHE_VERSION}-data`;

// Recursos essenciais para funcionamento offline
const PRECACHE_URLS = [
  '/',
  '/estatisticas',
  '/sobre',
  '/manifest.json',
  '/icon-192x192.png',
  '/icon-512x512.png',
  '/icon-1024x1024.png',
  '/apple-touch-icon.png',
  '/favicon-32x32.png',
];

// === INSTALL EVENT ===
// Cacheia recursos essenciais quando o SW é instalado
self.addEventListener('install', (event) => {
  console.log('📦 [TaskFlow SW] Instalando e cacheando recursos...');

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('✅ [TaskFlow SW] Cache criado, adicionando recursos');
        return cache.addAll(PRECACHE_URLS.map(url => new Request(url, { cache: 'reload' })));
      })
      .then(() => {
        console.log('✅ [TaskFlow SW] Recursos cacheados com sucesso');
        return self.skipWaiting(); // Ativa imediatamente
      })
      .catch((error) => {
        console.error('❌ [TaskFlow SW] Erro ao cachear recursos:', error);
      })
  );
});

// === ACTIVATE EVENT ===
// Limpa caches antigos e assume controle
self.addEventListener('activate', (event) => {
  console.log('🔄 [TaskFlow SW] Ativando...');

  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((cacheName) => {
              // Remove caches antigos que não são da versão atual
              return cacheName.startsWith('taskflow-') &&
                !cacheName.startsWith(CACHE_VERSION);
            })
            .map((cacheName) => {
              console.log('🗑️  [TaskFlow SW] Removendo cache antigo:', cacheName);
              return caches.delete(cacheName);
            })
        );
      })
      .then(() => {
        console.log('✅ [TaskFlow SW] Ativado e assumindo controle');
        return self.clients.claim(); // Assume controle de todas as páginas
      })
  );
});

// === FETCH EVENT ===
// Intercepta requisições e serve do cache quando possível
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignora requisições de outros domínios
  if (url.origin !== location.origin) {
    return;
  }

  // Ignora requisições de chrome-extension e outras não-http
  if (!url.protocol.startsWith('http')) {
    return;
  }

  // === ESTRATÉGIA PARA PÁGINAS HTML ===
  if (request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Sucesso na rede - cacheia e retorna
          if (response && response.status === 200) {
            const responseToCache = response.clone();
            caches.open(RUNTIME_CACHE)
              .then((cache) => cache.put(request, responseToCache))
              .catch((err) => console.warn('⚠️  [TaskFlow SW] Erro ao cachear HTML:', err));
          }
          return response;
        })
        .catch(() => {
          // Falha na rede - busca do cache
          console.log('📴 [TaskFlow SW] Offline - servindo do cache:', url.pathname);
          return caches.match(request)
            .then((cachedResponse) => {
              if (cachedResponse) {
                return cachedResponse;
              }
              // Se não encontrou a página específica, tenta a home
              return caches.match('/');
            });
        })
    );
    return;
  }

  // === ESTRATÉGIA PARA API/DATA ===
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const responseToCache = response.clone();
            caches.open(DATA_CACHE)
              .then((cache) => cache.put(request, responseToCache));
          }
          return response;
        })
        .catch(() => {
          // Tenta servir do cache se offline
          return caches.match(request);
        })
    );
    return;
  }

  // === ESTRATÉGIA PARA ASSETS (CSS, JS, Imagens) ===
  // Cache First - serve do cache se disponível, senão busca da rede
  event.respondWith(
    caches.match(request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          // Encontrado no cache - retorna imediatamente
          // Atualiza em background (stale-while-revalidate)
          fetch(request)
            .then((response) => {
              if (response && response.status === 200) {
                caches.open(RUNTIME_CACHE)
                  .then((cache) => cache.put(request, response.clone()));
              }
            })
            .catch(() => { }); // Ignora erros de atualização

          return cachedResponse;
        }

        // Não está no cache - busca da rede
        return fetch(request)
          .then((response) => {
            if (!response || response.status !== 200 || response.type === 'error') {
              return response;
            }

            // Cacheia para uso futuro
            const responseToCache = response.clone();
            caches.open(RUNTIME_CACHE)
              .then((cache) => cache.put(request, responseToCache))
              .catch((err) => console.warn('⚠️  [TaskFlow SW] Erro ao cachear asset:', err));

            return response;
          })
          .catch((error) => {
            console.error('❌ [TaskFlow SW] Erro ao buscar recurso:', url.pathname, error);
            throw error;
          });
      })
  );
});

// === MESSAGE EVENT ===
// Permite comunicação com o cliente
self.addEventListener('message', (event) => {
  console.log('💬 [TaskFlow SW] Mensagem recebida:', event.data);

  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }

  if (event.data && event.data.type === 'CACHE_STATS') {
    caches.keys().then((cacheNames) => {
      const stats = {
        caches: cacheNames.length,
        version: CACHE_VERSION,
      };
      event.ports[0].postMessage(stats);
    });
  }
});

console.log('✅ [TaskFlow SW] Service Worker carregado - Versão', CACHE_VERSION);
