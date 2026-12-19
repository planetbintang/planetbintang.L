const apps=[
 {id:"planet",name:"PLANETBINTANG",icon:"◎",meta:"Identitas dan pusat utama",type:'Fitur',modal:'fitur',route:"pb://planetbintang/"},
 {id:"galeri",name:"GALERI",icon:"▧",meta:"Galeri aset dan koleksi",type:'Fitur',modal:'fitur',route:"pb://galeri/"},
 {id:"perpustakaan",name:"PERPUSTAKAAN",icon:"▤",meta:"Dokumen dan pustaka",type:'Fitur',modal:'fitur',route:"pb://perpustakaan/"},
 {id:"osmedia",name:"OSMEDIA",icon:"▶",meta:"Sistem media",type:'Fitur',modal:'fitur',route:"pb://osmedia/"},
 {id:"rile",name:"RILE",icon:"▱",meta:"Manajer berkas",type:'Fitur',modal:'fitur',route:"pb://rile/"},
 {id:"irc",name:"IRC",icon:"◉",meta:"Komunikasi dan kanal",type:'Fitur',modal:'fitur',route:"pb://irc/"},
 {id:"ai",name:"AI",icon:"✦",meta:"Ruang kecerdasan buatan",type:'Fitur',modal:'fitur',route:"pb://ai/"},
 {id:"aireber",name:"AIREBER",icon:"◇",meta:"Mesin AIREBER",type:'Fitur',modal:'fitur',route:"pb://aireber/"},
 {id:"aircloud",name:"AIRCLOUD",icon:"☁",meta:"Penyimpanan awan",type:'Fitur',modal:'fitur',route:"pb://aircloud/"},
 {id:"ptlelektronik",name:"PTL ELEKTRONIK",icon:"⌁",meta:"Sistem elektronik",type:'Fitur',modal:'fitur',route:"pb://ptlelektronik/"},
 {id:"vendordomain",name:"VENDORDOMAIN",icon:"◎",meta:"Domain, DNS, hosting",type:'Fitur',modal:'fitur',route:"pb://vendordomain/dashboard/index.html"},
 {id:"pusat_domain",name:"PUSAT DOMAIN",icon:"◈",meta:"Pengelolaan domain",type:'Fitur',modal:'fitur',route:"pb://pusat_domain/"},
 {id:"chatgpt",name:"CHATGPT",icon:"✦",meta:"Asisten kecerdasan buatan OpenAI",type:'Fitur',modal:'fitur',route:"pb://chatgpt/"},
];
const sectionCopy={apps:['FITUR PLANETBINTANG','Pusat fitur PlanetBintang'],desktop:['DESKTOP','Ruang kerja aktif'],integrations:['INTEGRASI','Koneksi sistem'],security:['KEAMANAN','Pusat perlindungan'],terminal:['TERMINAL','Command center'],files:['FILE MANAGER','planetbintang/.L']};
let folderFiles=[['◫','Dokumen','12 item','Folder'],['▧','Desktop','8 item','Folder'],['◌','Unduhan','24 item','Folder'],['▱','Proyek','6 item','Folder'],['◉','Repositori','18 item','Folder'],['⚙','Pengaturan','9 item','Folder'],['✦','AI Workspace.md','18 KB','Markdown'],['◈','Laporan bisnis.pdf','2.4 MB','PDF'],['‹›','config.system.json','8 KB','JSON'],['◉','github.connectors.json','14 KB','Connector'],['▤','pages.pipeline.yml','6 KB','Pipeline']];
const $=s=>document.querySelector(s); const grid=$('#appGrid'); const modalLayer=$('#modalLayer'); const modalCard=$('#modalCard'); const modalTitle=$('#modalTitle'); const modalKicker=$('#modalKicker'); const modalContent=$('#modalContent');
const staticProfile={profile:'planetbintang.L-unified',version:'1.0.0',appearance:{theme:'white-blue-glass',wallpaper:'linear-gradient(135deg,#f4fdff 0%,#bdeeff 22%,#4eb7f7 54%,#1265d0 100%)',fontPrimary:'Inter',fontDisplay:'Space Grotesk',radius:'20px'},shell:{edgeToEdge:true,fullscreenModal:true,safeArea:true,preserveDesktopSearch:true},browser:{internalScheme:'pb://',externalFallback:'browser-app'},filesystem:{root:'planetbintang.L/',activityPath:'planetbintang.L/.L-filesystem/Aktivitas'}};
function applyStaticProfile(profile){const p=profile||staticProfile;document.documentElement.dataset.lProfile=p.profile||staticProfile.profile;document.documentElement.style.setProperty('--l-wallpaper',p.appearance?.wallpaper||staticProfile.appearance.wallpaper);document.documentElement.style.setProperty('--l-radius',p.appearance?.radius||staticProfile.appearance.radius);document.documentElement.style.setProperty('--l-font-primary',p.appearance?.fontPrimary||'Inter');document.documentElement.style.setProperty('--l-font-display',p.appearance?.fontDisplay||'Space Grotesk');document.documentElement.style.colorScheme='dark';}
function loadStaticProfile(){applyStaticProfile(staticProfile);fetch('.L-device-profile.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(p=>p&&applyStaticProfile(p)).catch(()=>{});}
loadStaticProfile();
function renderApps(list=apps){grid.innerHTML=list.map(a=>`<button class="app-card" data-app="${a.id}"><span class="app-icon">${a.icon}</span><span class="app-name">${a.name}</span><span class="app-meta">${a.meta}</span></button>`).join('');document.querySelectorAll('[data-app]').forEach(b=>b.onclick=()=>{const item=list.find(a=>a.id===b.dataset.app);if(item)openFeature(item);});}
let activeFeature=null;
const pbApplicationAliases={
 planet:{owner:'planetbintang',repo:'planetbintang.io',path:'apps/control-panel/index.html'},
 planetbintang:{owner:'planetbintang',repo:'planetbintang.io',path:'apps/control-panel/index.html'},
 galeri:{owner:'planetbintang',repo:'planetbintang.github.io',path:'galeri/admin.html'},
 perpustakaan:{owner:'planetbintang',repo:'planetbintang.io',path:'apps/markdown/index.html'},
 osmedia:{owner:'planetbintang',repo:'planetbintang.github.io',path:'osmedia/index.html'},
 rile:{owner:'planetbintang',repo:'planetbintang.github.io',path:'rile/index.html'},
 irc:{owner:'planetbintang',repo:'planetbintang.github.io',path:'irc/index.html'},
 ai:{owner:'planetbintang',repo:'planetbintang.io',path:'apps/ai-builder/index.html'},
 aireber:{owner:'planetbintang',repo:'planetbintang.github.io',path:'aireber/index.html'},
 aircloud:{owner:'planetbintang',repo:'planetbintang.io',path:'apps/backup-center/index.html'},
 ptlelektronik:{owner:'planetbintang',repo:'planetbintang.io',path:'apps/api-client/index.html'},
 vendordomain:{owner:'planetbintang',repo:'planetbintang.github.io',path:'vendordomain/dashboard/index.html'},
 pusat_domain:{owner:'planetbintang',repo:'planetbintang.io',path:'pusat_domain/index.html'},
 marketplace:{owner:'planetbintang',repo:'planetbintang.io',path:'integrasi_marketplace/pusat_integrasi.html'},
 chatgpt:{owner:'planetbintang',repo:'planetbintang.io',path:'integrasi_chatgpt/index.html'}
};
function parsePbAddress(uri){
 const value=String(uri||'').trim().replace(/^pb:\/\//i,'').replace(/^\/+|\/+$/g,'');
 if(!value)return null;
 const parts=value.split('/').filter(Boolean).map(part=>{try{return decodeURIComponent(part)}catch(_){return part}});
 let parsed;
 if(parts.length===1&&pbApplicationAliases[parts[0]])parsed={...pbApplicationAliases[parts[0]]};
 else if(parts[0]==='planetbintang'||parts[0]==='github'){
   parsed={owner:parts[0],repo:parts[1]||'',path:parts.slice(2).join('/')||'index.html'};
 }else{
   const alias=pbApplicationAliases[parts[0]];
   if(alias)parsed={...alias,path:parts.length>1?parts.slice(1).join('/'):alias.path};
   else parsed={owner:'planetbintang',repo:parts[0],path:parts.slice(1).join('/')||'index.html'};
 }
 const segmen=parsed.path.split('/');
 if(!/^[a-zA-Z0-9_.-]+$/.test(parsed.owner)||!/^[a-zA-Z0-9_.-]+$/.test(parsed.repo)||!parsed.repo||parsed.repo==='.'||parsed.repo==='..'||segmen.some(x=>!x||x==='.'||x==='..'||x.includes('\\')||x.includes('\0')))return null;
 return parsed;
}
function pbPageUrl(parsed){
 const jalur=parsed.path.split('/').map(encodeURIComponent).join('/');
 return parsed.repo==='planetbintang.github.io'?'https://'+parsed.owner+'.github.io/'+jalur:'https://'+parsed.owner+'.github.io/'+encodeURIComponent(parsed.repo)+'/'+jalur;
}
function resolvePbRoute(uri){const parsed=parsePbAddress(uri);return parsed?pbPageUrl(parsed):null;}
const pbRuntimeCache=new Map();
let pbRuntimeGeneration=0;
function pbRuntimeSource(address){
 const parsed=parsePbAddress(address);
 if(!parsed)throw new Error('Alamat PB:// tidak sah. Gunakan pb://nama_repositori/jalur/berkas atau pb://pemilik/nama_repositori/jalur/berkas.');
 return {parsed,page:pbPageUrl(parsed)};
}
async function pbFetchWithTimeout(url,options={},timeout=14000){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
 try{return await fetch(url,{...options,signal:controller.signal});}
 finally{clearTimeout(timer);}
}
async function pbFetchRetry(url,options={},attempts=2){
 let lastError;
 for(let attempt=0;attempt<attempts;attempt++){
   try{
     const response=await pbFetchWithTimeout(url,options);
     if(response.ok||response.status===404||response.status===403)return response;
     lastError=new Error('Permintaan sumber mengembalikan status '+response.status+'.');
   }catch(error){lastError=error;}
   if(attempt+1<attempts)await new Promise(resolve=>setTimeout(resolve,350*(attempt+1)));
 }
 throw lastError||new Error('Sumber aplikasi tidak dapat dijangkau.');
}
async function pbFetchDocument(address){
 const {parsed,page}=pbRuntimeSource(address);
 const cacheKey=parsed.owner+'/'+parsed.repo+'/'+parsed.path;
 const cached=pbRuntimeCache.get(cacheKey);
 if(cached&&Date.now()-cached.savedAt<45000)return cached.value;
 let html='',base=page.substring(0,page.lastIndexOf('/')+1),pageError=null,sourceType='GitHub Pages';
 try{
   const response=await pbFetchRetry(page,{headers:{Accept:'text/html'},cache:'no-store'});
   if(response.ok)html=await response.text();
   else pageError=new Error('GitHub Pages mengembalikan status '+response.status+'.');
 }catch(error){pageError=error;}
 if(!html){
   sourceType='GitHub Raw';
   const api='https://api.github.com/repos/'+encodeURIComponent(parsed.owner)+'/'+encodeURIComponent(parsed.repo);
   const meta=await pbFetchRetry(api,{headers:{Accept:'application/vnd.github+json'},cache:'no-store'});
   if(!meta.ok)throw new Error('Repositori '+parsed.owner+'/'+parsed.repo+' tidak dapat diakses. '+(pageError?.message||''));
   const repoInfo=await meta.json(),branch=repoInfo.default_branch||'main';
   const raw='https://raw.githubusercontent.com/'+parsed.owner+'/'+parsed.repo+'/'+branch.split('/').map(encodeURIComponent).join('/')+'/'+parsed.path.split('/').map(encodeURIComponent).join('/');
   const response=await pbFetchRetry(raw,{headers:{Accept:'text/html'},cache:'no-store'});
   if(!response.ok)throw new Error('Berkas '+parsed.path+' tidak ditemukan pada cabang '+branch+'.');
   html=await response.text();base=raw.substring(0,raw.lastIndexOf('/')+1);
 }
 if(!/^\s*(?:<!doctype html|<html|<head|<body)/i.test(html))throw new Error('Sumber PB:// bukan dokumen HTML. Berkas harus berupa halaman HTML yang dapat dirender.');
 const root=parsed.repo==='planetbintang.github.io'?'https://'+parsed.owner+'.github.io/':'https://'+parsed.owner+'.github.io/'+encodeURIComponent(parsed.repo)+'/';
 const value={html,base,root,page,repo:parsed.owner+'/'+parsed.repo,sourceType};
 pbRuntimeCache.set(cacheKey,{value,savedAt:Date.now()});return value;
}
function pbStorageNamespace(item){
 const parsed=parsePbAddress(item.route);
 return 'pb.runtime.'+[parsed?.owner||'planetbintang',parsed?.repo||'aplikasi',parsed?.path||item.id].join('.')+'.';
}
function pbReadStorage(namespace){
 const entries=[];
 try{for(let index=0;index<localStorage.length;index++){const key=localStorage.key(index);if(key&&key.startsWith(namespace))entries.push([key.slice(namespace.length),localStorage.getItem(key)]);}}catch(_){}
 return entries;
}
function mountPbApplication(){
 const root=$('#pbNativeRoot');if(!root||!activeFeature)return;
 const item=activeFeature,status=modalContent.querySelector('[data-runtime-status]'),generation=++pbRuntimeGeneration;
 root.replaceChildren();
 const loading=document.createElement('div');loading.className='pb-runtime-loading';
 loading.innerHTML='<span class="pb-runtime-orbit"></span><strong>Memuat aplikasi dari repositori</strong><small>PB:// sedang mengambil dokumen, aset, dan sumber aplikasi.</small>';
 root.appendChild(loading);
 pbFetchDocument(item.route).then(source=>{
   if(generation!==pbRuntimeGeneration||!root.isConnected||!appCurrent||appCurrent.type!=='fitur')return;
   const parsed=new DOMParser().parseFromString(source.html.replace(/window\.parent\.saveActivity/g,'window.saveActivity').replace(/\bparent\.saveActivity/g,'window.saveActivity'),'text/html');
   if(!parsed.head){const head=parsed.createElement('head');parsed.documentElement.prepend(head);}
   parsed.querySelectorAll('base,meta[http-equiv="refresh"]').forEach(node=>node.remove());
   const csp=parsed.createElement('meta');csp.httpEquiv='Content-Security-Policy';
   csp.content="default-src https: data: blob:; script-src https: 'unsafe-inline' 'unsafe-eval' blob:; style-src https: 'unsafe-inline'; img-src https: data: blob:; font-src https: data:; connect-src https:; media-src https: data: blob:; frame-src https:; object-src 'none'; base-uri https:; form-action https:;";
   parsed.head.prepend(csp);
   const base=parsed.createElement('base');base.href=source.base;parsed.head.insertBefore(base,csp.nextSibling);
   parsed.querySelectorAll('[src],[href],[poster],[action],[data]').forEach(element=>{
     ['src','href','poster','action','data'].forEach(attribute=>{
       const value=element.getAttribute(attribute);
       if(value&&value.startsWith('/')&&!value.startsWith('//'))element.setAttribute(attribute,new URL(value.replace(/^\/+/,''),source.root).href);
     });
   });
   parsed.querySelectorAll('[srcset]').forEach(element=>{
     const value=element.getAttribute('srcset');
     if(value)element.setAttribute('srcset',value.split(',').map(part=>{const pieces=part.trim().split(/\s+/,2);if(pieces[0].startsWith('/')&&!pieces[0].startsWith('//'))pieces[0]=new URL(pieces[0].replace(/^\/+/,''),source.root).href;return pieces.join(' ');}).join(', '));
   });
   parsed.querySelectorAll('style,[style]').forEach(element=>{
     const property=element.tagName==='STYLE'?'textContent':'style';
     element[property]=element[property].replace(/url\(\s*(['"]?)\/(?!\/)/g,(match,quote)=>'url('+quote+source.root);
   });
   const namespace=pbStorageNamespace(item),snapshot=JSON.stringify(pbReadStorage(namespace)).replace(/</g,'\\u003c');
   const bridge=parsed.createElement('script');
   bridge.textContent="(()=>{'use strict';const kanal='PB://',akar="+JSON.stringify(source.root)+",inicial="+snapshot+";const fetchAsli=window.fetch&&window.fetch.bind(window);if(fetchAsli)window.fetch=(input,init)=>{if(typeof input==='string'&&input.startsWith('/')&&!input.startsWith('//'))input=new URL(input.slice(1),akar).href;return fetchAsli(input,init);};const xhrAsli=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(method,url,...args){if(typeof url==='string'&&url.startsWith('/')&&!url.startsWith('//'))url=new URL(url.slice(1),akar).href;return xhrAsli.call(this,method,url,...args);};const kirim=(jenis,data={})=>window.parent.postMessage({kanal,jenis,...data},'*');const isi=new Map(inicial);const penyimpanan={get length(){return isi.size},key:i=>Array.from(isi.keys())[i]??null,getItem:k=>isi.has(String(k))?isi.get(String(k)):null,setItem:(k,v)=>{k=String(k);v=String(v);if(k.length>200||v.length>200000)throw new DOMException('Ukuran penyimpanan aplikasi melebihi batas.','QuotaExceededError');isi.set(k,v);kirim('storage:set',{key:k,value:v});},removeItem:k=>{k=String(k);isi.delete(k);kirim('storage:remove',{key:k});},clear:()=>{isi.clear();kirim('storage:clear');}};const buatPenyimpananSesi=()=>{const m=new Map();return {get length(){return m.size},key:i=>Array.from(m.keys())[i]??null,getItem:k=>m.get(String(k))??null,setItem:(k,v)=>m.set(String(k),String(v)),removeItem:k=>m.delete(String(k)),clear:()=>m.clear()};};try{Object.defineProperty(window,'localStorage',{configurable:true,value:penyimpanan});}catch(_){}try{Object.defineProperty(window,'sessionStorage',{configurable:true,value:buatPenyimpananSesi()});}catch(_){}window.PB={navigate:alamat=>kirim('navigasi',{alamat:String(alamat||'')}),close:()=>kirim('tutup'),storage:penyimpanan,root:akar};window.saveActivity=(app,output)=>kirim('aktivitas',{app:String(app||'Aplikasi').slice(0,100),output:String(output||'').slice(0,20000)});document.addEventListener('click',event=>{const tautan=event.target.closest('a[href]');if(tautan&&String(tautan.getAttribute('href')||'').toLowerCase().startsWith('pb://')){event.preventDefault();kirim('navigasi',{alamat:tautan.getAttribute('href')});}},true);})();";
   const frame=document.createElement('iframe');frame.className='pb-native-frame';
   frame.title='Kontainer aplikasi '+item.name;
   frame.setAttribute('sandbox','allow-scripts allow-forms allow-modals allow-popups allow-downloads');
   frame.setAttribute('referrerpolicy','no-referrer');frame.setAttribute('loading','eager');
   frame.addEventListener('load',()=>{if(generation===pbRuntimeGeneration&&status)status.textContent='Aplikasi aktif · '+source.repo+' · '+source.sourceType+' · kontainer terisolasi.';},{once:true});
   frame.srcdoc='<!doctype html>'+parsed.documentElement.outerHTML;
   root.replaceChildren(frame);window.__pbActiveFrame=frame;
 }).catch(error=>{
   if(generation!==pbRuntimeGeneration||!root.isConnected)return;
   const panel=document.createElement('section');panel.className='pb-runtime-error';
   const title=document.createElement('strong');title.textContent='Aplikasi tidak dapat dimuat';
   const detail=document.createElement('p');detail.textContent=String(error.message||error);
   const note=document.createElement('small');note.textContent='Periksa alamat PB://, akses repositori, nama cabang, berkas HTML, dan ketersediaan jaringan.';
   panel.append(title,detail,note);root.replaceChildren(panel);
   if(status)status.textContent='PB:// gagal mengambil sumber aplikasi.';
 });
}
window.addEventListener('message',event=>{
 const frame=window.__pbActiveFrame;
 if(!frame||event.source!==frame.contentWindow||!event.data||event.data.kanal!=='PB://')return;
 const data=event.data,namespace=pbStorageNamespace(activeFeature||{route:'pb://planetbintang',id:'planet'});
 try{
   if(data.jenis==='storage:set'&&typeof data.key==='string'&&data.key.length<=200&&typeof data.value==='string'&&data.value.length<=200000)localStorage.setItem(namespace+data.key,data.value);
   if(data.jenis==='storage:remove'&&typeof data.key==='string'&&data.key.length<=200)localStorage.removeItem(namespace+data.key);
   if(data.jenis==='storage:clear')pbReadStorage(namespace).forEach(entry=>localStorage.removeItem(namespace+entry[0]));
 }catch(error){console.warn('PB:// penyimpanan aplikasi:',error);}
 if(data.jenis==='aktivitas'&&typeof saveActivity==='function')saveActivity(String(data.app||'Aplikasi').slice(0,100),String(data.output||'').slice(0,20000));
 if(data.jenis==='navigasi'&&activeFeature?.id==='planet'&&typeof data.alamat==='string'&&/^pb:\/\//i.test(data.alamat)&&parsePbAddress(data.alamat))openInternalAddress(data.alamat);
 if(data.jenis==='tutup')closeModal();
});
function openFeature(item){activeFeature=item;openModal('fitur',item.name);}
function tpl(title,kicker,html){modalTitle.textContent=title;modalKicker.textContent=kicker;modalContent.innerHTML=html;modalLayer.hidden=false;document.body.style.overflow='hidden';}
const templates={
 fitur:()=>{const item=activeFeature||apps[0];tpl(item.name,'FITUR PLANETBINTANG · '+item.route,'<div class="tool-shell feature-runtime" data-feature-id="'+item.id+'"><div class="builder-toolbar"><span class="app-logo">'+item.icon+'</span><div><strong>'+item.name+'</strong><small>Ruang sistem · '+item.route+'</small></div><span class="feature-runtime-status" data-runtime-status>MENYIAPKAN PB://</span></div><div class="pb-native-root" id="pbNativeRoot" aria-live="polite"><div class="pb-runtime-loading"><span class="pb-runtime-orbit"></span><strong>Memuat lapisan aplikasi</strong><small>Transport PB:// sedang menyiapkan antarmuka repositori.</small></div></div></div>');},

 manus:()=>tpl('Manus.im AI Workspace','APLIKASI JADI / OFFICIAL CONNECTOR',`<div class="tool-shell"><div class="builder-toolbar"><span class="app-logo">✦</span><div><strong>Manus.im AI Workspace</strong><small>Source runtime: apps/manus/index.html · repository planetbintang.L</small></div><span class="tag">OFFICIAL ROUTE</span></div><div class="modal-grid"><div class="info-card"><h3>AI otomatis</h3><p>Buat task AI, workflow, riset, atau pembuatan website dari desktop PUTIHBIRU.</p><textarea id="manusPrompt" class="builder-input" placeholder="Contoh: buat website katalog produk dan simpan hasilnya ke File Manager .L…"></textarea><div class="workspace-actions"><button class="primary-btn" data-manus-action="run">Jalankan task AI</button><button class="outline-btn" data-manus-action="save">Simpan brief</button></div></div><div class="info-card"><h3>Konektor resmi</h3><div class="stat-row"><span>OAuth / Open App</span><b style="color:#9bf9d8">Siap diotorisasi</b></div><div class="stat-row"><span>Connector scope</span><b>Memerlukan izin akun</b></div><div class="stat-row"><span>Kuota & token</span><b>Mengikuti akun resmi</b></div><p class="loading-copy">Tidak ada bypass kuota atau token. Hubungkan konektor melalui alur resmi Manus agar akses tetap aman dan dapat diaudit.</p></div></div><div class="info-card wide"><h3>Status task</h3><pre id="manusOutput" class="code-preview">Belum ada task. Hasil akan ditampilkan di sini dan dicatat ke .L / Aktivitas.</pre><div class="stat-row"><span>Runtime repository</span><b>apps/manus/index.html</b></div><div class="stat-row"><span>Storage</span><b style="color:#9bf9d8">File Manager .L aktif</b></div></div></div>`),

 account:()=>tpl('Akun PUTIHBIRU','PUTIHBIRU / AKUN','<div class="modal-grid"><div class="info-card"><h3>Profil aktif</h3><p style="font-size:20px;color:#fff"><b>PB</b> Register Login Active</p><p>Pemilik bisnis · Administrator · pusat planetbintang.L</p><div class="stat-row"><span>Container</span><b>pb://account</b></div></div><div class="info-card"><h3>Seluruh desktop</h3><div class="stat-row"><span>Repository terhubung</span><b style="color:#9bf9d8">Aktif</b></div><div class="stat-row"><span>Browser profiles</span><b>12</b></div><div class="stat-row"><span>Connector slots</span><b>24</b></div></div><div class="info-card wide"><h3>Connector & browser profiles</h3><div class="setting-list"><div class="connector-card"><div><strong>GitHub repository connector</strong><small>Indeks akun planetbintang dan github di dalam .L</small></div><span class="tag">AKTIF</span></div><div class="connector-card"><div><strong>Browser settings vault</strong><small>Chrome · Firefox · Edge · internal browser profiles</small></div><span class="tag">TERSIMPAN</span></div><div class="connector-card"><div><strong>PUTIHBIRU identity</strong><small>Single desktop account untuk semua workspace</small></div><span class="tag">AMAN</span></div></div></div><div class="info-card wide"><h3>Akses pusat</h3><div class="workspace-actions"><button class="outline-btn" data-modal="github">Repository Center</button><button class="outline-btn" data-modal="github-pages">Pages Center</button><button class="outline-btn" data-modal="settings">Preferensi sistem</button><button class="primary-btn" data-close-modal>Tutup pusat akun</button></div></div></div>'),
 settings:()=>tpl('Pengaturan sistem','PREFERENSI','<div class="setting-list"><div class="setting-item"><div><strong>Glass mode</strong><small>Gunakan panel transparan dengan blur.</small></div><button class="switch on"><i></i></button></div><div class="setting-item"><div><strong>Animasi antarmuka</strong><small>Transisi halus saat membuka workspace.</small></div><button class="switch on"><i></i></button></div><div class="setting-item"><div><strong>Notifikasi sistem</strong><small>Ringkasan aktivitas di desktop.</small></div><button class="switch on"><i></i></button></div><div class="setting-item"><div><strong>Mode kontras tinggi</strong><small>Perjelas batas panel dan teks.</small></div><button class="switch"><i></i></button></div></div>'),
 network:()=>tpl('Konektivitas','INTEGRASI','<div class="modal-grid"><div class="info-card"><h3>Jaringan aktif</h3><p style="font-size:19px;color:#9bf9d8">● Online</p><p>Wi-Fi planetbintang · 5Ghz<br>Latensi 18 ms · Aman</p></div><div class="info-card"><h3>Sinkronisasi</h3><div class="stat-row"><span>GitHub</span><b style="color:#9bf9d8">Terhubung</b></div><div class="stat-row"><span>Google Drive</span><b style="color:#ffd58a">Menunggu</b></div></div><div class="info-card wide"><h3>Traffic sesi</h3><div class="progress"><i style="width:72%"></i></div><div class="stat-row"><span>Download 1.2 GB</span><span>Upload 284 MB</span></div></div></div>'),
 sound:()=>tpl('Suara sistem','PERANGKAT','<div class="info-card"><h3>Output audio</h3><p>Speaker internal · Volume 68%</p><div class="progress"><i style="width:68%"></i></div><div class="workspace-actions" style="margin-top:15px"><button class="outline-btn">−</button><button class="primary-btn">Uji suara</button><button class="outline-btn">＋</button></div></div>'),
 power:()=>tpl('Daya & sesi','SISTEM','<div class="modal-grid"><div class="info-card"><h3>Status daya</h3><p style="font-size:24px;color:#a7f5ff">⚡ 86%</p><p>Hemat daya aktif · sekitar 5 jam tersisa</p></div><div class="info-card"><h3>Aksi sesi</h3><div class="setting-list"><button class="outline-btn">Kunci desktop</button><button class="outline-btn">Mulai ulang shell</button><button class="primary-btn">Matikan demo</button></div></div></div>'),
 'all-apps':()=>tpl('Semua Aplikasi','PUSAT APLIKASI','<section class="app-panel all-applications-panel"><p>Pilih aplikasi untuk membukanya langsung di ruang sistem.</p><input class="text-input" id="allAppsSearch" type="search" placeholder="Cari aplikasi…" aria-label="Cari aplikasi" style="width:100%;margin:10px 0 16px"><div class="app-grid all-applications-grid" id="allApplicationsGrid">'+apps.map(item=>'<button class="app-card" type="button" data-all-app="'+item.id+'"><span class="app-icon">'+item.icon+'</span><span class="app-name">'+item.name+'</span></button>').join('')+'</div></section>'),
 ai:()=>tpl('Mesin AI planetbintang','MESIN AI','<div class="chat-log" id="chatLog"><div class="bubble">Halo. Saya mesin AI lokal planetbintang/.L. Tanyakan tentang aplikasi, folder, keamanan, atau cara memakai sistem.</div></div><form class="ai-form" id="aiForm"><input id="aiInput" placeholder="Tulis pertanyaan…"/><button class="modal-button">Kirim</button></form><div class="info-card" style="margin-top:13px"><h3>Kemampuan AI</h3><p>Ringkas dokumen · Temukan file · Jelaskan fitur · Buat checklist · Bantu navigasi sistem</p></div>'),
 files:()=>{tpl('File Manager','planetbintang.L / .L FILESYSTEM','<div class="workspace-actions" style="margin-bottom:13px"><button class="outline-btn" data-file-back>← Kembali</button><button class="outline-btn" data-file-new>＋ Folder baru</button><button class="primary-btn" data-file-upload>Unggah file</button></div><div class="file-list" id="fileSystemList"></div><div class="info-card" style="margin-top:14px"><div class="stat-row"><span>Filesystem mount</span><b>planetbintang.L /</b></div><div class="stat-row"><span>Repository source</span><b>.L filesystem</b></div><div class="progress"><i style="width:68%"></i></div></div>');renderFileSystem()},
 terminal:()=>tpl('Terminal','COMMAND CENTER','<div class="terminal"><div><b>planetbintang@vos</b>:~$ system status</div><div>✓ core shell .......... online</div><div>✓ search index ........ ready</div><div>✓ ai engine ........... local</div><div>✓ github sync ........ connected</div><div><b>planetbintang@vos</b>:~$ <span style="color:#fff">_</span></div></div>'),
 security:()=>tpl('Pusat keamanan','KEAMANAN','<div class="modal-grid"><div class="info-card"><h3>Skor keamanan</h3><p style="font-size:32px;color:#9bf9d8">94<span style="font-size:14px">/100</span></p><p>Konfigurasi berada dalam kondisi baik.</p></div><div class="info-card"><h3>Pemeriksaan terakhir</h3><div class="stat-row"><span>File mencurigakan</span><b>0</b></div><div class="stat-row"><span>Sesi terbuka</span><b>1</b></div><div class="stat-row"><span>Pembaruan</span><b style="color:#9bf9d8">Terkini</b></div></div></div>'),
 'ai-builder':()=>tpl('AI Website & Code Builder','APLIKASI JADI / AI BUILDER','<div class="builder-shell"><div class="builder-toolbar"><span class="app-logo ai-logo">⌘</span><div><strong>PUTIHBIRU AI Builder</strong><small>Source: apps/ai-builder · repository .L</small></div><span class="tag">RENDERED APP</span></div><div class="builder-grid"><div class="info-card"><h3>Brief website</h3><form id="builderForm"><textarea class="builder-input" id="builderPrompt" placeholder="Contoh: website katalog produk biru dengan halaman beranda, produk, dan kontak…"></textarea><button class="primary-btn" type="submit">✦ Generate aplikasi</button></form><div class="file-tree"><b>planetbintang.L / apps / ai-builder</b><span>⌁ src/App.jsx</span><span>⌁ src/styles.css</span><span>⌁ public/icon.svg</span><span>⌁ package.json</span></div></div><div class="info-card"><h3>Live code preview</h3><pre id="generatedCode" class="code-preview"><span class="code-muted">// Tulis brief lalu Generate</span> | export default function App(){ return &lt;main&gt;planetbintang.L&lt;/main&gt; }</pre><div class="workspace-actions"><button class="outline-btn" data-modal="code">Buka editor</button><button class="primary-btn" data-modal="github-pages">Render ke Pages →</button></div></div></div></div>'),
 'control-panel':()=>tpl('PUTIHBIRU Control Panel','APLIKASI JADI / SYSTEM','<div class="builder-shell"><div class="builder-toolbar"><span class="app-logo panel-logo">☷</span><div><strong>PUTIHBIRU Control Panel</strong><small>Source: apps/control-panel · pusat sistem .L</small></div><span class="tag">SYSTEM READY</span></div><div class="setting-list"><div class="setting-item"><div><strong>Account & identity</strong><small>Kelola akun PUTIHBIRU dan sesi desktop.</small></div><button class="outline-btn" data-modal="account">Buka</button></div><div class="setting-item"><div><strong>Repository connectors</strong><small>GitHub, .L filesystem, dan Pages pipeline.</small></div><button class="outline-btn" data-modal="github">Kelola</button></div><div class="setting-item"><div><strong>Browser profiles</strong><small>Chrome, Firefox, Edge, dan browser internal.</small></div><button class="outline-btn" data-modal="browser-app">Buka</button></div><div class="setting-item"><div><strong>Security & fullscreen</strong><small>Mode layar penuh dan proteksi sistem.</small></div><button class="switch on"><i></i></button></div></div></div>'),
 browser:(name)=>tpl(name||'Browser','APLIKASI JADI / BROWSER','<div class="browser-app-shell"><div class="browser-toolbar"><span class="app-logo browser-logo">◉</span><button class="browser-tab active">planetbintang.L</button><button class="browser-tab">+</button></div><div class="browser-address"><span>⌁</span><input id="browserAddress" placeholder="Ketik URL/rute internal GitHub, Pages, atau ./ …"><button id="browserGo">Buka</button></div><div class="browser-viewport"><h3>planetbintang.L Browser</h3><p>Browser internal siap membuka sistem .L, repository, settings, dan aplikasi ter-render tanpa meninggalkan container.</p><div class="modal-grid"><div class="info-card"><h3>Rute cepat</h3><button class="outline-btn" data-modal="github">Repository Center</button> <button class="outline-btn" data-modal="github-pages">Pages</button></div><div class="info-card"><h3>Status browser</h3><div class="stat-row"><span>Profile</span><b>PUTIHBIRU</b></div><div class="stat-row"><span>Mode</span><b style="color:#9bf9d8">Internal</b></div></div></div></div></div>'),
 media:(name)=>tpl(name||'Media Player','APLIKASI','<div class="info-card"><h3>Playlist utama</h3><p style="font-size:21px;color:#fff">◀  Ambient Fokus</p><div class="progress"><i style="width:42%"></i></div><div class="stat-row"><span>02:18</span><span>05:24</span></div><div class="workspace-actions"><button class="outline-btn">↶</button><button class="primary-btn">▶ Putar</button><button class="outline-btn">↷</button></div></div>'),
 office:(name)=>tpl(name||'Office','PRODUKTIVITAS','<div class="modal-grid"><div class="info-card"><h3>Dokumen baru</h3><p>Mulai dari dokumen kosong, spreadsheet, atau presentasi.</p><div class="setting-list"><button class="outline-btn">＋ Dokumen teks</button><button class="outline-btn">＋ Spreadsheet</button></div></div><div class="info-card"><h3>Terakhir dibuka</h3><p>Brief bisnis Q4.md<br>Rencana kampanye.xlsx<br>Pitch deck planetbintang.pdf</p></div></div>'),
 design:(name)=>tpl(name||'Studio desain','KREATIF','<div class="info-card"><h3>Canvas siap</h3><div style="height:150px;border-radius:11px;background:linear-gradient(135deg,#1a89de,#b2f0ff);display:grid;place-items:center;font-size:34px">✦</div><p>Workspace desain lokal untuk gambar, vektor, dan paint.</p></div>'),
 code:()=>tpl('VS Code workspace','CODE EDITOR','<div class="terminal"><div style="color:#80dfff">// planetbintang/.L/app.config</div><div><span style="color:#ffb5d3">export default</span> {</div><div>  shell: <span style="color:#b8f6a7">"vos"</span>,</div><div>  status: <span style="color:#b8f6a7">"active"</span></div><div>}</div>'),
 github:()=>{tpl('Pusat akun GitHub','PUTIHBIRU / GITHUB','<div class="modal-grid"><div class="info-card"><h3>Container akun aktif</h3><p style="font-size:18px;color:#fff">pb://github</p><div class="stat-row"><span>Ruang akun</span><b>planetbintang</b></div><div class="stat-row"><span>Mode</span><b style="color:#9bf9d8">Internal</b></div><div class="workspace-actions"><button class="outline-btn" data-modal="github-pages">Buka GitHub Pages</button><button class="primary-btn" data-modal="settings">Akun desktop →</button></div></div><div class="info-card"><h3>Rute internal</h3><p><span class="repo-link">./github</span><br><span class="repo-link">/github</span><br><span class="repo-link">planetbintang.L/github</span></p><p style="color:#a9cfe9">Ketik salah satu rute pada kolom utama untuk membuka pusat akun tanpa meninggalkan desktop.</p></div><div class="info-card wide"><h3>Indeks seluruh repositori</h3><div class="workspace-actions" style="margin-bottom:10px"><button class="outline-btn" data-repo-sync>Sinkronkan indeks</button><span class="tag">internal container</span></div><div id="repoList" class="repo-list"><p class="loading-copy">Memuat indeks internal…</p></div></div></div>');loadGitHubRepos()},
 'github-pages':()=>tpl('GitHub Pages internal','PUTIH BIRU / PAGES','<div class="modal-grid"><div class="info-card"><h3>Deployment center</h3><p style="font-size:18px;color:#fff">pb://github-pages</p><div class="stat-row"><span>Source</span><b>branch io</b></div><div class="stat-row"><span>Output</span><b style="color:#9bf9d8">Internal root /</b></div><div class="stat-row"><span>Status</span><b style="color:#9bf9d8">Ready</b></div></div><div class="info-card"><h3>Rute pembuka</h3><p><span class="repo-link">github pages</span><br><span class="repo-link">./github-pages</span><br><span class="repo-link">/pages</span></p><p style="color:#a9cfe9">Semua dibuka di dalam container desktop.</p></div><div class="info-card wide"><h3>Pipeline internal</h3><div class="progress"><i style="width:100%"></i></div><div class="stat-row"><span>Source indexed</span><b>OK</b></div><div class="stat-row"><span>Assets bundled</span><b>OK</b></div><div class="stat-row"><span>Container route</span><b>./ aktif</b></div></div></div>'),
 'repo-detail':(name)=>tpl('Repository internal','PUTIH BIRU / REPOSITORY','<div class="info-card"><h3>'+name+'</h3><p>Repository ini dibuka di dalam container akun desktop planetbintang.L, bukan melalui URL eksternal.</p><div class="stat-row"><span>Workspace</span><b>putihbiru</b></div><div class="stat-row"><span>Branch aktif</span><b>main / io</b></div><div class="workspace-actions"><button class="outline-btn" data-modal="github">Kembali ke indeks</button><button class="primary-btn" data-modal="github-pages">Deploy internal →</button></div></div>'),
 calculator:()=>tpl('Calculator','UTILITY','<div class="info-card"><input class="text-input" value="68 × 1.25" readonly style="width:100%;font-size:18px;text-align:right"><p style="font-size:31px;text-align:right;color:#fff">85</p><div class="modal-grid">'+['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','=','＋'].map(x=>`<button class="outline-btn">${x}</button>`).join('')+'</div></div>'),
 pdf:()=>tpl('PDF Reader','DOKUMEN','<div class="info-card"><h3>Laporan bisnis.pdf</h3><p>Halaman 1 dari 12 · 2.4 MB</p><div style="height:185px;display:grid;place-items:center;margin-top:12px;border:1px solid rgba(210,245,255,.3);border-radius:9px;background:linear-gradient(145deg,#f7fdff,#abd5ed);color:#17548a;font-size:34px">◈</div></div>'),
 photo:()=>tpl('Foto','MEDIA','<div class="modal-grid">'+['▧','◌','✦','◈'].map((x,i)=>`<div class="info-card" style="height:120px;display:grid;place-items:center;font-size:33px;background:linear-gradient(140deg,rgba(93,210,255,.4),rgba(22,66,143,.7))">${x}<small style="font-size:10px">Memori ${i+1}</small></div>`).join('')+'</div>')
};
templates['browser-app']=templates.browser;

let appHistory=[];let appCurrent=null;let appWorkspaceMarkup='';
const appMenus={
 fitur:[['ruang','Jalankan fitur'],['lapisan','Lapisan fitur'],['integrasi','Integrasi PB'],['aktivitas','Aktivitas'],['pengaturan','Pengaturan']],
 browser:[['beranda','Beranda'],['riwayat','Riwayat'],['unduhan','Unduhan'],['pengaturan','Pengaturan aplikasi']],
 'browser-app':[ ['beranda','Beranda'],['riwayat','Riwayat'],['unduhan','Unduhan'],['pengaturan','Pengaturan aplikasi']],
 media:[['pemutar','Pemutar'],['daftar','Daftar putar'],['perangkat','Perangkat'],['pengaturan','Pengaturan aplikasi']],
 office:[['dokumen','Dokumen'],['lembar','Lembar kerja'],['presentasi','Presentasi'],['pengaturan','Pengaturan aplikasi']],
 design:[['kanvas','Kanvas'],['aset','Aset'],['ekspor','Ekspor'],['pengaturan','Pengaturan aplikasi']],
 code:[['editor','Editor'],['terminal','Terminal'],['proyek','Proyek'],['pengaturan','Pengaturan aplikasi']],
 files:[['berkas','Berkas'],['aktivitas','Aktivitas'],['penyimpanan','Penyimpanan'],['pengaturan','Pengaturan aplikasi']],
 github:[['aktivitas','Aktivitas'],['cabang','Cabang'],['pengaturan','Pengaturan aplikasi']],
 'github-pages':[['ringkasan','Ringkasan'],['penerbitan','Penerbitan'],['riwayat','Riwayat'],['pengaturan','Pengaturan aplikasi']],
 pdf:[['pembaca','Pembaca'],['halaman','Halaman dokumen'],['anotasi','Anotasi'],['pengaturan','Pengaturan aplikasi']],
 calculator:[['kalkulator','Kalkulator'],['riwayat','Riwayat hitung'],['pengaturan','Pengaturan aplikasi']],
 terminal:[['perintah','Perintah'],['proses','Proses'],['riwayat','Riwayat'],['pengaturan','Pengaturan aplikasi']],
 'ai-builder':[['ruang','Ruang kerja'],['hasil','Hasil kerja'],['aktivitas','Aktivitas'],['pengaturan','Pengaturan aplikasi']],
 default:[['ruang','Ruang kerja'],['aktivitas','Aktivitas'],['alat','Alat aplikasi'],['pengaturan','Pengaturan aplikasi']]
};
function renderAppPanel(view){
 const canvas=$('#appCanvasContent');if(!canvas||!appCurrent)return;
 if(view==='ruang'||view==='beranda'||view==='pemutar'||view==='dokumen'||view==='kanvas'||view==='editor'||view==='berkas'||view==='repositori'||view==='ringkasan')canvas.innerHTML=appWorkspaceMarkup;
 else if(view==='lapisan'){
   const cards=apps.map(item=>'<button class="repo-item" data-feature-layer="'+item.id+'"><span class="repo-icon">'+item.icon+'</span><span><strong>'+item.name+'</strong><small>'+item.meta+' · '+item.route+'</small></span><b>→</b></button>').join('');
   canvas.innerHTML='<section class="app-panel"><h2>Lapisan fitur PlanetBintang</h2><p>Pilih fitur lain untuk membukanya di ruang aplikasi yang sama. Setiap fitur memakai pengarah protokol pb://.</p><div class="feature-layer-list">'+cards+'</div></section>';
   canvas.querySelectorAll('[data-feature-layer]').forEach(button=>button.onclick=()=>{const next=apps.find(item=>item.id===button.dataset.featureLayer);if(next)openFeature(next);});
 }else if(view==='integrasi'){
   const item=activeFeature||apps[0];const target=resolvePbRoute(item.route)||'';
   canvas.innerHTML='<section class="app-panel"><h2>Integrasi protokol PB</h2><p>Alamat fitur dipetakan oleh pengarah protokol internal menuju halaman sistem yang dituju.</p><div class="app-panel-card"><strong>'+item.name+'</strong><span>Protokol: '+item.route+'</span><span>Tujuan: '+target+'</span><span>Status runtime: aplikasi dipasang langsung ke kontainer sistem.</span><button class="outline-btn" data-app-view="ruang">Jalankan kembali fitur</button></div></section>';
 }
 else if(view==='aktivitas'||view==='riwayat'||view==='hasil'){
   const rows=activityStore.slice(0,30).map(x=>'<div class="activity-item"><strong>'+x.app+'</strong><span>'+x.time+'</span><span>'+String(x.output).replace(/[<>]/g,'')+'</span></div>').join('');
   canvas.innerHTML='<section class="app-panel"><h2>Aktivitas aplikasi</h2><p>Riwayat aktivitas yang tersimpan pada ruang kerja ini.</p><div class="activity-list">'+(rows||'<p class="empty-state">Belum ada aktivitas tersimpan.</p>')+'</div></section>';
 }else if(view==='pengaturan'){
   canvas.innerHTML='<section class="app-panel"><h2>Pengaturan '+appCurrent.name+'</h2><p>Preferensi ini berlaku untuk aplikasi yang sedang dibuka, bukan menu pusat.</p><div class="app-settings-list"><label class="app-setting"><span><b>Mode layar penuh</b><small>Gunakan seluruh area kerja.</small></span><input type="checkbox" checked data-app-pref="fullscreen"></label><label class="app-setting"><span><b>Simpan aktivitas</b><small>Catat hasil kerja pada penyimpanan lokal.</small></span><input type="checkbox" checked data-app-pref="activity"></label><label class="app-setting"><span><b>Panel alat ringkas</b><small>Atur tampilan agar sesuai ukuran layar.</small></span><input type="checkbox" checked data-app-pref="compact"></label></div><p class="app-setting-note">Pengaturan terpisah untuk '+appCurrent.name+'.</p></section>';
 }else{
   const title=({unduhan:'Unduhan',daftar:'Daftar putar',perangkat:'Perangkat',lembar:'Lembar kerja',presentasi:'Presentasi',aset:'Aset desain',ekspor:'Ekspor hasil',terminal:'Terminal aplikasi',proyek:'Berkas proyek',penyimpanan:'Penyimpanan aplikasi',cabang:'Cabang Git',penerbitan:'Penerbitan Pages',alat:'Alat aplikasi'}[view]||'Panel aplikasi');
   canvas.innerHTML='<section class="app-panel"><h2>'+title+'</h2><p>Panel '+title.toLowerCase()+' untuk '+appCurrent.name+'.</p><div class="app-panel-card"><strong>'+appCurrent.name+'</strong><span>Ruang kerja aktif · '+view+'</span><button class="outline-btn" data-app-view="ruang">Kembali ke ruang kerja</button></div></section>';
 }
 document.querySelectorAll('[data-app-view]').forEach(b=>b.classList.toggle('active',b.dataset.appView===view));
 canvas.querySelectorAll('[data-app-pref]').forEach(input=>{const key='planetbintang.L.appPref.'+appCurrent.type+'.'+input.dataset.appPref;input.checked=localStorage.getItem(key)!=='false';input.onchange=()=>localStorage.setItem(key,String(input.checked))});
}
function goBackApp(){
 if(!appCurrent){closeModal();return}
 const canvas=$('#appCanvasContent');
 if(canvas&&canvas.innerHTML!==appWorkspaceMarkup){renderAppPanel('ruang');return}
 const previous=appHistory.pop();
 if(previous){openModal(previous.type,previous.name,true);return}
 closeModal();
}
function sembunyikanMenuSimbolCentang(){
 const canvas=$('#appCanvasContent');
 if(!canvas)return;
 const sembunyikan=()=>{
  canvas.querySelectorAll('button,a,[role="button"],[role="menuitem"]').forEach(tombol=>{
   const simbol=(tombol.textContent||'').replace(/\\s+/g,'').trim();
   if(['√','✓','✔','☑'].includes(simbol)){
    tombol.hidden=true;
    tombol.setAttribute('aria-hidden','true');
    tombol.classList.add('pb-menu-centang-tersembunyi');
   }
  });
 };
 sembunyikan();
 if(canvas._pbMenuCentangObserver)canvas._pbMenuCentangObserver.disconnect();
 canvas._pbMenuCentangObserver=new MutationObserver(sembunyikan);
 canvas._pbMenuCentangObserver.observe(canvas,{childList:true,subtree:true,characterData:true});
}
function openModal(type,name,restoring=false){
 if(appCurrent&&!restoring)appHistory.push({type:appCurrent.type,name:appCurrent.name});
 if(templates[type])templates[type](name);else templates[type==='security'?'security':'settings']();
 const title=name||modalTitle.textContent||type;
 appCurrent={type,name:title};
 appWorkspaceMarkup=modalContent.innerHTML;
 const menu=appMenus[type]||appMenus.default;
 const nav='<form class="app-akses" id="formCariAplikasi"><label class="app-akses-cari"><span aria-hidden="true">⌕</span><input id="cariAplikasi" type="search" autocomplete="off" placeholder="Cari aplikasi atau konten..." aria-label="Cari aplikasi atau konten"></label><button class="app-akses-cari-tombol" type="submit">CARI</button><span class="app-akses-pemisah" aria-hidden="true"></span><button class="app-akses-tombol" type="button" data-auth-open="register">REGISTRASI</button><button class="app-akses-tombol app-akses-masuk" type="button" data-auth-open="login">MASUK</button><button class="app-akses-profil" type="button" data-auth-open="profile" hidden aria-label="Buka profil"></button></form>';
 modalContent.innerHTML='<div class="app-topline"><div class="app-topline-title"><span class="app-topline-mark">PB</span><span><strong>'+title+'</strong><small>planetbintang.io · ruang aplikasi</small></span></div></div>'+nav+'<div class="app-canvas"><div class="app-canvas-inner" id="appCanvasContent">'+appWorkspaceMarkup+'</div></div><div class="app-bottom-actions"><button class="app-home-button" id="appHomeButton" type="button">PEBE</button><button class="app-back-button" id="appBackButton" type="button">Kembali</button></div>';
 modalLayer.hidden=false;document.body.style.overflow='hidden';modalCard.classList.add('desktop-modal');
 if(document.documentElement.requestFullscreen&&!document.fullscreenElement&&window.matchMedia('(min-width: 701px)').matches)document.documentElement.requestFullscreen().catch(()=>{});
 $('#appBackButton').onclick=goBackApp;$('#appHomeButton').onclick=()=>{closeModal();};
 document.querySelectorAll('[data-app-view]').forEach(b=>b.onclick=()=>renderAppPanel(b.dataset.appView));
 bindModal();
 sembunyikanMenuSimbolCentang();
 if(type==='all-apps'){const launch=button=>{const item=apps.find(entry=>entry.id===button.dataset.allApp);if(item)openFeature(item);};modalContent.querySelectorAll('[data-all-app]').forEach(button=>button.onclick=()=>launch(button));const search=$('#allAppsSearch');if(search)search.oninput=()=>{const query=search.value.trim().toLocaleLowerCase('id');modalContent.querySelectorAll('[data-all-app]').forEach(button=>{const item=apps.find(entry=>entry.id===button.dataset.allApp);button.hidden=!!query&&!([item.name,item.meta].join(' ').toLocaleLowerCase('id').includes(query));});};}
 if(type==='fitur')mountPbApplication();
}
function closeModal(){pbRuntimeGeneration++;window.__pbActiveFrame=null;modalLayer.hidden=true;modalCard.classList.remove('desktop-modal');document.body.style.overflow='';appHistory=[];appCurrent=null;appWorkspaceMarkup='';if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{})}
function localRepoCatalog(){return [{full_name:'planetbintang/planetbintang.L',description:'Desktop shell putihbiru, akun, AI, File Manager, dan internal Pages',branch:'io',kind:'Workspace'},{full_name:'planetbintang/.L',description:'Container akun desktop internal',branch:'main',kind:'Core'},{full_name:'github/github',description:'Organisasi GitHub tersimpan sebagai indeks akun internal',branch:'main',kind:'Index'},{full_name:'planetbintang/desktop-apps',description:'Katalog aplikasi planetbintang.L',branch:'main',kind:'Catalog'},{full_name:'planetbintang/ai-workspace',description:'Mesin AI dan riwayat workspace lokal',branch:'main',kind:'AI'}]}
function renderRepoCatalog(catalog,source='internal'){const root=$('#repoList');if(!root)return;root.innerHTML=catalog.map(r=>`<button class="repo-item" data-repo="${r.full_name}"><span class="repo-icon">◉</span><span><strong>${r.full_name}</strong><small>${r.description||'Repository publik'} · ${r.kind||source} · branch ${r.branch||'main'}</small></span><b>→</b></button>`).join('')+`<p class="loading-copy">${source==='live'?'Indeks publik tersinkron ke dalam container.':'Indeks lokal siap digunakan.'}</p>`}
function loadGitHubRepos(){const root=$('#repoList');if(!root)return;renderRepoCatalog(localRepoCatalog());Promise.all(['planetbintang','github'].map(owner=>fetch(`https://api.github.com/users/${owner}/repos?per_page=100&sort=updated`).then(r=>r.ok?r.json():[]).then(repos=>repos.map(r=>({full_name:r.full_name,description:r.description,branch:r.default_branch,kind:owner==='planetbintang'?'planetbintang':'github'}))).catch(()=>[]))).then(groups=>{const live=[...groups[0],...groups[1]];const merged=[...localRepoCatalog(),...live.filter(x=>!localRepoCatalog().some(y=>y.full_name===x.full_name))];renderRepoCatalog(merged,'live')})} 

const activityKey='planetbintang.L.activity';
let activityStore=JSON.parse(localStorage.getItem(activityKey)||'[]');
function saveActivity(app,output){const item={app,output,time:new Date().toLocaleString('id-ID'),id:Date.now()};activityStore=[item,...activityStore].slice(0,80);localStorage.setItem(activityKey,JSON.stringify(activityStore));folderFiles.unshift(['✦',`Aktivitas · ${app}`,`${Math.max(1,output.length)} KB`,'Activity']);if($('#fileSystemList'))renderFileSystem();return item}
function toolTemplate(name){const item=apps.find(a=>a.name===name)||apps.find(a=>a.id===name)||apps[0];activeFeature={...item,route:"pb://planetbintang/"+item.id+"/"};const repoPath=activeFeature.route;tpl(name,'APLIKASI JADI / REPOSITORY RUNTIME',`<div class="tool-shell"><div class="builder-toolbar"><span class="app-logo">${item.icon||'✦'}</span><div><strong>${name}</strong><small>Sumber runtime: ${repoPath}</small></div><span class="tag">PB NATIVE RUNTIME</span></div><div class="repo-runtime-bar"><span>⌁ ${repoPath}</span><b>Transport aktif</b><button class="outline-btn" data-modal="files">Buka File Manager</button></div><div class="pb-native-root" id="pbNativeRoot" aria-live="polite"><div class="pb-runtime-loading"><strong>Memuat aplikasi</strong><small>Menyiapkan lapisan repositori.</small></div></div><div class="info-card wide"><div class="stat-row"><span>Repositori sumber</span><b>planetbintang/${item.id}</b></div><div class="stat-row"><span>Transport</span><b>PB://</b></div><div class="stat-row"><span>Penyimpanan aktivitas</span><b>.L / Aktivitas</b></div></div></div>`);mountPbApplication()}
function bindToolActions(){document.querySelectorAll('[data-tool-action]').forEach(btn=>btn.onclick=()=>{const name=btn.dataset.toolName,input=$('#toolInput'),out=$('#toolOutput');let value=input&&input.value.trim();if(btn.dataset.toolAction==='sample'&&!value)value=`Contoh ${name} untuk planetbintang.L`;if(!value)value='Aktivitas kosong';const output=`${name}\n${value}\nStatus: tersimpan di planetbintang.L / Aktivitas\nWaktu: ${new Date().toISOString()}`;if(out)out.textContent=output;saveActivity(name,output);});}
function renderActivityFiles(){activityStore.forEach(x=>{if(!folderFiles.some(f=>f[1]===`Aktivitas · ${x.app}`))folderFiles.push(['✦',`Aktivitas · ${x.app}`,`${Math.max(1,x.output.length)} KB`,'Activity'])})}
renderActivityFiles();
function renderFileSystem(){const list=$('#fileSystemList');if(!list)return;list.innerHTML=folderFiles.map(f=>`<div class="file-row" data-file-name="${f[1]}"><span>${f[0]}</span><div><strong>${f[1]}</strong><small>${f[2]}</small></div><span class="tag">${f[3]}</span></div>`).join('');list.querySelectorAll('[data-file-name]').forEach(row=>row.onclick=()=>openModal('repo-detail','planetbintang.L / .L filesystem / '+row.dataset.fileName));const back=$('[data-file-back]');if(back)back.onclick=()=>openModal('files');const add=$('[data-file-new]');if(add)add.onclick=()=>{const name=prompt('Nama folder baru di .L filesystem','Folder baru');if(name){folderFiles.unshift(['◫',name,'0 item','Folder']);renderFileSystem()}};const upload=$('[data-file-upload]');if(upload)upload.onclick=()=>{const name=prompt('Nama file untuk diunggah ke .L filesystem','catatan.md');if(name){folderFiles.unshift(['✦',name,'1 KB','File']);renderFileSystem()}};fetch('./.L-filesystem.json').then(r=>r.ok?r.json():null).then(data=>{if(!data)return;const values=[...(data.folders||[]),...(data.files||[])];folderFiles=values.map(x=>[x.icon,x.name,x.items?x.items+' item':x.size,x.type]);if($('#fileSystemList'))renderFileSystem()}).catch(()=>{})}
function bindBuilder(){const form=$('#builderForm');if(form)form.onsubmit=e=>{e.preventDefault();const prompt=$('#builderPrompt').value.trim()||'website planetbintang.L';const code=$('#generatedCode');if(code)code.innerHTML=`<span style="color:#8eeaff">// generated by PUTIHBIRU AI</span>
export default function App(){
  return <main className="generated-site">${prompt.replace(/[<>]/g,'')}</main>
}`;};const go=$('#browserGo');if(go)go.onclick=()=>{const input=$('#browserAddress');if(input)openInternalAddress(input.value)}}
function bindManus(){document.querySelectorAll('[data-manus-action]').forEach(b=>b.onclick=()=>{const prompt=$('#manusPrompt')?.value.trim()||'Task AI Manus.im untuk planetbintang.L';const out=$('#manusOutput');const result=`Manus.im task\n${prompt}\nStatus: menunggu konektor resmi/OAuth\nStorage: .L / Aktivitas`;if(out)out.textContent=result;saveActivity('Manus.im',result)})}

const pbAuthApi='/api/auth';
let pbAuthSession=null;
async function pbAuthRequest(path,options={}){const response=await fetch(pbAuthApi+path,{...options,credentials:'include',headers:{'Content-Type':'application/json',...(options.headers||{})}});const data=await response.json().catch(()=>({message:'Respons server tidak dapat dibaca.'}));if(!response.ok)throw new Error(data.message||'Layanan akun belum tersedia.');return data;}
function pbAuthStatus(message,isError=false){const node=$('#pbAuthStatus');if(node){node.textContent=message;node.dataset.error=isError?'true':'false';}}
function pbRenderAuthBar(){const form=$('#formCariAplikasi');if(!form)return;const reg=form.querySelector('[data-auth-open="register"]'),login=form.querySelector('[data-auth-open="login"]'),profile=form.querySelector('[data-auth-open="profile"]');if(pbAuthSession&&pbAuthSession.user){if(reg)reg.hidden=true;if(login)login.hidden=true;if(profile){profile.hidden=false;profile.textContent=String(pbAuthSession.user.name||pbAuthSession.user.email||'PROFIL').slice(0,24);}}else{if(reg)reg.hidden=false;if(login)login.hidden=false;if(profile)profile.hidden=true;}}
async function pbLoadAuthSession(){try{const data=await pbAuthRequest('/session',{method:'GET',headers:{}});pbAuthSession=data.session||data; }catch(_){pbAuthSession=null;}pbRenderAuthBar();}
function pbShowAuthContent(title,html){const canvas=$('#appCanvasContent');if(!canvas)return;canvas.innerHTML=html;modalTitle.textContent=title;modalKicker.textContent='AKUN PLANETBINTANG';modalCard.classList.add('desktop-modal');}
function pbAuthPanel(mode){const isRegister=mode==='register';const content=isRegister?'<div class="pb-auth-methods"><button type="button" data-auth-method="planetbintang" class="active">AKUN PLANETBINTANG</button><button type="button" data-auth-method="email">EMAIL</button><button type="button" data-auth-method="social">MEDIA SOSIAL</button></div><form id="pbAuthForm" data-auth-mode="register"><label>Nama pengguna<input name="name" autocomplete="name" required placeholder="Nama lengkap"></label><label>Alamat email<input name="email" type="email" autocomplete="email" required placeholder="nama@email.com"></label><label>Kata sandi<input name="password" type="password" autocomplete="new-password" minlength="10" required placeholder="Minimal 10 karakter"></label><label>Ulangi kata sandi<input name="password_confirmation" type="password" autocomplete="new-password" minlength="10" required placeholder="Ulangi kata sandi"></label><button class="primary-btn" type="submit">BUAT AKUN</button></form>':'<div class="pb-auth-methods"><button type="button" data-auth-method="planetbintang" class="active">AKUN PLANETBINTANG</button><button type="button" data-auth-method="email">EMAIL</button><button type="button" data-auth-method="social">MEDIA SOSIAL</button></div><form id="pbAuthForm" data-auth-mode="login"><label>Email atau nama pengguna<input name="identity" autocomplete="username" required placeholder="Email atau nama pengguna"></label><label>Kata sandi<input name="password" type="password" autocomplete="current-password" required placeholder="Kata sandi"></label><button class="primary-btn" type="submit">MASUK</button></form>';
pbShowAuthContent(isRegister?'Registrasi Akun PlanetBintang':'Masuk ke PlanetBintang','<section class="pb-auth-panel">'+content+'<div class="pb-auth-social" hidden><button type="button" data-auth-provider="google">LANJUTKAN DENGAN GOOGLE</button><button type="button" data-auth-provider="facebook">LANJUTKAN DENGAN FACEBOOK</button><button type="button" data-auth-provider="apple">LANJUTKAN DENGAN APPLE</button><button type="button" data-auth-provider="github">LANJUTKAN DENGAN GITHUB</button></div><p id="pbAuthStatus" role="status">Antarmuka akun siap. Layanan autentikasi server harus diaktifkan pada /api/auth.</p><small>Gunakan kata sandi unik. Jangan bagikan kode verifikasi kepada siapa pun.</small></section>');
bindPbAuth();}
function pbProfilePanel(){const user=pbAuthSession&&pbAuthSession.user;if(!user){pbAuthPanel('login');return;}pbShowAuthContent('Profil Pengguna','<section class="pb-auth-panel"><div class="pb-profile-head"><span>PB</span><div><strong>'+String(user.name||'PENGGUNA').replace(/[&<>"']/g,'')+'</strong><small>'+String(user.email||'').replace(/[&<>"']/g,'')+'</small></div></div><div class="pb-profile-detail"><span>STATUS AKUN</span><strong>MASUK</strong></div><button class="primary-btn" id="pbAuthLogout" type="button">KELUAR</button><p id="pbAuthStatus" role="status"></p></section>');$('#pbAuthLogout').onclick=async()=>{try{await pbAuthRequest('/logout',{method:'POST',body:'{}'});pbAuthSession=null;pbRenderAuthBar();pbAuthStatus('Anda telah keluar.');setTimeout(()=>pbAuthPanel('login'),350);}catch(error){pbAuthStatus(error.message,true);}};}
function bindPbAuth(){document.querySelectorAll('[data-auth-open]').forEach(button=>button.onclick=()=>{const mode=button.dataset.authOpen;if(mode==='profile')pbProfilePanel();else pbAuthPanel(mode);});document.querySelectorAll('[data-auth-method]').forEach(button=>button.onclick=()=>{const method=button.dataset.authMethod;document.querySelectorAll('[data-auth-method]').forEach(x=>x.classList.toggle('active',x===button));const form=$('#pbAuthForm'),social=$('.pb-auth-social');if(social)social.hidden=method!=='social';if(form)form.hidden=method==='social';});document.querySelectorAll('[data-auth-provider]').forEach(button=>button.onclick=()=>{const provider=button.dataset.authProvider;window.location.assign(pbAuthApi+'/oauth/'+encodeURIComponent(provider));});const form=$('#pbAuthForm');if(form)form.onsubmit=async event=>{event.preventDefault();const values=Object.fromEntries(new FormData(form).entries()),mode=form.dataset.authMode;if(mode==='register'&&values.password!==values.password_confirmation){pbAuthStatus('Konfirmasi kata sandi tidak cocok.',true);return;}const submit=form.querySelector('[type="submit"]');if(submit)submit.disabled=true;try{const data=await pbAuthRequest(mode==='register'?'/register':'/login',{method:'POST',body:JSON.stringify(values)});pbAuthSession=data.session||data;pbAuthStatus('Autentikasi berhasil.');pbRenderAuthBar();setTimeout(()=>pbProfilePanel(),400);}catch(error){pbAuthStatus(error.message+' Pastikan layanan akun sudah dipasang pada server.',true);}finally{if(submit)submit.disabled=false;}};}

function bindModal(){document.querySelectorAll('[data-close-modal]').forEach(x=>x.onclick=closeModal);bindPbAuth();pbLoadAuthSession();const formCari=$('#formCariAplikasi');if(formCari)formCari.onsubmit=e=>{e.preventDefault();const q=$('#cariAplikasi').value.trim();if(!q)return;const item=apps.find(a=>(a.name+' '+a.meta+' '+a.route).toLocaleLowerCase('id').includes(q.toLocaleLowerCase('id')));if(item)openFeature(item);else{const hasil=folderFiles.find(f=>f[1].toLocaleLowerCase('id').includes(q.toLocaleLowerCase('id')));if(hasil)openModal('files');else pbAuthStatus('Tidak ditemukan aplikasi atau konten yang cocok.');}};bindBuilder();bindManus();document.querySelectorAll('[data-repo-sync]').forEach(x=>x.onclick=loadGitHubRepos);document.querySelectorAll('[data-repo]').forEach(x=>x.onclick=()=>openModal('repo-detail',x.dataset.repo));document.querySelectorAll('[data-modal]').forEach(x=>x.onclick=()=>openModal(x.dataset.modal));document.querySelectorAll('.switch').forEach(x=>x.onclick=()=>x.classList.toggle('on'));const form=$('#aiForm');if(form)form.onsubmit=e=>{e.preventDefault();const input=$('#aiInput'),q=input.value.trim();if(!q)return;const log=$('#chatLog');log.innerHTML+=`<div class="bubble user">${q}</div><div class="bubble">${aiAnswer(q)}</div>`;input.value='';log.scrollTop=log.scrollHeight}}
function aiAnswer(q){const l=q.toLowerCase();if(l.includes('file')||l.includes('folder'))return 'Saya menemukan File Manager dan folder Dokumen, Desktop, Unduhan, serta Proyek. Buka panel File Manager untuk melihat metadata dan aksi demo.';if(l.includes('aman')||l.includes('keamanan'))return 'Skor keamanan saat ini 94/100. Tidak ada file mencurigakan dan pembaruan sistem tercatat terkini.';if(l.includes('github'))return 'Integrasi GitHub aktif pada branch main. Workspace siap disinkronkan dan dipublikasikan ke Pages.';return 'Saya memahami pertanyaan Anda. Coba tanyakan tentang file, aplikasi, keamanan, integrasi GitHub, atau navigasi desktop.'}
function renderSection(section){const [k,t]=sectionCopy[section];$('#workspaceKicker').textContent=k;$('#workspaceTitle').textContent=t;if(section==='files')return renderApps([{id:'filemanager',name:'File Manager',icon:'▱',meta:'Folders + files',modal:'files'},{id:'documents',name:'Dokumen',icon:'◫',meta:'12 item',modal:'files'},{id:'downloads',name:'Unduhan',icon:'↓',meta:'24 item',modal:'files'},{id:'projects',name:'Proyek',icon:'✦',meta:'6 item',modal:'files'}]);if(section==='terminal')return renderApps(apps.filter(a=>a.id==='irc'));if(section==='security')return renderApps([{id:'security',name:'Security Center',icon:'♢',meta:'Protection',modal:'security'},{id:'settings',name:'Settings',icon:'⚙',meta:'System',modal:'settings'}]);if(section==='integrations')return renderApps(apps.filter(a=>['planet','aireber','aircloud','vendordomain','ai','ptlelektronik','pusat_domain'].includes(a.id)));if(section==='desktop')return renderApps(apps.filter(a=>['osmedia','rile','galeri','perpustakaan'].includes(a.id)));renderApps()}
function openInternalAddress(value){const raw=value.trim().toLowerCase();if(raw.startsWith('pb://')){const route=resolvePbRoute(raw);const item=apps.find(a=>a.route===route);if(item){openFeature(item);return true;}openModal('browser-app',raw);setTimeout(()=>{const address=$('#browserAddress');if(address)address.value=raw},0);return true;}const q=raw.replace(/^https?:\/\//,'').replace(/^github\.com\//,'').replace(/\s+/g,' ');if(!q)return false;if(q.includes('settings')||q.includes('/config')||q.includes('preferences')){openModal('settings');return true}if(q.includes('pages')||q.includes('actions')||q.includes('pipeline')){openModal('github-pages');return true}if(q==='github'||q==='./github'||q==='/github'||q==='planetbintang.l/github'||q==='pb://github'||q==='putihbiru'){openModal('github');return true}if(q.startsWith('github/')||q.startsWith('planetbintang/')||q.startsWith('planetbintang.l/')||(q.includes('/')&&!q.startsWith('./')&&!q.startsWith('/'))){openModal('repo-detail',q);return true}if(/^https?:\/\//i.test(raw)||/^[a-z0-9-]+\.[a-z]{2,}/i.test(raw)){openModal('browser-app',raw);setTimeout(()=>{const address=$('#browserAddress');if(address)address.value=raw},0);return true}if(q.includes('browser')||q.includes('chrome')||q.includes('firefox')||q.includes('edge')){openModal('browser-app',q);return true}if(['github pages','github-pages','./github-pages','/github-pages','/pages','planetbintang.l/github-pages','pb://github-pages'].includes(q)){openModal('github-pages');return true}if(q.startsWith('./')||q.startsWith('/')){openModal('files');return true}openModal('browser-app',raw);setTimeout(()=>{const address=$('#browserAddress');if(address)address.value=/^https?:\/\//i.test(raw)?raw:'https://'+raw},0);return true}
function search(){const q=$('#globalSearch').value.trim().toLowerCase();const box=$('#searchResults');$('#clearSearch').style.display=q?'block':'none';if(!q){box.classList.remove('visible');return}const found=apps.filter(a=>(a.name+' '+a.meta).toLowerCase().includes(q)).slice(0,6);const folder=folderFiles.filter(f=>f[1].toLowerCase().includes(q)).slice(0,4);const all=[...found.map(a=>({icon:a.icon,title:a.name,meta:a.meta,action:()=>openFeature(a)})),...folder.map(f=>({icon:f[0],title:f[1],meta:'Folder · '+f[2],action:()=>openModal('files')}))];box.innerHTML=all.length?all.map((r,i)=>`<div class="result-row" data-result="${i}"><span class="result-icon">${r.icon}</span><div><strong>${r.title}</strong><small>${r.meta}</small></div></div>`).join(''):'<div class="result-row"><div><strong>Tidak ditemukan</strong><small>Coba kata kunci lain di planetbintang/.L</small></div></div>';box.classList.add('visible');box.querySelectorAll('[data-result]').forEach((x,i)=>x.onclick=()=>{all[i].action();box.classList.remove('visible')})}
document.querySelectorAll('[data-auth-entry]').forEach(button=>button.addEventListener('click',()=>{const mode=button.dataset.authEntry;openModal('account');pbAuthPanel(mode);}));
renderApps();$('#launcherNav').addEventListener('click',e=>{const b=e.target.closest('[data-section]');if(!b)return;document.querySelectorAll('.launcher-tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderSection(b.dataset.section)});$('#globalSearch').oninput=search;$('#globalSearch').onkeydown=e=>{if(e.key==='Enter'&&openInternalAddress(e.currentTarget.value)){e.preventDefault();$('#searchResults').classList.remove('visible')}};$('#clearSearch').onclick=()=>{$('#globalSearch').value='';search()};document.querySelectorAll('[data-modal]').forEach(x=>x.onclick=()=>openModal(x.dataset.modal));document.querySelector('[data-close-modal]').onclick=closeModal;$('#brandButton').onclick=()=>tpl('Tentang planetbintang/.L','SISTEM','<div class="info-card"><h3>V OS Indonesia</h3><p>Desktop web app futuristik untuk membuka alat, folder, mesin AI, dan koneksi kerja dari satu ruang digital.</p><p style="color:#9fefff">Build 1.0.26 · Static-ready · Indonesia</p></div>');document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#globalSearch').focus()}if(e.key==='Escape'&&!modalLayer.hidden)goBackApp()});function tick(){const d=new Date();$('#clock').textContent=d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}tick();setInterval(tick,1000);
