(function () {
  var s = document.currentScript;
  var swUrl = s ? new URL('sw.js', s.src).href : './sw.js';
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register(swUrl).catch(function () {}); });
  }
})();
