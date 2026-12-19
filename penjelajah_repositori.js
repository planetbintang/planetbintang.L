/* PlanetBintang — Penampil seluruh isi repositori pada halaman utama */
(() => {
  "use strict";
  const pemilik = "planetbintang";
  const repositori = "planetbintang.io";
  const cabang = "io";
  const akar = document.createElement("section");
  akar.id = "penjelajahRepositori";
  akar.className = "penjelajah-repositori";
  akar.innerHTML = `
    <div class="penjelajah-kepala">
      <div><span class="section-kicker">SELURUH ISI REPOSITORI</span><h2>Folder dan berkas PlanetBintang</h2><p>Jelajahi direktori, lihat isi berkas, dan buka sumber asli dari cabang io.</p></div>
      <a class="outline-btn" href="https://github.com/planetbintang/planetbintang.io/tree/io" target="_blank" rel="noopener">Buka GitHub ↗</a>
    </div>
    <div class="penjelajah-ringkasan" id="ringkasanRepositori"><span>Memuat struktur repositori…</span></div>
    <div class="penjelajah-kendali"><label class="penjelajah-cari">⌕ <input id="cariIsiRepositori" type="search" placeholder="Cari nama folder atau berkas…"></label><button id="kembaliDirektori" class="outline-btn" disabled>↑ Direktori induk</button><button id="muatUlangRepositori" class="outline-btn">Muat ulang</button></div>
    <div class="penjelajah-jejak" id="jejakDirektori">/</div>
    <div class="penjelajah-daftar" id="daftarIsiRepositori"><p class="penjelajah-kosong">Mengambil daftar berkas…</p></div>
    <div class="penjelajah-pratinjau" id="pratinjauBerkas" hidden><div class="pratinjau-kepala"><strong id="judulPratinjau"></strong><button id="tutupPratinjau" class="outline-btn">Tutup</button></div><pre id="isiPratinjau"></pre></div>`;
  const ruang = document.querySelector(".os-shell");
  const kaki = ruang && ruang.querySelector(".footer-bar");
  if (kaki) ruang.insertBefore(akar, kaki); else document.body.appendChild(akar);
  const $ = id => document.getElementById(id);
  let pohon = [], direktori = "", daftar = [], pencarian = "";
  const alamatApi = `https://api.github.com/repos/${pemilik}/${repositori}/git/trees/${cabang}?recursive=1`;
  const ikon = item => item.type === "tree" ? "▰" : "▤";
  const ukuran = n => n < 1024 ? n + " B" : n < 1048576 ? (n/1024).toFixed(1)+" KB" : (n/1048576).toFixed(1)+" MB";
  function tampilkan() {
    const bagian = pohon.filter(item => {
      const induk = item.path.split("/").slice(0,-1).join("/");
      return induk === direktori;
    }).filter(item => !pencarian || item.path.toLocaleLowerCase("id").includes(pencarian));
    daftar = bagian.sort((a,b) => a.type === b.type ? a.path.localeCompare(b.path,"id") : a.type === "tree" ? -1 : 1);
    $("jejakDirektori").textContent = "/" + direktori;
    $("kembaliDirektori").disabled = !direktori;
    $("daftarIsiRepositori").innerHTML = daftar.length ? daftar.map((item,i) => {
      const nama = item.path.split("/").pop();
      return `<button class="item-repositori" data-indeks="${i}" title="${item.path}"><span class="item-ikon">${ikon(item)}</span><span class="item-nama"><strong>${nama}</strong><small>${item.type === "tree" ? "FOLDER" : (item.path.split(".").pop() || "BERKAS").toUpperCase()}</small></span><span class="item-ukuran">${item.type === "tree" ? "Buka folder" : ukuran(item.size || 0)}</span><span class="item-panah">›</span></button>`;
    }).join("") : '<p class="penjelajah-kosong">Tidak ada folder atau berkas pada direktori ini.</p>';
    $("daftarIsiRepositori").querySelectorAll("[data-indeks]").forEach(tombol => tombol.addEventListener("click", () => {
      const item = daftar[Number(tombol.dataset.indeks)];
      if (item.type === "tree") { direktori = item.path; tampilkan(); $("pratinjauBerkas").hidden = true; }
      else bukaBerkas(item);
    }));
  }
  async function bukaBerkas(item) {
    $("judulPratinjau").textContent = item.path;
    $("isiPratinjau").textContent = "Memuat isi berkas…";
    $("pratinjauBerkas").hidden = false;
    $("pratinjauBerkas").scrollIntoView({behavior:"smooth",block:"start"});
    try {
      const respons = await fetch(`https://raw.githubusercontent.com/${pemilik}/${repositori}/${cabang}/${item.path.split("/").map(encodeURIComponent).join("/")}`);
      if (!respons.ok) throw new Error("Berkas tidak dapat diambil ("+respons.status+").");
      const teks = await respons.text();
      $("isiPratinjau").textContent = teks.length > 180000 ? teks.slice(0,180000) + "\n\n[Pratinjau dibatasi hingga 180.000 karakter.]" : teks;
    } catch (galat) { $("isiPratinjau").textContent = galat.message; }
  }
  async function muat() {
    $("ringkasanRepositori").textContent = "Menghubungkan ke GitHub…";
    $("daftarIsiRepositori").innerHTML = '<p class="penjelajah-kosong">Memuat pohon berkas repositori…</p>';
    try {
      const respons = await fetch(alamatApi, {headers:{"Accept":"application/vnd.github+json"}});
      if (!respons.ok) throw new Error("GitHub API memberikan status "+respons.status+".");
      const data = await respons.json();
      if (data.truncated) throw new Error("Pohon repositori melebihi batas hasil GitHub API; daftar mungkin belum lengkap.");
      pohon = (data.tree || []).filter(item => item.type === "tree" || item.type === "blob");
      const folder = pohon.filter(x=>x.type==="tree").length;
      const berkas = pohon.filter(x=>x.type==="blob").length;
      $("ringkasanRepositori").innerHTML = `<strong>${folder.toLocaleString("id-ID")} folder</strong><strong>${berkas.toLocaleString("id-ID")} berkas</strong><span>Cabang ${cabang} · ${pohon.length.toLocaleString("id-ID")} entri</span>`;
      direktori = ""; tampilkan();
    } catch (galat) {
      $("ringkasanRepositori").textContent = "Gagal memuat struktur: " + galat.message;
      $("daftarIsiRepositori").innerHTML = '<p class="penjelajah-kosong">Pastikan repositori publik dan GitHub API dapat dijangkau. Muat ulang untuk mencoba kembali.</p>';
    }
  }
  $("cariIsiRepositori").addEventListener("input", e => { pencarian = e.target.value.trim().toLocaleLowerCase("id"); tampilkan(); });
  $("kembaliDirektori").addEventListener("click", () => { direktori = direktori.split("/").slice(0,-1).join("/"); tampilkan(); });
  $("muatUlangRepositori").addEventListener("click", muat);
  $("tutupPratinjau").addEventListener("click", () => $("pratinjauBerkas").hidden = true);
  muat();
})();