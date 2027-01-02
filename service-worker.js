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
  "./audio/transitions/release.mp3",
  "./audio/poses/supported-squat-mat.mp3",
  "./audio/poses/seated-cat-cow-mat.mp3",
  "./audio/poses/supported-garland-squat-mat.mp3",
  "./audio/poses/cobra-pose.mp3",
  "./audio/poses/boat-preparation.mp3",
  "./audio/poses/reverse-tabletop.mp3",
  "./audio/poses/hero-pose-supported.mp3",
  "./audio/poses/kneeling-seat.mp3",
  "./audio/poses/kneeling-chest-opener.mp3",
  "./audio/poses/child-s-pose.mp3",
  "./audio/poses/kneeling-side-plank.mp3",
  "./audio/poses/half-frog-rest.mp3",
  "./audio/poses/seated-wide-angle.mp3",
  "./audio/poses/seated-half-butterfly.mp3",
  "./audio/poses/seated-knees-hug.mp3",
  "./audio/poses/warrior-iii-preparation.mp3",
  "./audio/poses/skandasana-preparation.mp3",
  "./audio/poses/triangle-hand-on-hip.mp3",
  "./audio/poses/humble-warrior-preparation.mp3",
  "./audio/poses/puppy-prayer-variation.mp3",
  "./audio/poses/high-kneeling.mp3",
  "./audio/poses/forearm-plank-preparation.mp3",
  "./audio/poses/calves-on-bolster.mp3",
  "./audio/poses/reclined-cactus-arms.mp3",
  "./audio/poses/kneeling-open-twist.mp3",
  "./audio/poses/seated-cross-leg-fold.mp3",
  "./audio/poses/marichi-twist-preparation.mp3",
  "./audio/poses/supported-pigeon-preparation.mp3",
  "./audio/poses/seated-cow-face-arms-preparation.mp3",
  "./audio/poses/reclined-crescent.mp3",
  "./audio/transitions/flow-right.mp3",
  "./audio/transitions/flow-left.mp3"
];
const CACHE_NAME = 'manawa-png-only-v32';

const POSE_ART = [
  "./poses/mountain-pose.png",
  "./poses/easy-seat.png",
  "./poses/supported-child-s-pose.png",
  "./poses/cat-cow.png",
  "./poses/downward-facing-dog.png",
  "./poses/low-lunge.png",
  "./poses/warrior-ii.png",
  "./poses/supported-bridge.png",
  "./poses/legs-supported-on-chair.png",
  "./poses/reclined-bound-angle.png",
  "./poses/seated-forward-fold.png",
  "./poses/seated-side-bend.png",
  "./poses/sphinx-pose.png",
  "./poses/supine-twist.png",
  "./poses/tree-pose.png",
  "./poses/reclined-hand-to-big-toe.png",
  "./poses/standing-forward-fold.png",
  "./poses/half-lift.png",
  "./poses/chair-pose.png",
  "./poses/extended-side-angle.png",
  "./poses/triangle-pose.png",
  "./poses/warrior-i.png",
  "./poses/reverse-warrior.png",
  "./poses/wide-leg-forward-fold.png",
  "./poses/standing-side-stretch.png",
  "./poses/standing-chest-opener.png",
  "./poses/standing-figure-four.png",
  "./poses/supported-squat.png",
  "./poses/calf-stretch-at-wall.png",
  "./poses/ankle-circles.png",
  "./poses/seated-neck-release.png",
  "./poses/shoulder-rolls.png",
  "./poses/seated-eagle-arms.png",
  "./poses/seated-twist.png",
  "./poses/seated-cat-cow.png",
  "./poses/seated-forward-reach.png",
  "./poses/seated-wide-leg-fold.png",
  "./poses/bound-angle.png",
  "./poses/head-to-knee-pose.png",
  "./poses/staff-pose.png",
  "./poses/seated-side-reach.png",
  "./poses/seated-pigeon-variation.png",
  "./poses/seated-hamstring-stretch.png",
  "./poses/seated-wrist-circles.png",
  "./poses/wrist-flexor-stretch.png",
  "./poses/tabletop-pose.png",
  "./poses/thread-the-needle.png",
  "./poses/puppy-pose.png",
  "./poses/bird-dog.png",
  "./poses/knee-to-chest.png",
  "./poses/both-knees-to-chest.png",
  "./poses/pelvic-tilts.png",
  "./poses/windshield-wipers.png",
  "./poses/reclined-figure-four.png",
  "./poses/happy-baby-variation.png",
  "./poses/supine-hamstring-stretch.png",
  "./poses/supine-marching.png",
  "./poses/bridge-pose.png",
  "./poses/supported-fish.png",
  "./poses/crocodile-rest.png",
  "./poses/prone-quad-stretch.png",
  "./poses/locust-preparation.png",
  "./poses/sphinx-with-bolster.png",
  "./poses/side-lying-rest.png",
  "./poses/side-lying-leg-lift.png",
  "./poses/side-lying-clam.png",
  "./poses/side-lying-twist.png",
  "./poses/legs-up-the-wall.png",
  "./poses/constructive-rest.png",
  "./poses/savasana.png",
  "./poses/standing-supported-balance.png",
  "./poses/heel-raises.png",
  "./poses/supported-side-lunge.png",
  "./poses/goddess-pose.png",
  "./poses/star-pose.png",
  "./poses/crescent-lunge.png",
  "./poses/high-lunge-with-support.png",
  "./poses/pyramid-pose.png",
  "./poses/revolved-lunge-preparation.png",
  "./poses/standing-knee-lift.png",
  "./poses/standing-hip-circles.png",
  "./poses/standing-forward-reach-at-wall.png",
  "./poses/wall-down-dog.png",
  "./poses/wall-chest-opener.png",
  "./poses/wall-calf-raise.png",
  "./poses/chair-supported-warrior-ii.png",
  "./poses/chair-supported-triangle.png",
  "./poses/chair-pose-at-wall.png",
  "./poses/supported-half-moon-preparation.png",
  "./poses/standing-quad-stretch-with-chair.png",
  "./poses/standing-side-leg-lift.png",
  "./poses/standing-back-leg-reach.png",
  "./poses/seated-chair-twist.png",
  "./poses/chair-forward-fold.png",
  "./poses/chair-side-bend.png",
  "./poses/chair-eagle-arms.png",
  "./poses/chair-figure-four.png",
  "./poses/chair-seated-pigeon-fold.png",
  "./poses/chair-hamstring-extension.png",
  "./poses/chair-ankle-to-knee-mobility.png",
  "./poses/chair-seated-march.png",
  "./poses/chair-shoulder-opener.png",
  "./poses/chair-side-twist-reach.png",
  "./poses/chair-supported-forward-reach.png",
  "./poses/chair-seated-bound-angle.png",
  "./poses/chair-seated-cat-cow.png",
  "./poses/chair-seated-side-stretch.png",
  "./poses/chair-seated-wrist-stretch.png",
  "./poses/chair-seated-neck-turns.png",
  "./poses/chair-seated-breath-posture.png",
  "./poses/prone-shoulder-extension.png",
  "./poses/prone-bent-knee-leg-lift.png",
  "./poses/tabletop-rock-back.png",
  "./poses/forearm-tabletop.png",
  "./poses/gate-pose.png",
  "./poses/supported-gate-pose.png",
  "./poses/half-split.png",
  "./poses/low-lunge-side-reach.png",
  "./poses/lizard-pose-preparation.png",
  "./poses/wide-knee-child-s-pose.png",
  "./poses/side-child-s-pose.png",
  "./poses/puppy-at-wall.png",
  "./poses/down-dog-at-chair.png",
  "./poses/standing-fold-at-chair.png",
  "./poses/wide-stance-sway.png",
  "./poses/supported-garland-squat.png",
  "./poses/wall-supported-tree.png",
  "./poses/mountain-with-overhead-reach.png",
  "./poses/standing-side-to-side-reach.png",
  "./poses/standing-arm-circles.png",
  "./poses/standing-heel-to-toe-rock.png",
  "./poses/standing-hip-hinge.png",
  "./poses/supported-half-forward-fold.png",
  "./poses/standing-prayer-twist.png",
  "./poses/standing-shoulder-stretch.png",
  "./poses/standing-triceps-stretch.png",
  "./poses/seated-side-lying-rest.png",
  "./poses/reclined-butterfly-with-support.png",
  "./poses/supported-supine-twist.png",
  "./poses/supported-knee-hug.png",
  "./poses/supported-savasana-with-bolster.png",
  "./poses/side-lying-savasana.png",
  "./poses/prone-savasana.png",
  "./poses/legs-on-chair-with-breath.png",
  "./poses/supported-side-bend-on-bolster.png",
  "./poses/reclined-chest-opener.png",
  "./poses/constructive-rest-with-breath.png",
  "./poses/supported-corpse-pose-with-eye-pillow.png",
  "./poses/seated-meditation-with-support.png",
  "./poses/standing-breath-with-wall.png",
  "./poses/cobra-pose.png",
  "./poses/boat-preparation.png",
  "./poses/reverse-tabletop.png",
  "./poses/hero-pose-supported.png",
  "./poses/kneeling-seat.png",
  "./poses/kneeling-chest-opener.png",
  "./poses/child-s-pose.png",
  "./poses/kneeling-side-plank.png",
  "./poses/half-frog-rest.png",
  "./poses/seated-wide-angle.png",
  "./poses/seated-half-butterfly.png",
  "./poses/seated-knees-hug.png",
  "./poses/warrior-iii-preparation.png",
  "./poses/skandasana-preparation.png",
  "./poses/triangle-hand-on-hip.png",
  "./poses/humble-warrior-preparation.png",
  "./poses/puppy-prayer-variation.png",
  "./poses/high-kneeling.png",
  "./poses/forearm-plank-preparation.png",
  "./poses/calves-on-bolster.png",
  "./poses/reclined-cactus-arms.png",
  "./poses/kneeling-open-twist.png",
  "./poses/seated-cross-leg-fold.png",
  "./poses/marichi-twist-preparation.png",
  "./poses/supported-pigeon-preparation.png",
  "./poses/seated-cow-face-arms-preparation.png",
  "./poses/reclined-crescent.png"
];

const CORE = [
  './',
  './index.html',
  './styles.css',
  './app.js',

  './manifest.json',
  './data/poses.js',
  './data/personalised.js',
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
    // Cache referenced illustrations so the library and saved practices work offline.
    for (let i = 0; i < POSE_ART.length; i += 8) {
      await Promise.allSettled(POSE_ART.slice(i, i+8).map(path => cache.add(path)));
    }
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
