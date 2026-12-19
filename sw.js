/* Harmonia Mundi offline app shell. Keep other GitHub Pages apps' caches intact. */
const PREFIX='hm-flower-';
const CACHE=PREFIX+'v27-field-atlas-20261219';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./content-v5.js','./features-v6.js?v=14.0','./music-v6.js','./theme-v7.css','./hero-v7.jpg','./lore-v7.js','./sky-v7.js','./features-v7.js','./harmonia-mundi-logo.jpg','./theme-v8.css','./content-v8.js','./natal-ephemeris.js','./features-v8.js','./content-v9.js','./features-v9.js?v=14.0','./theme-v9.css','./theme-v10.css','./botanica-v10.js','./theme-v11.css?v=13.0','./arcana-v11.js?v=13.0','./icon-arcana-v13-180.png','./icon-arcana-v13-192.png','./icon-arcana-v13-512.png','./hero-botanica.jpg','./oracle-hero.jpg','./oracle-rose.jpg','./oracle-yarrow.jpg','./oracle-mandrake.jpg','./ritual-tea.jpg','./living-v12.js?v=14.0','./library-v14.js?v=22.0','./correspondences-v15.js?v=27.0','./personal-ritual-v16.js?v=16.0','./guide-v17.js?v=23.0','./bibliotheca-v19.js?v=19.0','./discovery-v20.js?v=20.0','./theme-v20.css?v=20.0','./fontes-v21.js?v=21.0','./resonance-v22.js?v=26.0','./atelier-v22.js?v=22.0','./mobile-v24.js?v=24.0','./privacy.html','./terms.html','./owner-content.json','./theme-v25.css?v=25.0','./experience-v25.js?v=25.0','./atlas-v26.js?v=26.0','./theme-v26.css?v=26.0','./discovery-v27.js?v=27.0','./theme-v27.css?v=27.0'];
const allowed=new Set(FILES.map(f=>new URL(f,self.registration.scope).href));
const home=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const request=e.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 const shell=request.mode==='navigate'&&(url.pathname===new URL('./',self.registration.scope).pathname||url.pathname===new URL(home).pathname);
 if(!shell&&!allowed.has(url.href))return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   const response=await fetch(request,{cache:'no-cache'});
   if(response.ok){
    if(allowed.has(url.href))try{await cache.put(request,response.clone())}catch{}
    return response;
   }
   return (await cache.match(shell?home:request))||response;
  }catch{
   return (await cache.match(shell?home:request))||Response.error();
  }
 })());
});
