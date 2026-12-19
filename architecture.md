# planetbintang/.L — Arsitektur & Desain

## Arah visual
Mengikuti referensi √ OS Indonesia: desktop biru-kaca futuristik, tetapi dibuat lebih bersih, responsif, dan benar-benar interaktif. Tidak ada gambar referensi yang dijadikan satu-satunya UI; referensi menjadi inspirasi latar, cahaya, ikon kaca, dan komposisi asimetris.

- **Design Movement:** glassmorphism futuristik bertemu desktop utility UI.
- **Core Principles:** cepat dipindai, berlapis namun ringan, kontrol selalu dekat, setiap aksi punya konteks.
- **Color Philosophy:** biru elektrik menandai sistem aktif dan kepercayaan; navy memberi kedalaman; cyan menjadi aksen fungsional; putih dipakai untuk keterbacaan di atas kaca.
- **Layout Paradigm:** desktop shell berporos pada sidebar launcher, search rail di tengah, dan utility stack di kanan; panel dapat menjadi modal/workspace tanpa meninggalkan desktop.
- **Signature Elements:** orbital glow, kartu translucent bertepi cahaya, garis grid/beam tipis.
- **Interaction Philosophy:** klik membuka konteks, hover memberi preview, pencarian menyatukan seluruh sistem.
- **Animation:** transisi 160–240ms, glow lembut, panel masuk dari bawah/kanan, tidak ada animasi mengganggu fokus.
- **Typography System:** Inter/system sans untuk data dan kontrol; headline memakai Space Grotesk fallback dengan bobot 700. Ukuran modal mengikuti kepadatan konten.
- **Brand Essence:** ruang kerja digital lokal untuk pemilik bisnis yang ingin semua alat penting ada di satu desktop. Tegas, cerdas, teratur.
- **Brand Voice:** singkat, informatif, tidak teknis berlebihan. “Cari apa pun di planetbintang/.L.” dan “Buka alat, bukan tab baru.”
- **Wordmark & Logo:** kotak bertanda √ sebagai marka, disandingkan dengan wordmark planetbintang/.L.
- **Signature Brand Color:** `#57d7ff` cyan-glass.

## Struktur
Aplikasi static-first dengan tiga file runtime utama (`index.html`, `styles.css`, `app.js`) agar kompatibel dengan GitHub Pages. Data demo berada di `app.js`, state interaksi berada di browser, dan route manifest tersedia di `public/manus-routes.json`.

## Container akun internal
GitHub dan GitHub Pages dipresentasikan sebagai workspace internal pada container putihbiru. Address bar memetakan kata kunci dan rute `./github`, `/github`, `github pages`, dan `./github-pages` ke modal/workspace lokal tanpa navigasi keluar. Indeks repository memakai data katalog lokal yang dapat dibuka sebagai detail internal.
