(() => {
  "use strict";
  const iniciar = () => {
    if (document.getElementById("tombolSistemAkar")) return;
    const repositori = [
      ["Repositori PlanetBintang", "Repositori utama dan seluruh ruang kerja", "https://github.com/planetbintang?tab=repositories", "repositori"],
      ["planetbintang.io", "Website utama PlanetBintang", "https://github.com/planetbintang/planetbintang.io", "repositori"],
      [".L", "Sistem inti dan ekosistem digital", "https://github.com/planetbintang/.L", "repositori"],
      ["Repositori GitHub", "Kelola sumber, cabang, isu, dan perubahan", "https://github.com/planetbintang", "repositori"],
      ["GitHub Pages", "Publikasi website dari cabang io", "https://github.com/planetbintang/planetbintang.io/settings/pages", "repositori"],
      ["Profil PlanetBintang", "Profil organisasi dan identitas publik", "https://github.com/planetbintang", "profil"],
      ["Profil pemilik", "Pengaturan profil akun GitHub", "https://github.com/settings/profile", "profil"],
      ["Galeri", "Ruang galeri dan pengelolaan media", "https://planetbintang.github.io/.L/galeri/", "fitur"],
      ["Perpustakaan", "Ruang perpustakaan digital", "https://planetbintang.github.io/.L/perpustakaan/", "fitur"],
      ["VMDESKTOPREIC", "Lingkungan desktop digital", "https://planetbintang.github.io/.L/vmdesktopreic/", "fitur"],
      ["OSMEDIA", "Pengelolaan media dan sistem", "https://planetbintang.github.io/.L/osmedia/", "fitur"],
      ["RILE", "Pengelola berkas dan penyimpanan", "https://planetbintang.github.io/.L/rile/", "fitur"],
      ["AI", "Pusat layanan kecerdasan buatan", "https://planetbintang.github.io/.L/ai/", "fitur"],
      ["AIREBER", "Sistem AI terpadu PlanetBintang", "https://planetbintang.github.io/.L/aireber/", "fitur"],
      ["Pengaturan website", "Konfigurasi dan pengelolaan website", "https://github.com/planetbintang/planetbintang.io/settings", "fitur"],
      ["Tindakan dan alur kerja", "Pantau proses otomatis repositori", "https://github.com/planetbintang/planetbintang.io/actions", "fitur"]
    ];
    const tombol = document.createElement("button");
    tombol.id = "tombolSistemAkar";
    tombol.type = "button";
    tombol.textContent = "√";
    tombol.setAttribute("aria-label", "Buka sistem utama");
    tombol.title = "Sistem utama";
    const lapisan = document.createElement("div");
    lapisan.id = "lapisanSistemAkar";
    lapisan.hidden = true;
    lapisan.innerHTML = `
      <div class="latarSistemAkar" data-tutup-akar></div>
      <section class="jendelaSistemAkar" role="dialog" aria-modal="true" aria-label="Sistem utama PlanetBintang">
        <header class="kepalaSistemAkar">
          <div class="identitasSistemAkar"><span class="lambangSistemAkar">√</span><div><strong>SISTEM UTAMA</strong><small>PLANETBINTANG · WEBVIEW :</small></div></div>
          <div class="kendaliSistemAkar">
            <button type="button" data-perkecil-akar aria-label="Perkecil" title="Perkecil">−</button>
            <button type="button" data-penuh-akar aria-label="Layar penuh" title="Layar penuh">□</button>
            <button type="button" data-tutup-akar aria-label="Tutup" title="Tutup">×</button>
          </div>
        </header>
        <div class="bilahSistemAkar">
          <label class="cariSistemAkar"><span>⌕</span><input id="cariSistemAkar" type="search" placeholder="Cari repositori, profil, atau fitur..." autocomplete="off"></label>
          <nav class="navigasiSistemAkar" aria-label="Kategori sistem">
            <button type="button" class="aktif" data-kategori-akar="semua">SEMUA</button>
            <button type="button" data-kategori-akar="repositori">REPOSITORI</button>
            <button type="button" data-kategori-akar="profil">PROFIL</button>
            <button type="button" data-kategori-akar="fitur">FITUR</button>
          </nav>
        </div>
        <main class="isiSistemAkar">
          <div class="ringkasanSistemAkar"><div><span>RUANG KENDALI</span><h2>Semua sistem dalam satu tempat</h2><p>Pilih layanan untuk membuka pengelolaan repositori, profil, publikasi, dan fitur PlanetBintang.</p></div><span class="alamatSistemAkar">planetbintang/planetbintang.io</span></div>
          <div id="daftarSistemAkar" class="daftarSistemAkar"></div>
          <p id="kosongSistemAkar" class="kosongSistemAkar" hidden>Tidak ada menu yang sesuai dengan pencarian.</p>
        </main>
        <footer class="kakiSistemAkar"><span><i></i> SISTEM NAVIGASI AKTIF</span><span>SUMBER : /</span></footer>
      </section>`;
    document.body.append(tombol, lapisan);
    const daftar = lapisan.querySelector("#daftarSistemAkar");
    const cari = lapisan.querySelector("#cariSistemAkar");
    let kategori = "semua";
    function gambarDaftar() {
      const q = cari.value.trim().toLocaleLowerCase("id");
      const hasil = repositori.filter(item => (kategori === "semua" || item[3] === kategori) && item.slice(0,2).join(" ").toLocaleLowerCase("id").includes(q));
      daftar.innerHTML = hasil.map(item => `<a class="kartuSistemAkar" href="${item[2]}" target="_blank" rel="noopener noreferrer"><span class="ikonKartuSistemAkar">${item[3] === "repositori" ? "◈" : item[3] === "profil" ? "◎" : "▦"}</span><span><strong>${item[0]}</strong><small>${item[1]}</small></span><b>↗</b></a>`).join("");
      lapisan.querySelector("#kosongSistemAkar").hidden = hasil.length !== 0;
    }
    function buka() { lapisan.hidden = false; document.body.classList.add("sistemAkarTerbuka"); cari.value = ""; kategori = "semua"; lapisan.querySelectorAll("[data-kategori-akar]").forEach(x => x.classList.toggle("aktif", x.dataset.kategoriAkar === kategori)); gambarDaftar(); setTimeout(() => cari.focus(), 30); }
    function tutup() { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); lapisan.hidden = true; document.body.classList.remove("sistemAkarTerbuka"); }
    tombol.addEventListener("click", buka);
    lapisan.querySelectorAll("[data-tutup-akar]").forEach(x => x.addEventListener("click", tutup));
    lapisan.querySelector("[data-perkecil-akar]").addEventListener("click", tutup);
    lapisan.querySelector("[data-penuh-akar]").addEventListener("click", () => {
      const panel = lapisan.querySelector(".jendelaSistemAkar");
      if (!document.fullscreenElement) panel.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });
    lapisan.querySelectorAll("[data-kategori-akar]").forEach(x => x.addEventListener("click", () => {
      kategori = x.dataset.kategoriAkar;
      lapisan.querySelectorAll("[data-kategori-akar]").forEach(y => y.classList.toggle("aktif", y === x));
      gambarDaftar();
    }));
    cari.addEventListener("input", gambarDaftar);
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !lapisan.hidden) tutup(); });
    gambarDaftar();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  else iniciar();
})();