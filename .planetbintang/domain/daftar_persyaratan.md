# Daftar persyaratan domain PlanetBintang

## Identitas dan kepemilikan
- Domain terdaftar dan masa aktifnya tidak kedaluwarsa.
- Pemilik memiliki akses administratif ke penyedia domain.
- Domain diverifikasi pada akun GitHub pemilik untuk mencegah pengambilalihan.
- Catatan TXT verifikasi disimpan pada DNS sesuai token yang diterbitkan GitHub.

## DNS dan jaringan
- A akar domain mengarah ke empat alamat IPv4 GitHub Pages.
- AAAA akar domain menggunakan empat alamat IPv6 GitHub Pages bila IPv6 diaktifkan.
- CNAME www mengarah langsung ke planetbintang.github.io.
- Tidak ada rekaman A, AAAA, ALIAS, ANAME, atau CNAME yang bertentangan.
- Tidak menggunakan DNS wildcard.
- Nameserver otoritatif dan propagasi DNS telah diperiksa.

## Penerbitan
- Repositori publik planetbintang/planetbintang.io.
- Cabang penerbitan io.
- Sumber penerbitan mengikuti konfigurasi GitHub Pages yang aktif.
- CNAME dipertahankan pada akar sumber cabang bila penerbitan berbasis cabang.
- Jika menggunakan alur GitHub Actions khusus, domain khusus wajib ditetapkan pada pengaturan Pages; berkas CNAME tidak menggantikan pengaturan tersebut.

## Keamanan
- Sertifikat TLS diterbitkan untuk domain utama dan nama www yang digunakan.
- Enforce HTTPS diaktifkan pada pengaturan GitHub Pages.
- Semua aset memakai HTTPS atau jalur relatif.
- Tidak ada rahasia, token, kata sandi, atau data pribadi pada repositori publik.
- Kebijakan keamanan dan kontak pelaporan tersedia.

## Browser dan perangkat
- HTML memakai UTF-8 dan metadata viewport.
- Tampilan responsif untuk telepon, tablet, dan komputer.
- Manifest aplikasi web tersedia.
- Ikon aplikasi ditambahkan sebelum instalasi PWA dipublikasikan.
- Halaman 404 tersedia.
- robots.txt dan sitemap.xml tersedia.
- Pemeriksaan DNS dan HTTPS tidak menyatakan lulus jika pemeriksaan gagal atau tidak dapat dilakukan.

## Catatan penerapan
Rekaman DNS, verifikasi TXT, pengaturan Custom domain, dan Enforce HTTPS adalah konfigurasi layanan eksternal. Berkas dalam repositori tidak dapat mengubah zona DNS penyedia domain atau menyalakan pengaturan akun GitHub Pages secara otomatis.
