/* Penghubung antarmuka sistem titik dan titik dua PlanetBintang.io. */
(function(akar){
'use strict';
function mulai(){
 const mesin=akar.PBIdentitas,ruang=document.querySelector('#workspace')||document.querySelector('main')||document.body;
 if(!mesin||document.querySelector('[data-pb-identitas]'))return;
 const panel=document.createElement('section');panel.dataset.pbIdentitas='aktif';panel.style.cssText='margin:18px 0;padding:20px;border:1px solid #b9dff8;border-radius:12px;background:#fff;color:#17324d;box-shadow:0 8px 28px #14507a12';
 const judul=document.createElement('h2');judul.textContent='SISTEM IDENTITAS . DAN :';judul.style.cssText='margin:0 0 8px;color:#087fc7;font-size:18px';
 const keterangan=document.createElement('p');keterangan.textContent='Pusat resolusi identitas, alamat PB, domain, dan pemeriksaan sistem.';
 const baris=document.createElement('div');baris.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
 const masukan=document.createElement('input');masukan.value='pb://planetbintang';masukan.setAttribute('aria-label','Alamat PlanetBintang');masukan.style.cssText='flex:1;min-width:180px;padding:11px;border:1px solid #c5ddec;border-radius:6px';
 const tombol=document.createElement('button');tombol.type='button';tombol.textContent='URAI ALAMAT';tombol.style.cssText='padding:10px 16px;border:0;border-radius:6px;background:#0981d1;color:#fff;font-weight:700;cursor:pointer';
 const uji=document.createElement('button');uji.type='button';uji.textContent='UJI SISTEM';uji.style.cssText=tombol.style.cssText;
 const status=document.createElement('p');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const hasil=document.createElement('pre');hasil.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;padding:12px;background:#f3f9fe;border:1px solid #d8eaf7;border-radius:6px;font:12px/1.6 monospace';
 tombol.addEventListener('click',()=>{try{hasil.textContent=JSON.stringify(mesin.uraikan(masukan.value),null,2);status.textContent='Alamat berhasil diurai.';}catch(e){hasil.textContent='';status.textContent=e.message;}});
 uji.addEventListener('click',()=>{const r=mesin.periksa();status.textContent='PEMERIKSAAN '+r.status+' · '+r.uji.filter(x=>x.status==='LULUS').length+'/'+r.uji.length+' pengujian lulus.';hasil.textContent=JSON.stringify(r,null,2);});
 masukan.addEventListener('keydown',e=>{if(e.key==='Enter')tombol.click();});
 baris.append(masukan,tombol,uji);panel.append(judul,keterangan,baris,status,hasil);
 if(ruang.id==='workspace'){ruang.append(panel);}else{const target=document.querySelector('.os-shell')||ruang;target.append(panel);}
 uji.click();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mulai,{once:true});else mulai();
})(window);
