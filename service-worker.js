const TRACKS = [
  "./audio/breathing/easy-breath.mp3",
  "./audio/closing/finish.mp3",
  "./audio/encouragement/soften.mp3",
  "./audio/intros/welcome.mp3",
  "./audio/poses/ankle-circles.mp3",
  "./audio/poses/bird-dog.mp3",
  "./audio/poses/both-knees-to-chest.mp3",
  "./audio/poses/bound-angle.mp3",
  "./audio/poses/bridge-pose.mp3",
  "./audio/poses/calf-stretch-at-wall.mp3",
  "./audio/poses/cat-cow.mp3",
  "./audio/poses/chair-ankle-to-knee-mobility.mp3",
  "./audio/poses/chair-eagle-arms.mp3",
  "./audio/poses/chair-figure-four.mp3",
  "./audio/poses/chair-forward-fold.mp3",
  "./audio/poses/chair-hamstring-extension.mp3",
  "./audio/poses/chair-pose-at-wall.mp3",
  "./audio/poses/chair-pose.mp3",
  "./audio/poses/chair-seated-bound-angle.mp3",
  "./audio/poses/chair-seated-breath-posture.mp3",
  "./audio/poses/chair-seated-cat-cow.mp3",
  "./audio/poses/chair-seated-march.mp3",
  "./audio/poses/chair-seated-neck-turns.mp3",
  "./audio/poses/chair-seated-pigeon-fold.mp3",
  "./audio/poses/chair-seated-side-stretch.mp3",
  "./audio/poses/chair-seated-wrist-stretch.mp3",
  "./audio/poses/chair-shoulder-opener.mp3",
  "./audio/poses/chair-side-bend.mp3",
  "./audio/poses/chair-side-twist-reach.mp3",
  "./audio/poses/chair-supported-forward-reach.mp3",
  "./audio/poses/chair-supported-triangle.mp3",
  "./audio/poses/chair-supported-warrior-ii.mp3",
  "./audio/poses/constructive-rest-with-breath.mp3",
  "./audio/poses/constructive-rest.mp3",
  "./audio/poses/crescent-lunge.mp3",
  "./audio/poses/crocodile-rest.mp3",
  "./audio/poses/down-dog-at-chair.mp3",
  "./audio/poses/downward-facing-dog.mp3",
  "./audio/poses/easy-seat.mp3",
  "./audio/poses/extended-side-angle.mp3",
  "./audio/poses/forearm-tabletop.mp3",
  "./audio/poses/gate-pose.mp3",
  "./audio/poses/goddess-pose.mp3",
  "./audio/poses/half-lift.mp3",
  "./audio/poses/half-split.mp3",
  "./audio/poses/happy-baby-variation.mp3",
  "./audio/poses/head-to-knee-pose.mp3",
  "./audio/poses/heel-raises.mp3",
  "./audio/poses/high-lunge-with-support.mp3",
  "./audio/poses/knee-to-chest.mp3",
  "./audio/poses/legs-on-chair-with-breath.mp3",
  "./audio/poses/legs-supported-on-chair.mp3",
  "./audio/poses/legs-up-the-wall.mp3",
  "./audio/poses/lizard-pose-preparation.mp3",
  "./audio/poses/locust-preparation.mp3",
  "./audio/poses/low-lunge-side-reach.mp3",
  "./audio/poses/low-lunge.mp3",
  "./audio/poses/mountain-pose.mp3",
  "./audio/poses/mountain-with-overhead-reach.mp3",
  "./audio/poses/pelvic-tilts.mp3",
  "./audio/poses/prone-bent-knee-leg-lift.mp3",
  "./audio/poses/prone-quad-stretch.mp3",
  "./audio/poses/prone-savasana.mp3",
  "./audio/poses/prone-shoulder-extension.mp3",
  "./audio/poses/puppy-at-wall.mp3",
  "./audio/poses/puppy-pose.mp3",
  "./audio/poses/pyramid-pose.mp3",
  "./audio/poses/reclined-bound-angle.mp3",
  "./audio/poses/reclined-butterfly-with-support.mp3",
  "./audio/poses/reclined-chest-opener.mp3",
  "./audio/poses/reclined-figure-four.mp3",
  "./audio/poses/reclined-hand-to-big-toe.mp3",
  "./audio/poses/reverse-warrior.mp3",
  "./audio/poses/revolved-lunge-preparation.mp3",
  "./audio/poses/savasana.mp3",
  "./audio/poses/seated-cat-cow.mp3",
  "./audio/poses/seated-chair-twist.mp3",
  "./audio/poses/seated-eagle-arms.mp3",
  "./audio/poses/seated-forward-fold.mp3",
  "./audio/poses/seated-forward-reach.mp3",
  "./audio/poses/seated-hamstring-stretch.mp3",
  "./audio/poses/seated-meditation-with-support.mp3",
  "./audio/poses/seated-neck-release.mp3",
  "./audio/poses/seated-pigeon-variation.mp3",
  "./audio/poses/seated-side-bend.mp3",
  "./audio/poses/seated-side-lying-rest.mp3",
  "./audio/poses/seated-side-reach.mp3",
  "./audio/poses/seated-twist.mp3",
  "./audio/poses/seated-wide-leg-fold.mp3",
  "./audio/poses/seated-wrist-circles.mp3",
  "./audio/poses/shoulder-rolls.mp3",
  "./audio/poses/side-child-s-pose.mp3",
  "./audio/poses/side-lying-clam.mp3",
  "./audio/poses/side-lying-leg-lift.mp3",
  "./audio/poses/side-lying-rest.mp3",
  "./audio/poses/side-lying-savasana.mp3",
  "./audio/poses/side-lying-twist.mp3",
  "./audio/poses/sphinx-pose.mp3",
  "./audio/poses/sphinx-with-bolster.mp3",
  "./audio/poses/staff-pose.mp3",
  "./audio/poses/standing-arm-circles.mp3",
  "./audio/poses/standing-back-leg-reach.mp3",
  "./audio/poses/standing-breath-with-wall.mp3",
  "./audio/poses/standing-chest-opener.mp3",
  "./audio/poses/standing-figure-four.mp3",
  "./audio/poses/standing-fold-at-chair.mp3",
  "./audio/poses/standing-forward-fold.mp3",
  "./audio/poses/standing-forward-reach-at-wall.mp3",
  "./audio/poses/standing-heel-to-toe-rock.mp3",
  "./audio/poses/standing-hip-circles.mp3",
  "./audio/poses/standing-hip-hinge.mp3",
  "./audio/poses/standing-knee-lift.mp3",
  "./audio/poses/standing-prayer-twist.mp3",
  "./audio/poses/standing-quad-stretch-with-chair.mp3",
  "./audio/poses/standing-shoulder-stretch.mp3",
  "./audio/poses/standing-side-leg-lift.mp3",
  "./audio/poses/standing-side-stretch.mp3",
  "./audio/poses/standing-side-to-side-reach.mp3",
  "./audio/poses/standing-supported-balance.mp3",
  "./audio/poses/standing-triceps-stretch.mp3",
  "./audio/poses/star-pose.mp3",
  "./audio/poses/supine-hamstring-stretch.mp3",
  "./audio/poses/supine-marching.mp3",
  "./audio/poses/supine-twist.mp3",
  "./audio/poses/supported-bridge.mp3",
  "./audio/poses/supported-child-s-pose.mp3",
  "./audio/poses/supported-corpse-pose-with-eye-pillow.mp3",
  "./audio/poses/supported-fish.mp3",
  "./audio/poses/supported-garland-squat.mp3",
  "./audio/poses/supported-gate-pose.mp3",
  "./audio/poses/supported-half-forward-fold.mp3",
  "./audio/poses/supported-half-moon-preparation.mp3",
  "./audio/poses/supported-knee-hug.mp3",
  "./audio/poses/supported-savasana-with-bolster.mp3",
  "./audio/poses/supported-side-bend-on-bolster.mp3",
  "./audio/poses/supported-side-lunge.mp3",
  "./audio/poses/supported-squat.mp3",
  "./audio/poses/supported-supine-twist.mp3",
  "./audio/poses/tabletop-pose.mp3",
  "./audio/poses/tabletop-rock-back.mp3",
  "./audio/poses/thread-the-needle.mp3",
  "./audio/poses/tree-pose.mp3",
  "./audio/poses/triangle-pose.mp3",
  "./audio/poses/wall-calf-raise.mp3",
  "./audio/poses/wall-chest-opener.mp3",
  "./audio/poses/wall-down-dog.mp3",
  "./audio/poses/wall-supported-tree.mp3",
  "./audio/poses/warrior-i.mp3",
  "./audio/poses/warrior-ii.mp3",
  "./audio/poses/wide-knee-child-s-pose.mp3",
  "./audio/poses/wide-leg-forward-fold.mp3",
  "./audio/poses/wide-stance-sway.mp3",
  "./audio/poses/windshield-wipers.mp3",
  "./audio/poses/wrist-flexor-stretch.mp3",
  "./audio/transitions/change-sides.mp3",
  "./audio/transitions/release.mp3"
];
const CACHE_NAME = 'manawa-png-only-v28';

const CORE = [
  './',
  './index.html',
  './styles.css',
  './app.js',

  './manifest.json',
  './data/poses.js',
  './data/sequences.js',
  './data/yoga-sequences.js',
  './data/maramataka.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/nav-today.svg',
  './icons/nav-practice.svg',
  './icons/nav-practice.svg?v=28',
  './icons/nav-library.svg',
  './icons/nav-saved.svg',
  './icons/nav-settings.svg',
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE);
    // Cache complete files in small batches for offline playback.
    for (let i = 0; i < TRACKS.length; i += 5) {
      await Promise.allSettled(TRACKS.slice(i, i+5).map(path => cache.add(path)));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(key => key.startsWith('manawa-png-only-') && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;

  // Only cache GET requests for files within this app.
  if (request.method !== 'GET' ||
      !request.url.startsWith(self.registration.scope)) {
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (new URL(request.url).pathname.endsWith('.mp3')) {
      const full = new Request(request.url);
      let audio = await cache.match(full);
      if (!audio) {
        audio = await fetch(full);
        if (!audio.ok) return audio;
        await cache.put(full, audio.clone()).catch(() => {});
      }
      const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
      if (!match) return audio;
      const blob = await audio.blob();
      const size = blob.size;
      const start = match[1] ? Number(match[1]) : Math.max(0,size-Number(match[2]));
      const end = match[1] && match[2] ? Math.min(size-1,Number(match[2])) : size-1;
      if (start > end) return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
      return new Response(blob.slice(start,end+1),{status:206,headers:{
        'Content-Type':'audio/mpeg','Accept-Ranges':'bytes',
        'Content-Length':String(end-start+1),'Content-Range':`bytes ${start}-${end}/${size}`
      }});
    }
    const cached = await cache.match(request);
    if (cached && !/\.(?:js|css|html|png)$/i.test(new URL(request.url).pathname) && request.mode !== 'navigate') return cached;

    try {
      const response = await fetch(request);

      if (response.ok) {
        try {
          await cache.put(request, response.clone());
        } catch {
          // A failed cache write shouldn't stop the file from loading.
        }
      }

      return response;
    } catch {
      // Use the offline page for navigation, not for missing scripts or images.
      if (request.mode === 'navigate') {
        const page = await cache.match('./index.html');
        if (page) return page;
      }

      return cached || Response.error();
    }
  })());
});
