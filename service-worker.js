// Service Worker for Progressive Web App
const CACHE_NAME = 'portfolio-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/styles.css',
  '/script.js',
  '/manifest.json',
  '/src/App.js',
  '/src/index.js',
  '/src/styles/index.css',
  '/src/styles/Navigation.css',
  '/src/styles/Hero.css',
  '/src/styles/Portfolio.css',
  '/src/styles/Skills.css',
  '/src/styles/Contact.css',
  '/src/styles/About.css',
  '/src/styles/Footer.css',
  '/src/components/Navigation.js',
  '/src/components/Hero.js',
  '/src/components/About.js',
  '/src/components/Portfolio.js',
  '/src/components/Skills.js',
  '/src/components/Contact.js',
  '/src/components/Footer.js'
];

// Install event - cache all assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(URLS_TO_CACHE).catch(err => {
          console.log('Some files failed to cache:', err);
          // Don't fail if some files aren't available
          return Promise.resolve();
        });
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (cacheName !== CACHE_NAME) {
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch event - serve from cache, fall back to network
self.addEventListener('fetch', event => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // Skip external URLs
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version if available
        if (response) {
          return response;
        }

        // Otherwise fetch from network
        return fetch(event.request)
          .then(response => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type === 'error') {
              return response;
            }

            // Clone the response
            const responseToCache = response.clone();

            // Cache successful requests for CSS, JS, and images
            const url = event.request.url;
            if (url.includes('.css') || url.includes('.js') || url.includes('fonts.googleapis')) {
              caches.open(CACHE_NAME)
                .then(cache => {
                  cache.put(event.request, responseToCache);
                });
            }

            return response;
          })
          .catch(() => {
            // Return offline page or cached page if network fails
            return caches.match('/index.html')
              .then(response => response || new Response('Offline - please check your connection'));
          });
      })
  );
});

// Background sync for form submissions (optional)
self.addEventListener('sync', event => {
  if (event.tag === 'sync-portfolio') {
    event.waitUntil(
      // Sync logic would go here
      Promise.resolve()
    );
  }
});

// Push notification handler (optional)
self.addEventListener('push', event => {
  if (event.data) {
    const options = {
      body: event.data.text(),
      icon: '/manifest.json'
    };
    event.waitUntil(
      self.registration.showNotification('Zakaria Najih Portfolio', options)
    );
  }
});
