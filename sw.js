// 離線快取：網頁本身先用快取、背景更新；Google 字型第一次載入後也存起來
const CACHE = 'phonics-v32';
const CORE = ['./', 'index.html', 'books/', 'books/index.html', 'books/kit.js', 'books/kit2.js', 'books/words.js', 'books/stories-6.js', 'books/stories-8.js', 'books/stories-11.js', 'books/stories-12.js', 'books/new-6.js', 'books/new-8.js', 'books/new-11.js', 'books/new-12.js', 'books/ham.js', 'books/boba-quest.js', 'books/boba-quest2.js', 'books/words_boba2.js', 'books/boba-quest3.js', 'books/words_boba3.js', 'books/boba-quest4.js', 'books/words_boba4.js', 'books/kit-fine.js', 'books/boba-recap.js', 'books/boba-quest5.js', 'books/words_boba5.js', 'books/kit-fine6.js', 'books/boba-quest6.js', 'books/words_boba6.js', 'books/boba-quest7.js', 'books/words_boba7.js', 'books/boba-quest8.js', 'books/words_boba8.js', 'books/boba-quest9.js', 'books/words_boba9.js', 'books/boba-quest10.js', 'books/words_boba10.js', 'books/boba-quest11.js', 'books/words_boba11.js', 'books/words_boba.js', 'books/biz.js', 'books/wisdom.js', 'books/xmas-6.js', 'books/xmas-8.js', 'books/xmas-11.js', 'books/xmas-12.js', 'books/quiz-more.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const ok = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!ok) return;
    if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    // 網路超過 1.5 秒沒回來就先用存好的版本（不會白畫面等很久），新版在背景存好
    const net = caches.open(CACHE).then(c => fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(req, r.clone()); return r; }));
    const saved = () => caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true }).then(h => h || c.match('index.html')));
    e.respondWith(new Promise(res => {
      let done = false; const give = r => { if (!done && r) { done = true; res(r); } };
      net.then(give).catch(async () => { give((await saved()) || Response.error()); });
      setTimeout(async () => { if (!done) give(await saved()); }, 1500);
    }));
    e.waitUntil(net.catch(() => {}));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: url.origin === location.origin });
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
