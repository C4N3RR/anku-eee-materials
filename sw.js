const CACHE_NAME = 'anku-eee-shell-v73';
const PRECACHE_URLS = [
  './',
  './index.html',
  './eee1001-vize-atolyesi.html',
  './test.html',
  './404.html',
  './privacy.html',
  './site.webmanifest',
  './portal-admin.css?v=20261115-calendar-zoom',
  './portal-admin.js?v=20261231-snow',
  './portal-config.js',
  './portal-security.js?v=20261102-exam-calendar',
  './app.js?v=20270101-mobile-pdf',
  './portal-pdf-viewer.js?v=20270101-mobile-pdf',
  './portal-pdf-viewer.css?v=20270101-mobile-pdf',
  './portal-intro.js?v=4',
  './practice-questions.js?v=3',
  './practice-panel.js',
  './portal-brand.css?v=3',
  './portal-noel.js?v=20261203',
  './portal-noel.css?v=20261203',
  './assets/portal-noel.svg',
  './portal-snow.js?v=20270101-mobile-pdf',
  './portal-snow.css?v=20270101-mobile-pdf',
  './portal-snow-worker.js?v=20270101-scroll',
  './portal-favicon.svg',
  './assets/portal-icon-32.png',
  './assets/portal-icon-180.png',
  './testlogo/assets/brand/portal-original.png',
  './theme-init.js',
  './portal-language.js?v=20261101-language-spring',
  './portal-language.css?v=20261101-language-spring',
  './analytics-init.js',
  './privacy-controls.js?v=20261101-language-toggle',
  './not-found-controls.js?v=20261101-language-toggle',
  './calculus-study-data.js?v=20261031-i18n3',
  './assets/calendars/eee_1_sinif_ara_sinavlar.ics',
  './assets/calendars/eee_2_sinif_ara_sinavlar.ics',
  './assets/calendars/eee_3_sinif_ara_sinavlar.ics',
  './assets/calendars/eee_4_sinif_ara_sinavlar.ics',
  './assets/calendars/eee_tum_siniflar_ara_sinavlar.ics',
  './assets/vendor/tailwind.css',
  './assets/vendor/lucide.min.js',
  './assets/vendor/katex/katex.min.css',
  './assets/vendor/katex/katex.min.js',
  './assets/vendor/katex/auto-render.min.js',
  './favicon.svg',
  './assets/ankara-uni-logo.png',
  './assets/android-chrome-192x192.png',
  './assets/android-chrome-512x512.png',
  './assets/apple-touch-icon.png',
  './assets/link-icons/ptable.png',
  './assets/link-icons/eee-ankara.png',
  './assets/link-icons/wolframalpha.png',
  './assets/link-icons/youtube.png',
  './assets/link-icons/phet.png',
  './assets/link-icons/tdk.png',
  './assets/link-icons/lamar.png',
  './assets/link-icons/tuba.png',
  './assets/link-icons/dildernegi.png',
  './assets/link-icons/millikutuphane.png',
  './assets/link-icons/turkoloji.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key.startsWith('anku-eee-shell-') && key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Never intercept Google Drive API or analytics requests
  if (
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('googletagmanager.com') ||
    url.hostname.includes('google-analytics.com')
  ) {
    return;
  }

  // Network-first for HTML navigation so git pushes show up immediately when online
  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Stale-while-revalidate for same-origin static assets (logos, banners, icons)
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});
