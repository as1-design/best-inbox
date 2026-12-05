// Best Inbox service worker.
// Change CACHE every time you upload new files, or phones keep the old version.
const CACHE = 'best-inbox-v0.2.0';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

// Things shared from other Android apps arrive here (see share_target in manifest.json).
// They are put in IndexedDB, and the app turns them into inbox items when it opens.
function openDB(){
  return new Promise((res, rej) => {
    const r = indexedDB.open('best-inbox', 1);
    r.onupgradeneeded = () => { const d = r.result;
      if (!d.objectStoreNames.contains('photos')) d.createObjectStore('photos');
      if (!d.objectStoreNames.contains('shares')) d.createObjectStore('shares', { keyPath:'id' }); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function keepShare(request){
  try {
    const fd = await request.formData();
    const files = fd.getAll('photos').filter(f => f && typeof f === 'object' && f.size > 0 && /^image\//.test(f.type)).slice(0, 10);
    const share = { id:'s' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      title:String(fd.get('title') || '').slice(0, 300), text:String(fd.get('text') || '').slice(0, 4000), url:String(fd.get('url') || '').slice(0, 2000), files };
    const db = await openDB();
    await new Promise((res, rej) => { const t = db.transaction('shares', 'readwrite'); t.objectStore('shares').put(share); t.oncomplete = res; t.onerror = () => rej(t.error); });
  } catch(e){}
  return Response.redirect('./?shared=1', 303);
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method === 'POST' && url.origin === location.origin && url.pathname.endsWith('/share-target')){ e.respondWith(keepShare(e.request)); return; }
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // GitHub sync goes straight to the network
  e.respondWith(caches.match(e.request, { ignoreSearch:true }).then(r => r || fetch(e.request)));
});
