'use strict';
const NAMA_CACHE='pb-domain-v1';
const BERKAS=['./','./index.html','./gaya.css','./pemeriksaan.js','./manifest.webmanifest','./ikon.svg'];
self.addEventListener('install',acara=>{
 acara.waitUntil(caches.open(NAMA_CACHE).then(cache=>cache.addAll(BERKAS)));
 self.skipWaiting();
});
self.addEventListener('activate',acara=>{
 acara.waitUntil(caches.keys().then(daftar=>Promise.all(daftar.filter(nama=>nama!==NAMA_CACHE).map(nama=>caches.delete(nama)))));
 self.clients.claim();
});
self.addEventListener('fetch',acara=>{
 const url=new URL(acara.request.url);
 if(acara.request.method!=='GET'||url.origin!==self.location.origin)return;
 acara.respondWith(caches.match(acara.request).then(simpan=>simpan||fetch(acara.request).then(respon=>{
  if(respon.ok){const salinan=respon.clone();caches.open(NAMA_CACHE).then(cache=>cache.put(acara.request,salinan));}
  return respon;
 })));
});
