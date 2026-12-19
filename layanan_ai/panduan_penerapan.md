# Integrasi ChatGPT PlanetBintang

## Komponen
- Antarmuka: `integrasi_chatgpt/`
- Backend: `layanan_ai/pekerja.js`
- API model: OpenAI Responses API.

## Persiapan backend
1. Siapkan akun Cloudflare Workers dan pasang Wrangler.
2. Terapkan `layanan_ai/pekerja.js` sebagai Worker bernama `planetbintang-chatgpt`.
3. Tambahkan rahasia `OPENAI_API_KEY` menggunakan perintah `npx wrangler secret put OPENAI_API_KEY`.
4. Buat token acak panjang untuk akses privat, lalu simpan sebagai rahasia `PB_CHATGPT_ACCESS_TOKEN` dengan `npx wrangler secret put PB_CHATGPT_ACCESS_TOKEN`.
5. Tetapkan variabel `OPENAI_MODEL` sesuai model yang tersedia pada proyek API.
6. Terbitkan Worker dan salin alamat HTTPS endpoint-nya. Jangan menaruh kunci OpenAI di berkas situs.

## Penggunaan
Buka aplikasi ChatGPT di PlanetBintang, masukkan alamat endpoint Worker dan token akses backend. Token akses hanya dipakai selama sesi peramban. Endpoint hanya menerima asal situs PlanetBintang yang terdaftar.

## Keamanan dan biaya
OpenAI API ditagihkan terpisah dari langganan ChatGPT. Batasi akses backend, pantau pemakaian dan biaya, rotasi rahasia, dan jangan membagikan token akses. Pembatasan asal CORS bukan pengganti autentikasi. Untuk penggunaan banyak orang, ganti token bersama dengan autentikasi pengguna dan pembatasan kuota per akun.

## Referensi
- https://developers.openai.com/api/reference/overview
- https://developers.openai.com/api/docs/guides/api-keys
- https://developers.openai.com/api/reference/resources/responses/methods/create
