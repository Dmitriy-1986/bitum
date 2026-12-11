const VERSION = 'v5';
const STATIC_CACHE = `bitum-static-${VERSION}`;
const PAGES_CACHE = `bitum-pages-${VERSION}`;
const MEDIA_CACHE = `bitum-media-${VERSION}`;

const MAX_PAGES = 120;
const MAX_MEDIA = 500;

// Максимальный каркас проекта: все HTML-страницы, стили, скрипты, библиотеки и ключевые изображения
const PRECACHE_ASSETS = [
  // Главные и служебные страницы
  '/',
  '/index.html',
  '/about-us.html',
  '/music.html',
  '/gallery.html',
  '/archive.html',
  '/sitemap.html',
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

  // Категории архива, фото и видео
  '/katehoriia-afishy.html',
  '/katehoriia-hramoty.html',
  '/katehoriia-photo.html',
  '/katehoriia-presy.html',
  '/katehoriia-video.html',
  '/saund-z-tsentru-ukrainy.html',

  // Страницы фотосессий, выступлений и скриншотов
  '/berdiansk_vodokrut_2006_2007.html',
  '/berdiansk_vodokrut_2006_screenshot.html',
  '/berdiansk_vodokrut_2007_screenshot.html',
  '/den_molodi_olexandriya_2004.html',
  '/fotosessiya_oneal_max_dnipro_25_08_2009.html',
  '/inshy_vistupi.html',
  '/kharkiv_club_fort.html',
  '/kharkiv_studio_b_w_2006.html',
  '/nam_2_roki_olexandriya_12_08_2005.html',
  '/na_radio_2005.html',
  '/neoficiyni_foto.html',
  '/obkladinki_postery_inshe.html',
  '/persha_fotosesiya_bitum_2004.html',
  '/pershiy_rap_fest_v_olexandrii_2004.html',
  '/poltavskiy_shlyah-poltava_2006.html',
  '/represent_dneprodzerzhinsk_2007.html',
  '/studvesna_dnipro_diit_2005.html',
  '/vistup_v_clubi_olexandriya_2004.html',

  // Манифест и иконки PWA
  '/site.webmanifest',
  '/favicon.ico',
  '/favicon-16x16.png',
  '/favicon-32x32.png',
  '/apple-touch-icon.png',
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png',

  // Все CSS-файлы и блоки
  '/assets/css/style.css',
  '/assets/css/custom.css',
  '/assets/css/about-us.css',
  '/assets/css/archive-tabs.css',
  '/assets/css/audio-player-style.css',
  '/assets/css/burger-menu.css',
  '/assets/css/gallery-style.css',
  '/assets/css/grid-gallery.css',
  '/assets/css/blocks/alert-content.css',
  '/assets/css/blocks/back-to-top.css',
  '/assets/css/blocks/breadcrumb.css',
  '/assets/css/blocks/contacts.css',
  '/assets/css/blocks/footer.css',
  '/assets/css/blocks/header.css',
  '/assets/css/blocks/header-home-image.css',
  '/assets/css/blocks/login-archive.css',
  '/assets/css/blocks/music.css',
  '/assets/css/blocks/navigation.css',
  '/assets/css/blocks/scroll-bar.css',
  '/assets/css/blocks/scroll-down.css',
  '/assets/css/blocks/sharing-button.css',

  // Шрифты
  '/assets/fonts/Montserrat/Montserrat-VariableFont_wght.ttf',

  // Библиотеки
  '/assets/libs/jquery/jquery-3.6.4.min.js',
  '/assets/libs/AOS/aos.css',
  '/assets/libs/AOS/aos.js',
  '/assets/libs/fancybox/jquery.fancybox.min.css',
  '/assets/libs/fancybox/jquery.fancybox.min.js',
  '/assets/libs/MD5/md5.js',
  '/assets/libs/OwlCarousel/owl.carousel.min.css',
  '/assets/libs/OwlCarousel/owl.theme.default.min.css',
  '/assets/libs/OwlCarousel/owl.carousel.min.js',
  '/assets/libs/parallax-js/parallax.js',

  // Скрипты страниц, разделов и альбомов
  '/assets/js/script.js',
  '/assets/js/aos-settings.js',
  '/assets/js/archive.js',
  '/assets/js/archive-tabs.js',
  '/assets/js/back-to-top.js',
  '/assets/js/contacts.js',
  '/assets/js/dip-povesti_i _rasskazy.js',
  '/assets/js/footer.js',
  '/assets/js/grid-gallery.min.js',
  '/assets/js/header-navigation.js',
  '/assets/js/home-main.js',
  '/assets/js/login.js',
  '/assets/js/ne-albomnyye.js',
  '/assets/js/ne-nazvannyy.js',
  '/assets/js/scrollDown.js',
  '/assets/js/scrollIndicator.js',
  '/assets/js/tishina-ne-spaset.js',
  '/assets/js/Wasp-Kak-Eto-Dorogo.js',
  '/assets/js/Wasp-Postskriptum.js',
  '/assets/js/W-Yura_WasP_&_Max_BoyLook-MC_&_DJ_(EP).js',
  '/assets/js/zdes-net-nachala.js',

  // Логотипы, прелоадер, главная, контакты, обложки и карточки
  '/assets/img/2-new-bitum-logotype.png',
  '/assets/img/new-bitum-logotype.png',
  '/assets/img/bitum-logo.jpg',
  '/assets/img/bitum-img.jpg',
  '/assets/img/404.jpg',
  '/assets/img/ajax-loader.gif',
  '/assets/img/preloader.gif',
  '/assets/img/back-to-top.png',
  '/assets/img/icon-gmail.png',
  '/assets/img/bitum-feedback.jpg',
  '/assets/img/bitum-feedback.png',
  '/assets/img/feedback.jpg',
  '/assets/img/home-about-us.jpg',
  '/assets/img/home-archive.jpg',
  '/assets/img/home-music.jpg',
  '/assets/img/home-photo.jpg',
  '/assets/img/photo-gallery.jpg',
  '/assets/img/map-Olexandriya.png',
  '/assets/img/mapsOlexandriyaLand.png',
  '/assets/img/stop-war-in-ukraine.png',
  '/assets/img/обложка-альбом-тишина-не-спасет.jpg',
  '/assets/img/обложка-здесь-нет-начала.jpg',
  '/assets/img/vse_chto_v_nashih_silah.jpg',
  '/assets/img/ne_albomnie.jpg',
  '/assets/img/DIP-povesti-i-raskazy.jpg',
  '/assets/img/wesp-cover-1.png',
  '/assets/img/wesp-cover-2.png',
  '/assets/img/wesp-cover-3.png',
  '/assets/img/бит-уставших-молчать.jpg',
  '/assets/img/обложка-не-названный.jpg',
  '/assets/img/обложка-тишина-не-спасет.jpg',
  '/assets/img/обложка-тишина-не-спасет2.jpg',
  '/assets/img/cards-list.jpg',
  '/assets/img/cards-table.jpg',
  '/assets/img/NR.png',
  '/assets/img/cards/D.png',
  '/assets/img/cards/Dima-card.png',
  '/assets/img/cards/Dima84.jpg',
  '/assets/img/cards/Dima86.jpg',
  '/assets/img/cards/DovgalDima-card.png',
  '/assets/img/cards/Maxym-card.png',
  '/assets/img/cards/Oneal-2025.png',
  '/assets/img/cards/Oneal-card.png',
  '/assets/img/cards/V.png',
  '/assets/img/cards/Vlad.jpg',
  '/assets/img/cards/Yura-card.png',
  '/assets/img/graffiti-cards/DIP.jpg',
  '/assets/img/graffiti-cards/DMA.jpg',
  '/assets/img/graffiti-cards/NR.jpg',
  '/assets/img/graffiti-cards/ONEAL.jpg',
  '/assets/img/graffiti-cards/VLAD.jpg',
  '/assets/img/graffiti-cards/WASP.jpg',
  '/assets/img/social-icon/email.svg',
  '/assets/img/social-icon/facebook.svg',
  '/assets/img/social-icon/facebook-messenger.svg',
  '/assets/img/social-icon/share.svg',
  '/assets/img/social-icon/skype.svg',
  '/assets/img/social-icon/telegram.svg',
  '/assets/img/social-icon/twitter.svg',
  '/assets/img/social-icon/viber.svg',
  '/assets/img/social-icon/whatsapp.svg'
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
