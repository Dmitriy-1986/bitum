console.log('Творче об\'єднання Бітум');

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.error('Помилка реєстрації Service Worker:', error);
    });
  });
}
