/* Keeps a copy of the page, fonts and photos so the screen reopens offline.
   Network first, so updates still show. Videos are saved by index.html. */
var CACHE = 'expo-page';

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){
    return c.addAll(['./',
      'fonts/space-grotesk-latin-400-normal.woff2',
      'fonts/space-grotesk-latin-700-normal.woff2',
      'fonts/noto-sans-tamil-tamil-400-normal.woff2',
      'fonts/noto-sans-tamil-tamil-700-normal.woff2']);
  }));
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if(/\.(mp4|webm|mov)$/i.test(new URL(req.url).pathname)) return;
  e.respondWith(fetch(req).then(function(res){
    if(res.ok){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(req, copy); });
    }
    return res;
  }).catch(function(){
    return caches.match(req).then(function(hit){ return hit || Response.error(); });
  }));
});
