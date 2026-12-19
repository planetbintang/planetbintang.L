/* Mesin pengelola identitas domain aktif PlanetBintang.io. */
(function(akar){
'use strict';
if(akar.PBDomain)return;
function konfigurasi(){return akar.PBDomainKonfigurasi;}
function status(){
 const k=konfigurasi();
 const host=akar.location.hostname.toLowerCase();
 const cocok=host===k.domain||host===k.domainWww;
 const cadangan=host==='planetbintang.github.io';
 return Object.freeze({
  domain:k.domain,
  hostAktif:host,
  status:cocok?'DOMAIN_KHUSUS_TERBUKA':cadangan?'HALAMAN_CADANGAN_TERBUKA':'HOST_LAIN',
  cocok:cocok||cadangan,
  aman:akar.location.protocol==='https:',
  waktu:new Date().toISOString()
 });
}
function alamat(input){
 const k=konfigurasi();
 if(typeof input!=='string'||!input.trim())throw new TypeError('Nama domain atau alamat PB wajib diisi.');
 const nilai=input.trim();
 if(nilai==='.'||nilai===':')return k.alamatUtama;
 if(/^pb:\/\//i.test(nilai)){
  const bagian=nilai.slice(5).split('/');
  const nama=(bagian.shift()||'').toLowerCase();
  if(nama==='planetbintang'||nama==='planetbintang.io'||nama==='com.planetbintang')return k.alamatUtama+(bagian.length?bagian.map(encodeURIComponent).join('/')+'/':'');
  throw new Error('Nama tujuan PB tidak terdaftar.');
 }
 const u=new URL(/^https?:\/\//i.test(nilai)?nilai:'https://'+nilai);
 if(u.protocol!=='https:'||u.username||u.password)throw new Error('Alamat harus menggunakan HTTPS tanpa kredensial.');
 if(u.hostname!==k.domain&&u.hostname!==k.domainWww&&u.hostname!=='planetbintang.github.io')throw new Error('Domain tidak termasuk daftar domain PlanetBintang.');
 return u.href;
}
function pasangPanel(){
 if(document.querySelector('[data-pb-domain]'))return;
 const ruang=document.querySelector('#workspace')||document.querySelector('.os-shell')||document.body;
 const panel=document.createElement('section');
 panel.dataset.pbDomain='aktif';
 panel.style.cssText='margin:18px 0;padding:20px;border:1px solid #b9dff8;background:#fff;color:#17324d;border-radius:10px;box-shadow:0 8px 28px #14507a12';
 const judul=document.createElement('h2');
 judul.textContent='PUSAT NAMA DOMAIN PLANETBINTANG.IO';
 judul.style.cssText='margin:0 0 8px;color:#087fc7;font-size:18px';
 const keterangan=document.createElement('p');
 keterangan.textContent='Pengelolaan domain utama, alamat PB, domain cadangan, dan pemeriksaan host.';
 const baris=document.createElement('div');
 baris.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
 const masukan=document.createElement('input');
 masukan.value='pb://planetbintang';
 masukan.setAttribute('aria-label','Alamat domain PlanetBintang');
 masukan.style.cssText='flex:1;min-width:190px;padding:11px;border:1px solid #c5ddec;border-radius:5px';
 const tombol=document.createElement('button');
 tombol.type='button';tombol.textContent='BUKA ALAMAT';
 tombol.style.cssText='padding:11px 16px;border:0;border-radius:5px;background:#0981d1;color:#fff;font-weight:700';
 const hasil=document.createElement('p');
 hasil.setAttribute('role','status');hasil.setAttribute('aria-live','polite');
 const rincian=document.createElement('pre');
 rincian.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;padding:12px;background:#f3f9fe;border:1px solid #d8eaf7;border-radius:5px;font:12px/1.6 monospace';
 tombol.addEventListener('click',function(){
  try{const tujuan=alamat(masukan.value);hasil.textContent='Alamat sah. Membuka '+tujuan;akar.location.assign(tujuan);}
  catch(e){hasil.textContent=e.message;}
 });
 baris.append(masukan,tombol);
 const k=konfigurasi();
 const s=status();
 rincian.textContent=JSON.stringify({
  domain:k.domain,
  repositori:k.repositori,
  cabang:k.cabang,
  host:s.hostAktif,
  status:s.status,
  https:s.aman,
  alamatUtama:k.alamatUtama,
  alamatCadangan:k.alamatCadangan,
  dns:k.dns
 },null,2);
 panel.append(judul,keterangan,baris,hasil,rincian);
 ruang.append(panel);
}
akar.PBDomain=Object.freeze({konfigurasi,status,alamat,pasangPanel});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pasangPanel,{once:true});else pasangPanel();
})(window);
