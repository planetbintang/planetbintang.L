/* Mesin identitas dan resolusi alamat PlanetBintang. */
(function(akar){
'use strict';
if(akar.PBIdentitas)return;
const KONFIGURASI=Object.freeze({
 nama:'MESIN IDENTITAS PLANETBINTANG',versi:'1.0.0',bahasa:'id-ID',
 pemilik:'planetbintang',repositori:'planetbintang/planetbintang.io',cabang:'io',
 halaman:'https://planetbintang.github.io/',domain:'https://planetbintang.io/',
 skema:'pb://',ruangTitik:'.planetbintang/',ruangTitikDua:':/'
});
const ALIAS=new Map([
 ['.',{jenis:'akar_titik',tujuan:KONFIGURASI.halaman}],
 [':',{jenis:'akar_titik_dua',tujuan:KONFIGURASI.halaman}],
 ['planetbintang',{jenis:'identitas',tujuan:KONFIGURASI.halaman}],
 ['planetbintang/planetbintang.io',{jenis:'repositori',tujuan:'https://github.com/planetbintang/planetbintang.io'}],
 ['planetbintang.io',{jenis:'domain',tujuan:KONFIGURASI.domain}],
 ['planetbintang.github.io',{jenis:'halaman',tujuan:KONFIGURASI.halaman}],
 ['com.planetbintang',{jenis:'domain_terbalik',tujuan:KONFIGURASI.domain}]
]);
function teks(v){if(typeof v!=='string'||!v.trim())throw new TypeError('Alamat wajib berupa teks.');v=v.trim();if(v.length>2048||/[\u0000-\u001f\u007f]/.test(v))throw new Error('Alamat tidak memenuhi batas keamanan.');return v;}
function segmen(path){const out=[];for(const raw of String(path||'').replace(/\\/g,'/').split('/')){if(!raw||raw==='.'||raw===':')continue;let s;try{s=decodeURIComponent(raw);}catch(_){throw Error('Pengodean alamat tidak sah.');}if(s==='..'||s.includes('/')||s.includes('\\')||/[\u0000-\u001f\u007f]/.test(s))throw Error('Jalur keluar dari akar sistem ditolak.');if(s.length>128)throw Error('Nama bagian alamat terlalu panjang.');out.push(s);}return out;}
function uraikan(input){
 const asal=teks(input),lower=asal.toLowerCase();
 if(ALIAS.has(lower)){const a=ALIAS.get(lower);return Object.freeze({sah:true,asal,jenis:a.jenis,skema:'pb',jalur:'',tujuan:a.tujuan,alamat:a.tujuan});}
 let host='',path='',search='',hash='';
 if(/^https?:\/\//i.test(asal)){const u=new URL(asal);if(u.protocol!=='https:'||u.username||u.password||u.port)throw Error('URL wajib HTTPS tanpa kredensial atau port khusus.');host=u.hostname.toLowerCase();path=u.pathname;search=u.search;hash=u.hash;}
 else {let s=asal.replace(/^web\+pb:\/\//i,'pb://').replace(/^pb:\/\//i,'').replace(/^pb:/i,'');const m=s.match(/^([^/?#]+)(?:\/([^?#]*))?(?:\?([^#]*))?(?:#(.*))?$/);if(!m)throw Error('Format alamat PB tidak dikenal.');host=m[1].toLowerCase();path=m[2]||'';search=m[3]?'?'+m[3]:'';hash=m[4]?'#'+m[4]:'';}
 if(host==='planetbintang'&&path.toLowerCase().replace(/\\/$/,'')==='planetbintang.io')return Object.freeze({sah:true,asal,jenis:'repositori',skema:'pb',jalur:'',tujuan:'https://github.com/planetbintang/planetbintang.io',alamat:'https://github.com/planetbintang/planetbintang.io'});\n if(host==='planetbintang')host='planetbintang.github.io';
 if(host==='com.planetbintang')host='planetbintang.io';
 const dasar=ALIAS.get(host);if(!dasar)throw Error('Identitas tidak terdaftar: '+host);
 const bagian=segmen(path),aman=bagian.map(encodeURIComponent).join('/');
 return Object.freeze({sah:true,asal,jenis:dasar.jenis,skema:'pb',jalur:bagian.join('/'),tujuan:dasar.tujuan,alamat:dasar.tujuan+(aman?(dasar.tujuan.endsWith('/')?'':'/')+aman:'')+search+hash});
}
function keBiner(nilai){const n=Number(nilai);if(!Number.isSafeInteger(n)||n<0||n>4294967295)throw RangeError('Nilai harus bilangan bulat 0 sampai 4294967295.');return n.toString(2).padStart(32,'0');}
function periksa(){const kasus=[['.','https://planetbintang.github.io/'],[':','https://planetbintang.github.io/'],['pb://planetbintang','https://planetbintang.github.io/'],['pb://planetbintang.io','https://planetbintang.io/']];const uji=kasus.map(([a,t])=>{try{return{alamat:a,status:uraikan(a).alamat===t?'LULUS':'GAGAL'};}catch(e){return{alamat:a,status:'GAGAL',pesan:e.message};}});return Object.freeze({status:uji.every(x=>x.status==='LULUS')?'LULUS':'GAGAL',uji,waktu:new Date().toISOString()});}
akar.PBIdentitas=Object.freeze({konfigurasi:KONFIGURASI,alias:ALIAS,uraikan,keBiner,periksa});
})(window);
