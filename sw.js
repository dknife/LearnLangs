// LearnLangs 서비스 워커 (PWA 오프라인 지원)
// - 앱 코드(html/js/css)와 데이터 JSON: 네트워크 우선, 실패하거나 느리면 캐시 (업데이트가 바로 반영되도록)
// - 음성(mp3)·이미지: 캐시 우선, 없으면 받아서 캐시에 저장 (한 번 들은 문장은 오프라인에서도 재생)
// - <audio>의 Range 요청은 캐시된 파일을 잘라 206으로 응답 (Safari는 206이 아니면 재생하지 않음)
// - "이 언어 전체 내려받기"는 app.js(Offline)가 같은 캐시 이름(ll-data / ll-media)에 직접 저장
// VERSION은 배포 시 deploy.yml이 타임스탬프로 바꿈 → 새 서비스 워커가 설치되며 앱 코드 캐시 갱신
const VERSION = '__VERSION__';
const SHELL_CACHE = `ll-shell-${VERSION}`;
const DATA_CACHE = 'll-data';
const MEDIA_CACHE = 'll-media';
const FONT_CACHE = 'll-fonts';
const NETWORK_TIMEOUT_MS = 4000;

const SHELL_FILES = [
  './', 'index.html', 'app.js', 'grammar-data.js', 'style.css', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'images/Louis.png', 'images/Harry.jpg',
];
// 첫 화면(언어 선택)이 오프라인에서도 열리도록 언어별 meta.json도 미리 저장
const LANG_CODES = ['zh', 'es', 'ja', 'fr', 'la', 'vi', 'ar'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await Promise.all(SHELL_FILES.map(async f => {
      try {
        const res = await fetch(new Request(f, { cache: 'reload' }));
        if (res.ok) await cache.put(stripSearch(new URL(f, self.registration.scope).href), res);
      } catch {}
    }));
    const data = await caches.open(DATA_CACHE);
    await Promise.all(LANG_CODES.map(async code => {
      const href = new URL(`data/${code}/meta.json`, self.registration.scope).href;
      try {
        const res = await fetch(new Request(href, { cache: 'reload' }));
        if (res.ok) await data.put(href, res);
      } catch {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('ll-shell-') && k !== SHELL_CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function stripSearch(href) {
  const u = new URL(href);
  u.search = '';
  u.hash = '';
  return u.href;
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.headers.get('X-LL-Offline')) return; // app.js의 전체 내려받기는 직접 캐시에 저장
  const url = new URL(req.url);

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(req, FONT_CACHE));
    return;
  }
  if (url.origin !== self.location.origin) return;

  const path = url.pathname;
  if (/\.(mp3|jpg|jpeg|png|webp)$/i.test(path)) {
    event.respondWith(cacheFirstMedia(req));
  } else if (/\/data\/.+\.json$/i.test(path)) {
    event.respondWith(networkFirst(req, DATA_CACHE, req.url));
  } else if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req, SHELL_CACHE, stripSearch(new URL('index.html', self.registration.scope).href)));
  } else if (/\.(js|css|webmanifest|html)$/i.test(path)) {
    event.respondWith(networkFirst(req, SHELL_CACHE, stripSearch(req.url)));
  }
});

// 네트워크 우선: 성공하면 캐시 갱신. 실패하거나 NETWORK_TIMEOUT_MS보다 느리면 캐시(있을 때)
async function networkFirst(req, cacheName, key) {
  const cache = await caches.open(cacheName);
  const network = fetch(req).then(res => {
    if (res.ok) cache.put(key, res.clone()).catch(() => {});
    return res;
  });
  network.catch(() => {});
  const cachedLater = () => caches.match(key, { ignoreSearch: true });
  try {
    const res = await Promise.race([
      network,
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), NETWORK_TIMEOUT_MS)),
    ]);
    if (res.ok) return res;
    return (await cachedLater()) || res;
  } catch {
    const cached = await cachedLater();
    if (cached) return cached;
    return network; // 캐시가 없으면 느려도 네트워크 응답을 기다림
  }
}

async function staleWhileRevalidate(req, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req);
  const network = fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') cache.put(req, res.clone()).catch(() => {});
    return res;
  }).catch(() => cached);
  return cached || network;
}

async function cacheFirstMedia(req) {
  const key = stripSearch(req.url);
  let res = await caches.match(key, { ignoreSearch: true });
  if (!res) {
    try {
      res = await fetch(key); // Range 없이 전체를 받아 캐시
    } catch {
      return new Response('', { status: 504, statusText: 'offline' });
    }
    if (res.status === 200) {
      const cache = await caches.open(MEDIA_CACHE);
      cache.put(key, res.clone()).catch(() => {});
    } else {
      return res;
    }
  }
  return rangeResponse(req, res);
}

async function rangeResponse(req, res) {
  const range = req.headers.get('range');
  if (!range) return res;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!m) return res;
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  let start, end;
  if (m[1] === '') { // bytes=-N (끝에서 N바이트)
    start = Math.max(0, size - Number(m[2]));
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  if (start >= size || start > end) {
    return new Response('', { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}
