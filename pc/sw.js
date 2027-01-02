// Simpan kulit app sahaja (html, js, css, huruf, logo) supaya Gallery boleh dibuka tanpa internet. Gambar dan data tak disimpan di sini.
const SIMPAN = 'kulit-4f38aed3df', FAIL = ["./","./assets/index-BvM0xYII.js","./assets/index-DC3s2Dfr.css","./assets/logo-ClXXbTcd.png","./assets/plus-jakarta-sans-latin-wght-normal-Bt7XTwU7.woff2","./ikon-180.png","./manifest.webmanifest"]
self.addEventListener('install', (e) => { e.waitUntil(caches.open(SIMPAN).then((c) => c.addAll(FAIL.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith('kulit-') && k !== SIMPAN).map((k) => caches.delete(k)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url)
  if (q.method !== 'GET' || u.origin !== location.origin) return
  const lama = () => caches.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true })
  if (q.mode !== 'navigate') return e.respondWith(lama().then((r) => r || fetch(q)))
  // Page: ambil yang baru dulu. Talian lemah lebih 4 saat, buka yang tersimpan.
  e.respondWith(new Promise((ok, no) => {
    const j = setTimeout(() => lama().then((r) => r && ok(r)), 4000)
    fetch(q).then((r) => { clearTimeout(j); ok(r) }, (x) => { clearTimeout(j); lama().then((r) => (r ? ok(r) : no(x))) })
  }))
})
