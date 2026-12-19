# Konfigurasi domain PlanetBintang.io

## Identitas penerbitan

- Pemilik: planetbintang
- Repositori: planetbintang/planetbintang.io
- Cabang penerbitan: io
- Sumber GitHub Pages: akar repositori
- Domain utama: planetbintang.io
- Berkas pengenal domain: CNAME

## Rekaman DNS domain utama

Buat empat rekaman A berikut pada pengelola DNS domain. Nama host menggunakan @.

| Jenis | Nama | Nilai |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

Rekaman IPv6 AAAA yang direkomendasikan:

| Jenis | Nama | Nilai |
|---|---|---|
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |

## Rekaman www

Buat rekaman CNAME:

- Nama: www
- Tujuan: planetbintang.github.io

Jangan membuat rekaman CNAME pada akar domain. Jangan menggunakan rekaman DNS liar.

## Pengaturan GitHub Pages

1. Buka pengaturan repositori planetbintang/planetbintang.io.
2. Buka Pages pada bagian Code and automation.
3. Pastikan sumber penerbitan menggunakan cabang io dan folder akar.
4. Pastikan Custom domain bernilai planetbintang.io. Berkas CNAME di akar cabang io sudah disiapkan oleh sistem ini.
5. Setelah DNS terdeteksi benar, aktifkan Enforce HTTPS.

## Pemeriksaan aktivasi

- Pastikan planetbintang.io mengarah ke alamat GitHub Pages.
- Pastikan www.planetbintang.io mengarah melalui CNAME ke planetbintang.github.io.
- Pastikan GitHub Pages menampilkan domain khusus yang benar.
- Pastikan sertifikat HTTPS sudah diterbitkan.
- Perubahan DNS dapat memerlukan waktu propagasi hingga 24 jam.

## Batas akses

Kode repositori dan berkas CNAME sudah dikonfigurasi melalui akun GitHub planetbintang. Perubahan rekaman DNS harus dilakukan pada penyedia domain yang mengelola zona planetbintang.io. Jangan menyatakan domain aktif sebelum pemeriksaan DNS dan HTTPS berhasil.
