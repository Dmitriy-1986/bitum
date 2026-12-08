'use strict';

(() => {
  const shareUrl = encodeURIComponent(window.location.href);

  const btnShare = document.querySelector('#btnShare');
  if (btnShare) {
    btnShare.innerHTML = `<br><br>
      <h3>Поділитись сторінкою</h3>
      <ul class="share">
        <li class="social-btn">
          <a class="social-link" title="Facebook" href="https://www.facebook.com/sharer.php?u=${shareUrl}" target="_blank" rel="noopener noreferrer">
            <img class="icon-facebook" src="./assets/img/social-icon/facebook.svg" alt="Facebook">
          </a>
        </li>
        <li class="social-btn">
          <a class="social-link" title="Twitter" href="https://twitter.com/intent/tweet?text=${shareUrl}" target="_blank" rel="noopener noreferrer">
            <img class="icon-twitter" src="./assets/img/social-icon/twitter.svg" alt="Twitter">
          </a>
        </li>
        <li class="social-btn">
          <a class="social-link" title="Telegram" href="https://telegram.me/share/url?url=${shareUrl}" target="_blank" rel="noopener noreferrer">
            <img class="icon-telegram" src="./assets/img/social-icon/telegram.svg" alt="Telegram">
          </a>
        </li>
        <li class="social-btn">
          <a class="social-link" title="WhatsApp" href="https://api.whatsapp.com/send?text=${shareUrl}" target="_blank" rel="noopener noreferrer">
            <img class="icon-whatsapp" src="./assets/img/social-icon/whatsapp.svg" alt="WhatsApp">
          </a>
        </li>
        <li class="social-btn">
          <a class="social-link" title="Viber" href="viber://forward?text=${shareUrl}">
            <img class="icon-viber" src="./assets/img/social-icon/viber.svg" alt="Viber">
          </a>
        </li>
      </ul>
      <div id="footerSitemap" class="footer-sitemap">
        <a class="footer-sitemap-link" href="./sitemap.html">Карта сайту</a>
      </div>
    `;
  }

  const footerContent = document.querySelector('#footerContent');
  if (footerContent) {
    footerContent.innerHTML = `
      Бітум
      <a href="mailto:bitum2003@gmail.com" title="Gmail">
        <img src="./assets/img/icon-gmail.png" alt="Gmail" class="img-gmail">
      </a><br>
      Copyright &copy; ${new Date().getFullYear()}
    `;
  }

  let deferredPrompt = null;

  function isStandaloneApp() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches ||
      window.navigator.standalone === true
    );
  }

  function getInstallButton() {
    return document.querySelector('#pwaInstallBtn');
  }

  function setInstallVisibility(visible) {
    const btn = getInstallButton();
    const wrap = btn?.closest('.pwa-install-wrap');

    if (isStandaloneApp()) {
      visible = false;
    }

    if (btn) {
      btn.hidden = !visible;
      btn.style.display = visible ? '' : 'none';
    }
    if (wrap) {
      wrap.hidden = !visible;
      wrap.style.display = visible ? '' : 'none';
    }
  }

  function mountInstallButton() {
    if (isStandaloneApp()) {
      setInstallVisibility(false);
      return;
    }

    if (getInstallButton()) return;

    const btnShareEl = document.querySelector('#btnShare');
    const container =
      btnShareEl?.parentElement ||
      document.querySelector('footer .col') ||
      document.querySelector('footer');
    if (!container) return;

    const wrap = document.createElement('div');
    wrap.className = 'pwa-install-wrap pwa-install-wrap--top';
    wrap.hidden = true;
    wrap.style.display = 'none';

    const btn = document.createElement('button');
    btn.id = 'pwaInstallBtn';
    btn.type = 'button';
    btn.className = 'pwa-install-btn';
    btn.hidden = true;
    btn.style.display = 'none';
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3v12"></path>
        <path d="m7 10 5 5 5-5"></path>
        <path d="M5 21h14"></path>
      </svg>
      <span>Web-додаток</span>
    `;

    btn.addEventListener('click', async () => {
      if (!deferredPrompt) return;

      btn.disabled = true;
      deferredPrompt.prompt();

      try {
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          console.log('PWA встановлено');
          deferredPrompt = null;
          setInstallVisibility(false);
        } else {
          btn.disabled = false;
        }
      } catch (_) {
        deferredPrompt = null;
        setInstallVisibility(false);
        btn.disabled = false;
      }
    });

    wrap.appendChild(btn);

    if (btnShareEl && btnShareEl.parentElement === container) {
      container.insertBefore(wrap, btnShareEl);
    } else {
      container.prepend(wrap);
    }

    if (deferredPrompt) {
      setInstallVisibility(true);
    }
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();

    if (isStandaloneApp()) {
      deferredPrompt = null;
      setInstallVisibility(false);
      return;
    }

    deferredPrompt = event;
    mountInstallButton();
    setInstallVisibility(true);
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    setInstallVisibility(false);
  });

  // Если режим отображения окна изменился на standalone на лету
  const standaloneMedia = window.matchMedia('(display-mode: standalone)');
  if (standaloneMedia.addEventListener) {
    standaloneMedia.addEventListener('change', (e) => {
      if (e.matches) {
        deferredPrompt = null;
        setInstallVisibility(false);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountInstallButton);
  } else {
    mountInstallButton();
  }
})();
