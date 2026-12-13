// Service worker: lưu sẵn ứng dụng để chạy ngoại tuyến, mở nhanh, tự làm mới ở nền.
// Khi sửa ứng dụng, đổi số phiên bản bên dưới để máy xóa bản cũ.
const CACHE = 'thoi-quen-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return; // phông chữ và tài nguyên ngoài: để trình duyệt tự xử lý
  e.respondWith((async () => {
    const hit = await caches.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
      return res;
    });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    try { return await net; }
    catch (err) { return r.mode === 'navigate' ? ((await caches.match('index.html')) || Response.error()) : Response.error(); }
  })());
});
