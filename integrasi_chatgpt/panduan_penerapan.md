# Penerapan CHATGPT pada PlanetBintang

## Arsitektur

- Antarmuka berada di `integrasi_chatgpt/index.html`, `tampilan.css`, dan `penghubung.js`.
- Aplikasi dibuka sebagai satu aplikasi melalui `pb://chatgpt/`.
- Penyimpanan riwayat menggunakan ruang penyimpanan khusus aplikasi CHATGPT dari jembatan PB://.
- Backend berada di `layanan_ai/pekerja.js` dan meneruskan permintaan ke OpenAI Responses API.
- Koneksi repositori bersifat baca-saja dan dibatasi pada repositori milik `planetbintang` yang dapat diakses token GitHub backend.

## Rahasia backend

Tambahkan rahasia berikut pada lingkungan Cloudflare Worker. Jangan menulis nilainya ke berkas repositori atau antarmuka publik.

- `OPENAI_API_KEY`: kunci API OpenAI dari Platform API.
- `PB_CHATGPT_ACCESS_TOKEN`: token acak kuat untuk mengautentikasi antarmuka PlanetBintang ke Worker.
- `GITHUB_TOKEN`: token GitHub dengan izin baca metadata dan isi repositori yang diperlukan. Batasi pemilik dan repositori ke PlanetBintang bila tersedia.
- `OPENAI_MODEL`: nama model API yang diizinkan untuk akun proyek.

## Penerapan Worker

1. Buat atau pilih Cloudflare Worker khusus CHATGPT.
2. Terbitkan isi `layanan_ai/pekerja.js` sebagai berkas utama Worker.
3. Masukkan empat rahasia di atas melalui pengaturan rahasia Worker.
4. Pastikan alamat Worker menggunakan HTTPS.
5. Masukkan alamat Worker dan `PB_CHATGPT_ACCESS_TOKEN` pada Pengaturan CHATGPT.
6. Jalankan Uji koneksi.
7. Gunakan Muat daftar repositori untuk memeriksa koneksi GitHub. Pilih repositori untuk melihat inventaris berkas pengaturan.

## Batas keamanan

- Kunci API OpenAI dan token GitHub tidak boleh berada pada JavaScript sisi peramban.
- Token GitHub harus hanya memiliki izin baca. Sistem ini tidak melakukan commit, push, perubahan pengaturan, atau publikasi ke repositori.
- Inventaris pengaturan menampilkan jalur dan ukuran berkas, bukan nilai rahasia.
- Berkas rahasia seperti `.env`, kredensial, token, dan kunci privat tidak dimasukkan ke inventaris.
- Setiap repositori tetap terpisah. CHATGPT hanya dapat membaca repositori melalui layanan backend yang diizinkan.
- Perubahan kode atau konfigurasi memerlukan alur persetujuan dan izin tulis tersendiri.

## Peran sumber rujukan

- `lencx/ChatGPT`: referensi aplikasi desktop Tauri lama; bukan mesin model OpenAI dan bukan aplikasi web resmi ChatGPT.
- `openai/codex`: agen pemrograman lokal. Membutuhkan runtime komputer/server tersendiri dan tidak dijalankan langsung oleh GitHub Pages.
- `openai/openai-cookbook`: contoh penerapan API dan pola integrasi.
- `openai/openai-python` dan `openai/openai-node`: SDK resmi untuk layanan backend Python dan JavaScript/TypeScript.
- `openai/plugins`: contoh plugin Codex dan integrasi MCP.
- `openai/skills`: repositori lama yang telah dinyatakan usang; gunakan dokumentasi plugin/skills Codex yang terbaru.
- `platform.openai.com/docs`: dokumentasi API resmi. Integrasi ini menggunakan Responses API.

## Perbedaan layanan

Aplikasi web ini menggunakan OpenAI API. Langganan ChatGPT dan pemakaian API merupakan layanan dan penagihan yang terpisah. Antarmuka ini bukan salinan kode privat aplikasi ChatGPT resmi dan tidak mengambil sesi login ChatGPT pengguna.
