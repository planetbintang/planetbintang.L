(function(){
'use strict';
const katalog={marketplace:'https://github.com/marketplace?type=apps',pemasangan:'https://github.com/settings/installations'};
function buka(url){const tujuan=new URL(url);if(tujuan.protocol!=='https:'||tujuan.hostname!=='github.com')throw new Error('Alamat integrasi tidak diizinkan.');return window.open(tujuan.href,'_blank','noopener,noreferrer');}
function daftarkan(konfigurasi){
 if(!konfigurasi||typeof konfigurasi!=='object')throw new TypeError('Konfigurasi penghubung harus berupa objek.');
 const id=String(konfigurasi.id||'').trim(),nama=String(konfigurasi.nama||'').trim(),asal=String(konfigurasi.asal||'').trim();
 if(!/^[a-z0-9_]{2,64}$/.test(id)||!nama||!/^https:\/\//i.test(asal))throw new Error('Identitas, nama, atau alamat HTTPS penghubung tidak sah.');
 const url=new URL(asal);if(url.protocol!=='https:')throw new Error('Penghubung wajib menggunakan HTTPS.');
 const izin=Array.isArray(konfigurasi.izin)?konfigurasi.izin.map(x=>String(x).slice(0,80)):[]; 
 const daftar=JSON.parse(localStorage.getItem('pb_marketplace_registry')||'[]');
 const entri={id,nama,asal:url.origin,izin,keadaan:'menunggu_otentikasi',diperbarui:new Date().toISOString()};
 const hasil=[...daftar.filter(x=>x.id!==id),entri];localStorage.setItem('pb_marketplace_registry',JSON.stringify(hasil));return entri;
}
function daftar(){try{return JSON.parse(localStorage.getItem('pb_marketplace_registry')||'[]')}catch(_){return []}}
window.PBMarketplace=Object.freeze({bukaMarketplace:()=>buka(katalog.marketplace),bukaPemasangan:()=>buka(katalog.pemasangan),daftarkanPenghubung:daftarkan,daftarPenghubung:daftar});
})();