(()=>{'use strict';
const el=id=>document.getElementById(id),riwayatKey='chatgpt.riwayat',alamatKey='chatgpt.alamat';
const penyimpanan=window.PB&&window.PB.storage?window.PB.storage:window.localStorage;
let riwayat=[];try{riwayat=JSON.parse(penyimpanan.getItem(riwayatKey)||'[]');if(!Array.isArray(riwayat))riwayat=[];}catch(_){riwayat=[];}
el('alamatLayanan').value=penyimpanan.getItem(alamatKey)||'';
function status(teks,aktif=false){el('statusKoneksi').textContent=teks;el('statusKoneksi').style.color=aktif?'#087b50':'#8a6a21';}
function simpan(){penyimpanan.setItem(riwayatKey,JSON.stringify(riwayat.slice(-30)));penyimpanan.setItem(alamatKey,el('alamatLayanan').value.trim());}
function tampilkan(teks,jenis='asisten'){const node=document.createElement('article');node.className='pesan '+jenis;const nama=document.createElement('b');nama.textContent=jenis==='pengguna'?'ANDA':'CHATGPT';const isi=document.createElement('p');isi.textContent=teks;node.append(nama,isi);el('percakapan').append(node);el('percakapan').scrollTop=el('percakapan').scrollHeight;}
function gambarRiwayat(){el('percakapan').replaceChildren();riwayat.forEach(x=>tampilkan(x.content,x.role==='user'?'pengguna':'asisten'));}
gambarRiwayat();
function alamatValid(){const value=el('alamatLayanan').value.trim();if(!value)throw Error('Masukkan alamat backend terlebih dahulu.');const url=new URL(value);if(url.protocol!=='https:')throw Error('Backend wajib menggunakan HTTPS.');return url.href;}
async function panggil(pesan,riwayatSebelumnya=riwayat){const alamat=alamatValid(),token=el('tokenAkses').value.trim();if(!token)throw Error('Masukkan token akses backend.');const respons=await fetch(alamat,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({message:pesan,history:riwayatSebelumnya.slice(-12)})});const data=await respons.json().catch(()=>({}));if(!respons.ok)throw Error(data.error||('Layanan merespons '+respons.status));if(typeof data.output_text!=='string'||!data.output_text.trim())throw Error('Backend tidak mengirimkan jawaban teks.');return data.output_text;}
async function kirimPesan(teks){if(!teks)return;el('kirim').disabled=true;tampilkan(teks,'pengguna');const sebelumnya=riwayat.slice();riwayat.push({role:'user',content:teks});try{simpan();const jawaban=await panggil(teks,sebelumnya);riwayat.push({role:'assistant',content:jawaban});tampilkan(jawaban,'asisten');simpan();status('TERHUBUNG',true);}catch(error){riwayat=sebelumnya;simpan();tampilkan(error.message,'gagal');status('KONEKSI GAGAL');}finally{el('kirim').disabled=false;}}
el('formPesan').addEventListener('submit',event=>{event.preventDefault();const input=el('pesan'),teks=input.value.trim();if(!teks)return;input.value='';kirimPesan(teks);});
el('ujiKoneksi').addEventListener('click',async()=>{try{status('MENGUJI...');const hasil=await panggil('Balas hanya dengan: Koneksi ChatGPT berhasil.');tampilkan(hasil);status('TERHUBUNG',true);simpan();}catch(error){status('KONEKSI GAGAL');tampilkan(error.message,'gagal');}});
el('hapusRiwayat').addEventListener('click',()=>{riwayat=[];simpan();gambarRiwayat();status('RIWAYAT DIHAPUS');});
})();