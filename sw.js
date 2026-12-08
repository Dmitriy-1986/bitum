const VERSION = 'v3';
const STATIC_CACHE = `bitum-static-${VERSION}`;
const PAGES_CACHE = `bitum-pages-${VERSION}`;
const MEDIA_CACHE = `bitum-media-${VERSION}`;

const MAX_PAGES = 80;
const MAX_MEDIA = 250;

// Расширенный каркас: основные страницы, разделы музыки/галереи/архива, стили, скрипты и обложки
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/about-us.html',
  '/music.html',
  '/gallery.html',
  '/archive.html',
  '/contacts.html',
  '/reviews.html',
  '/privacy.html',
  '/404.html',
  // Страницы альбомов и разделов музыки
  '/tishina-ne-spaset.html',
  '/zdes-net-nachala.html',
  '/ne-nazvannyy.html',
  '/ne-albomnyye.html',
  '/dip-povesti_i _rasskazy.html',
  '/Wasp-Kak-Eto-Dorogo.html',
  '/W-Yura_WasP_&_Max_BoyLook-MC_&_DJ_(EP).html',
  '/Wasp-Postskriptum.html',
  // Манифест и иконки PWA
  '/site.webmanifest',
  '/favicon.ico',
  '/favicon-16x16.png',
  '/favicon-32x32.png',
  '/apple-touch-icon.png',
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png',
  // Основные стили, шрифты и скрипты
  '/assets/css/style.css',
  '/assets/css/custom.css',
  '/assets/css/audio-player-style.css',
  '/assets/css/gallery-style.css',
  '/assets/css/grid-gallery.css',
  '/assets/css/archive-tabs.css',
  '/assets/css/blocks/header.css',
  '/assets/css/blocks/navigation.css',
  '/assets/css/blocks/footer.css',
  '/assets/css/blocks/breadcrumb.css',
  '/assets/css/blocks/back-to-top.css',
  '/assets/css/blocks/scroll-bar.css',
  '/assets/css/blocks/sharing-button.css',
  '/assets/css/blocks/music.css',
  '/assets/fonts/Montserrat/Montserrat-VariableFont_wght.ttf',
  '/assets/libs/jquery/jquery-3.6.4.min.js',
  '/assets/js/script.js',
  '/assets/js/header-navigation.js',
  '/assets/js/footer.js',
  '/assets/js/back-to-top.js',
  '/assets/js/scrollIndicator.js',
  // Логотипы, прелоадер, контакты и обложки альбомов
  '/assets/img/2-new-bitum-logotype.png',
  '/assets/img/new-bitum-logotype.png',
  '/assets/img/bitum-logo.jpg',
  '/assets/img/ajax-loader.gif',
  '/assets/img/icon-gmail.png',
  '/assets/img/bitum-feedback.jpg',
  '/assets/img/обложка-альбом-тишина-не-спасет.jpg',
  '/assets/img/обложка-здесь-нет-начала.jpg',
  '/assets/img/vse_chto_v_nashih_silah.jpg',
  '/assets/img/ne_albomnie.jpg',
  '/assets/img/DIP-povesti-i-raskazy.jpg',
  '/assets/img/wesp-cover-1.png',
  '/assets/img/wesp-cover-2.png',
  '/assets/img/wesp-cover-3.png'
];

function isPageAsset(pathname) {
  return pathname === '/' || pathname.endsWith('.html');
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(STATIC_CACHE),
      caches.open(PAGES_CACHE),
      caches.open(MEDIA_CACHE)
    ]).then(async ([staticCache, pagesCache, mediaCache]) => {
      await Promise.allSettled(
        PRECACHE_ASSETS.map(async (url) => {
          try {
            const response = await fetch(url, { cache: 'no-cache' });
            if (!response || !response.ok || response.status !== 200) return;

            const cleanPath = new URL(url, self.location.origin).pathname;
            if (isPageAsset(cleanPath)) {
              await pagesCache.put(cleanPath, response.clone());
            } else if (/\.(jpg|jpeg|png|gif|webp|svg|ico|bmp|mp3|wav|ogg|ttf|woff|woff2)$/i.test(cleanPath)) {
              await mediaCache.put(cleanPath, response.clone());
            } else {
              await staticCache.put(cleanPath, response.clone());
            }
          } catch (_) {
            // Отдельный файл не должен срывать установку Service Worker
          }
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const validCaches = [STATIC_CACHE, PAGES_CACHE, MEDIA_CACHE];

  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => !validCaches.includes(key))
          .map((key) => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;

  const removeCount = keys.length - maxEntries;
  for (let i = 0; i < removeCount; i++) {
    await cache.delete(keys[i]);
  }
}

function isMediaRequest(pathname) {
  return /\.(jpg|jpeg|png|gif|webp|svg|ico|bmp|mp3|wav|ogg|ttf|woff|woff2)$/i.test(pathname);
}

function isStaticAsset(pathname) {
  return /\.(css|js|json|webmanifest|xml|txt)$/i.test(pathname);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  // Манифест и сам Service Worker берем свежее из сети с откатом в кеш
  if (url.pathname === '/sw.js' || url.pathname === '/site.webmanifest') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(url.pathname, copy));
          }
          return response;
        })
        .catch(() => caches.match(url.pathname) || caches.match(request))
    );
    return;
  }

  // HTML-страницы: сеть -> кеш страницы (по пути или запросу) -> /404.html -> /index.html
  const isHtml =
    request.mode === 'navigate' ||
    request.headers.get('accept')?.includes('text/html') ||
    url.pathname.endsWith('.html');

  if (isHtml) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(PAGES_CACHE).then(async (cache) => {
              await cache.put(url.pathname, copy);
              await trimCache(PAGES_CACHE, MAX_PAGES);
            });
          }
          return response;
        })
        .catch(async () => {
          const pagesCache = await caches.open(PAGES_CACHE);
          const cached =
            (await pagesCache.match(url.pathname)) ||
            (await caches.match(request)) ||
            (await pagesCache.match('/404.html')) ||
            (await pagesCache.match('/index.html'));
          return cached || Response.error();
        })
    );
    return;
  }

  // Фото, обложки, галереи, аудио и шрифты: сначала кеш по пути, при промахе — сеть и кеш
  if (isMediaRequest(url.pathname)) {
    const cleanPath = url.pathname;

    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = (await cache.match(cleanPath)) || (await cache.match(request));
        if (cached) return cached;

        try {
          const response = await fetch(request);
          if (!response || response.status !== 200) {
            return response;
          }

          await cache.put(cleanPath, response.clone());
          await trimCache(MEDIA_CACHE, MAX_MEDIA);
          return response;
        } catch (_) {
          return (await cache.match(request)) || Response.error();
        }
      })
    );
    return;
  }

  // CSS / JS / остальные статические файлы: stale-while-revalidate
  if (isStaticAsset(url.pathname)) {
    const cleanPath = url.pathname;

    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = (await cache.match(cleanPath)) || (await cache.match(request));
        const networkFetch = fetch(request)
          .then(async (response) => {
            if (response && response.status === 200) {
              await cache.put(cleanPath, response.clone());
            }
            return response;
          })
          .catch(() => cached);

        return cached || networkFetch;
      })
    );
  }
});
