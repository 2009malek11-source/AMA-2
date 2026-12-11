// AMA-2 Service Worker v3 — offline-first
const CACHE='ama2-v5';
const ASSETS=["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./assets/G1_0.webp", "./assets/G1_1.webp", "./assets/G1_2.webp", "./assets/G2_0.webp", "./assets/G2_1.webp", "./assets/G2_2.webp", "./assets/L1_0.webp", "./assets/L1_1.webp", "./assets/L1_2.webp", "./assets/L2_0.webp", "./assets/L2_1.webp", "./assets/L2_2.webp", "./assets/avatar.webp", "./assets/badge_0.webp", "./assets/badge_1.webp", "./assets/badge_2.webp", "./assets/badge_3.webp", "./assets/badge_4.webp", "./assets/badge_5.webp", "./assets/card_games.webp", "./assets/card_lang.webp", "./assets/card_learn.webp", "./assets/card_lib.webp", "./assets/card_math.webp", "./assets/card_proj.webp", "./assets/card_quiz.webp", "./assets/card_reward.webp", "./assets/card_settings.webp", "./assets/card_world.webp", "./assets/guide.webp", "./assets/hero.webp", "./assets/logo.webp", "./assets/robot.webp", "./assets/title_pill.webp", "./assets/trophy.webp", "./assets/world.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cl=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cl));return res}).catch(()=>caches.match('./index.html'))));
});
