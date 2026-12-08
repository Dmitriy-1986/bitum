console.log('Творче об\'єднання Бітум');

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.error('Ошибка регистрации Service Worker:', error);
    });
  });
}
