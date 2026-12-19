import fs from 'node:fs';
import path from 'node:path';
const akar=process.cwd();
const wajib=[
 'CNAME','index.html','manifest.webmanifest','robots.txt','sitemap.xml','404.html',
 'pusat_domain/index.html','pusat_domain/gaya.css','pusat_domain/pemeriksaan.js',
 'pusat_domain/manifest.webmanifest','pusat_domain/ikon.svg','pusat_domain/pekerja.js','.planetbintang/domain/konfigurasi_domain.js',
 '.planetbintang/domain/mesin_domain.js','.planetbintang/domain/panduan_dns.md',
 '.well-known/security.txt'
];
const gagal=[];
for(const nama of wajib){
 const lokasi=path.join(akar,nama);
 if(!fs.existsSync(lokasi)||!fs.statSync(lokasi).isFile()||fs.statSync(lokasi).size===0)gagal.push('Berkas wajib tidak tersedia: '+nama);
}
if(fs.existsSync(path.join(akar,'CNAME'))&&fs.readFileSync(path.join(akar,'CNAME'),'utf8').trim()!=='planetbintang.io')gagal.push('Isi CNAME harus tepat planetbintang.io.');
if(fs.existsSync(path.join(akar,'pusat_domain/manifest.webmanifest'))){
 try{JSON.parse(fs.readFileSync(path.join(akar,'pusat_domain/manifest.webmanifest'),'utf8'));}catch{gagal.push('Manifest pusat domain bukan JSON yang sah.');}
}
if(fs.existsSync(path.join(akar,'index.html'))){
 const html=fs.readFileSync(path.join(akar,'index.html'),'utf8');
 for(const rute of ['./.planetbintang/domain/konfigurasi_domain.js','./.planetbintang/domain/mesin_domain.js']){
  if(!html.includes(rute))gagal.push('Integrasi mesin domain hilang dari index.html: '+rute);
 }
}
console.log('PEMERIKSAAN DOMAIN PLANETBINTANG.IO');
console.log('Jumlah persyaratan: '+wajib.length);
console.log('Cabang yang diharapkan: io');
if(gagal.length){for(const pesan of gagal)console.error('GAGAL: '+pesan);process.exit(1);}
console.log('LULUS: seluruh berkas wajib, identitas domain, dan integrasi tersedia.');
