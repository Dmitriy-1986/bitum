const VERSION = 'v2';
const STATIC_CACHE = `bitum-static-${VERSION}`;
const PAGES_CACHE = `bitum-pages-${VERSION}`;
const MEDIA_CACHE = `bitum-media-${VERSION}`;

const MAX_PAGES = 60;
const MAX_MEDIA = 180;

// Базовый каркас сайта для мгновенного запуска и базового офлайна
const CORE_ASSETS = [
    '/',
    '/index.html',
    '/about-us.html',
    '/music.html',
    '/gallery.html',
    '/archive.html',
    '/contacts.html',
    '/reviews.html',
    '/404.html',
    '/site.webmanifest',
    '/favicon.ico',
    '/favicon-16x16.png',
    '/favicon-32x32.png',
    '/apple-touch-icon.png',
    '/android-chrome-192x192.png',
    '/android-chrome-512x512.png',
    '/assets/css/style.css',
    '/assets/css/custom.css',
    '/assets/css/blocks/header.css',
    '/assets/css/blocks/navigation.css',
    '/assets/css/blocks/footer.css',
    '/assets/css/blocks/breadcrumb.css',
    '/assets/css/blocks/back-to-top.css',
    '/assets/css/blocks/scroll-bar.css',
    '/assets/css/blocks/sharing-button.css',
    '/assets/fonts/Montserrat/Montserrat-VariableFont_wght.ttf',
    '/assets/libs/jquery/jquery-3.6.4.min.js',
    '/assets/js/script.js',
    '/assets/js/header-navigation.js',
    '/assets/js/footer.js',
    '/assets/js/back-to-top.js',
    '/assets/js/scrollIndicator.js',
    '/assets/img/2-new-bitum-logotype.png',
    '/assets/img/new-bitum-logotype.png',
    '/assets/img/bitum-logo.jpg',
    '/assets/img/ajax-loader.gif',
    // Картинки для страницы «Контакти»
    '/assets/img/icon-gmail.png',
    '/assets/img/bitum-feedback.jpg',
    // Обложки альбомов со страницы «Музика»
    '/assets/img/обложка-альбом-тишина-не-спасет.jpg',
    '/assets/img/обложка-здесь-нет-начала.jpg',
    '/assets/img/vse_chto_v_nashih_silah.jpg',
    '/assets/img/ne_albomnie.jpg',
    '/assets/img/DIP-povesti-i-raskazy.jpg',
    '/assets/img/wesp-cover-1.png',
    '/assets/img/wesp-cover-2.png',
    '/assets/img/wesp-cover-3.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(STATIC_CACHE).then(async (cache) => {
            // Кешируем по одному, чтобы один отсутствующий файл не сорвал установку SW
            await Promise.allSettled(
                CORE_ASSETS.map((asset) => cache.add(asset))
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

    // Чужие домены (Google Maps, Google OAuth, Apps Script и т.д.) не перехватываем
    if (url.origin !== self.location.origin) {
        return;
    }

    // Манифест и сам Service Worker всегда берем свежее из сети с откатом в кеш
    if (url.pathname === '/sw.js' || url.pathname === '/site.webmanifest') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    if (response && response.status === 200) {
                        const copy = response.clone();
                        caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() => caches.match(request))
        );
        return;
    }

    // HTML-страницы: сеть -> кеш страницы -> /404.html -> /index.html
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
                        caches.open(PAGES_CACHE).then((cache) => {
                            cache.put(request, copy);
                            trimCache(PAGES_CACHE, MAX_PAGES);
                        });
                    }
                    return response;
                })
                .catch(async () => {
                    const cached = await caches.match(request);
                    if (cached) return cached;
                    return (await caches.match('/404.html')) || (await caches.match('/index.html'));
                })
        );
        return;
    }

    // Фото, скриншоты, аудио, шрифты: сначала кеш, при промахе — сеть и кеш с лимитом
    if (isMediaRequest(url.pathname)) {
        event.respondWith(
            caches.match(request).then((cached) => {
                if (cached) return cached;

                return fetch(request).then((response) => {
                    // 206 (байтовые диапазоны аудио) и ошибки не кешируем
                    if (!response || response.status !== 200) {
                        return response;
                    }

                    const copy = response.clone();
                    caches.open(MEDIA_CACHE).then((cache) => {
                        cache.put(request, copy);
                        trimCache(MEDIA_CACHE, MAX_MEDIA);
                    });

                    return response;
                });
            })
        );
        return;
    }

    // Остальные CSS / JS / JSON: stale-while-revalidate (быстро из кеша + обновление в фоне)
    if (isStaticAsset(url.pathname)) {
        event.respondWith(
            caches.match(request).then((cached) => {
                const networkFetch = fetch(request)
                    .then((response) => {
                        if (response && response.status === 200) {
                            const copy = response.clone();
                            caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy));
                        }
                        return response;
                    })
                    .catch(() => cached);

                return cached || networkFetch;
            })
        );
    }
});
