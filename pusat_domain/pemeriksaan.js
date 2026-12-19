'use strict';
const $=id=>document.getElementById(id);
const ipA=['185.199.108.153','185.199.109.153','185.199.110.153','185.199.111.153'];
const uji=[];
function catat(nama,status,detail){uji.push({nama,status,detail});}
async function dns(nama,jenis){
 const url='https://dns.google/resolve?name='+encodeURIComponent(nama)+'&type='+jenis;
 const r=await fetch(url,{headers:{accept:'application/dns-json'}});
 if(!r.ok)throw Error('Layanan DNS tidak merespons.');
 return r.json();
}
async function periksa(){
 uji.length=0;
 $('indikator').textContent='PEMERIKSAAN BERJALAN';
 const host=location.hostname;
 catat('Nama host browser',host==='planetbintang.io'||host==='www.planetbintang.io'?'LULUS':'INFO',host);
 try{
  const a=await dns('planetbintang.io','A');
  const nilai=(a.Answer||[]).filter(x=>x.type===1).map(x=>x.data);
  const cocok=ipA.every(x=>nilai.includes(x));
  catat('DNS A domain utama',cocok?'LULUS':nilai.length?'PERLU PERBAIKAN':'BELUM TERDETEKSI',nilai.join(', ')||'Tidak ada jawaban A');
 }catch(e){catat('DNS A domain utama','TIDAK DAPAT DIPERIKSA',e.message);}
 try{
  const c=await dns('www.planetbintang.io','CNAME');
  const nilai=(c.Answer||[]).map(x=>x.data);
  const cocok=nilai.some(x=>x.replace(/\.$/,'')==='planetbintang.github.io');
  catat('DNS CNAME www',cocok?'LULUS':nilai.length?'PERLU PERBAIKAN':'BELUM TERDETEKSI',nilai.join(', ')||'Tidak ada jawaban CNAME');
 }catch(e){catat('DNS CNAME www','TIDAK DAPAT DIPERIKSA',e.message);}
 try{
  const r=await fetch('https://planetbintang.io/',{method:'HEAD',cache:'no-store',mode:'cors'});
  catat('HTTPS domain utama',r.ok?'LULUS':'PERLU PERBAIKAN','HTTP '+r.status);
 }catch(e){catat('HTTPS domain utama','TIDAK DAPAT DIPERIKSA','Browser membatasi pemeriksaan lintas domain atau domain belum siap.');}
 try{
  const r=await fetch('https://planetbintang.github.io/planetbintang.io/',{method:'HEAD',cache:'no-store'});
  catat('GitHub Pages cadangan',r.ok?'LULUS':'PERLU PERBAIKAN','HTTP '+r.status);
 }catch(e){catat('GitHub Pages cadangan','TIDAK DAPAT DIPERIKSA',e.message);}
 tampilkan();
}
function tampilkan(){
 $('daftar').replaceChildren();
 for(const x of uji){
  const baris=document.createElement('div');baris.className='uji';
  const nama=document.createElement('span');nama.textContent=x.nama;
  const rincian=document.createElement('small');rincian.textContent=x.detail;
  const sisi=document.createElement('div');sisi.append(nama,rincian);
  const status=document.createElement('b');status.textContent=x.status;status.className=x.status==='LULUS'?'lulus':x.status==='INFO'?'tunggu':'gagal';
  baris.append(sisi,status);$('daftar').append(baris);
 }
 const lulus=uji.filter(x=>x.status==='LULUS').length;
 $('statusDomain').textContent=location.hostname;
 $('statusDns').textContent=uji.find(x=>x.nama==='DNS A domain utama')?.status||'—';
 $('statusHttps').textContent=uji.find(x=>x.nama==='HTTPS domain utama')?.status||'—';
 $('statusHalaman').textContent=uji.find(x=>x.nama==='GitHub Pages cadangan')?.status||'—';
 $('indikator').textContent=lulus+'/'+uji.length+' PEMERIKSAAN LULUS';
 $('waktu').textContent=new Date().toLocaleString('id-ID');
}
$('ulang').addEventListener('click',periksa);
$('buka').addEventListener('click',()=>location.href='https://planetbintang.io/');
let pemasangan=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pemasangan=e;$('pasang').hidden=false;});
$('pasang').addEventListener('click',async()=>{if(!pemasangan)return;await pemasangan.prompt();pemasangan=null;$('pasang').hidden=true;});
periksa();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./pekerja.js').catch(()=>{}));
