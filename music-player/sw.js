// 저장해 둔 앱 파일로 바로 열고, 인터넷이 되면 뒤에서 새 파일을 받아 다음 실행 때 쓴다.
// 아이콘이나 manifest를 바꾸면 번호를 올림. 이 파일이 바뀌어야 설치된 앱이 새 파일을 다시 받음: 2
const CACHE = 'music-player';
const FILES = ['./', 'manifest.webmanifest', 'icon.png', 'favicon.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  const fresh = fetch(e.request).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});
