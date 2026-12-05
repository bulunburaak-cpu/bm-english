/* Service worker kaydı: oyunun internetsiz de açılmasını sağlar.
   Dosya doğrudan (file://) açıldığında service worker çalışmaz; oyun yine de normal açılır. */
(function(){
  if(!('serviceWorker' in navigator)||!/^https?:$/.test(location.protocol))return;
  window.addEventListener('load',function(){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  });
})();
