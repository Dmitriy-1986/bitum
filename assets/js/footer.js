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

  function getInstallButton() {
    return document.querySelector('#pwaInstallBtn');
  }

  function mountInstallButton() {
    if (getInstallButton()) return;

    const btnShareEl = document.querySelector('#btnShare');
    const container =
      btnShareEl?.parentElement ||
      document.querySelector('footer .col') ||
      document.querySelector('footer');
    if (!container) return;

    const wrap = document.createElement('div');
    wrap.className = 'pwa-install-wrap pwa-install-wrap--top';

    const btn = document.createElement('button');
    btn.id = 'pwaInstallBtn';
    btn.type = 'button';
    btn.className = 'pwa-install-btn';
    btn.hidden = true;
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
        }
      } finally {
        deferredPrompt = null;
        btn.hidden = true;
        btn.disabled = false;
      }
    });

    wrap.appendChild(btn);

    if (btnShareEl && btnShareEl.parentElement === container) {
      container.insertBefore(wrap, btnShareEl);
    } else {
      container.prepend(wrap);
    }
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;

    mountInstallButton();
    const btn = getInstallButton();
    if (btn) btn.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    const btn = getInstallButton();
    if (btn) btn.hidden = true;
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountInstallButton);
  } else {
    mountInstallButton();
  }
})();
