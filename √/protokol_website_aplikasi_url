/* PROTOKOL WEBSITE APLIKASI URL
   Sistem operasional terpadu PlanetBintang dan PutihBiru.
   Bahasa antarmuka dan dokumentasi: Bahasa Indonesia.
   Tidak menghapus atau mengubah berkas lain.
*/
(function (akar) {
  "use strict";

  const versi = "1.0.0";
  const nama = "Protokol Website Aplikasi URL";
  const kelompok = {
    identitas: {
      nama: "Identitas",
      fungsi: ["identitas", "merek", "pengguna", "hak akses", "verifikasi"],
      periksa(data) {
        if (!data || typeof data !== "object") throw new TypeError("Data identitas harus berupa objek.");
        return { sah: Boolean(data.nama), nama: String(data.nama || ""), merek: String(data.merek || "PlanetBintang") };
      }
    },
    arsitektur: {
      nama: "Arsitektur",
      fungsi: ["backend", "frontend", "basis data", "runtime", "antarmuka"],
      status() {
        return { tersedia: true, lingkungan: typeof window === "undefined" ? "peladen" : "peramban" };
      }
    },
    pengelolaan: {
      nama: "Pengelolaan",
      fungsi: ["berkas", "folder", "proses", "pengguna", "konfigurasi"],
      proses: new Map(),
      mulai(kunci, tugas) {
        if (typeof tugas !== "function") throw new TypeError("Tugas harus berupa fungsi.");
        this.proses.set(String(kunci), { keadaan: "berjalan", mulai: Date.now() });
        return Promise.resolve().then(tugas).finally(() => {
          const catatan = this.proses.get(String(kunci));
          if (catatan) catatan.keadaan = "selesai";
        });
      },
      daftar() { return Array.from(this.proses, ([kunci, nilai]) => ({ kunci, ...nilai })); }
    },
    kecerdasan: {
      nama: "Kecerdasan Buatan",
      fungsi: ["AIREBER", "AICAIR", "ChatGPT", "GPT Codex", "agen AI"],
      penyedia: new Map(),
      daftarkan(namaPenyedia, pemanggil) {
        if (typeof pemanggil !== "function") throw new TypeError("Penghubung AI harus berupa fungsi.");
        this.penyedia.set(String(namaPenyedia), pemanggil);
      },
      async jalankan(namaPenyedia, masukan) {
        const pemanggil = this.penyedia.get(String(namaPenyedia));
        if (!pemanggil) throw new Error("Penyedia AI belum dikonfigurasi: " + namaPenyedia);
        return pemanggil(masukan);
      }
    },
    komunikasi: {
      nama: "Komunikasi",
      fungsi: ["protokol", "jaringan", "API", "pesan", "sinkronisasi"],
      async minta(url, pilihan = {}) {
        if (typeof fetch !== "function") throw new Error("Fungsi jaringan tidak tersedia pada lingkungan ini.");
        const alamat = new URL(url, akar.location && akar.location.href ? akar.location.href : undefined);
        if (!["http:", "https:"].includes(alamat.protocol)) throw new Error("Protokol alamat tidak diizinkan.");
        const jawaban = await fetch(alamat.href, { ...pilihan, credentials: pilihan.credentials || "same-origin" });
        if (!jawaban.ok) throw new Error("Permintaan gagal dengan status " + jawaban.status);
        return jawaban;
      }
    },
    keamanan: {
      nama: "Keamanan",
      fungsi: ["autentikasi", "otorisasi", "validasi", "audit", "integritas"],
      audit: [],
      catat(peristiwa, rincian = {}) {
        const baris = { waktu: new Date().toISOString(), peristiwa: String(peristiwa), rincian };
        this.audit.push(baris);
        if (this.audit.length > 500) this.audit.shift();
        return baris;
      },
      wajibAda(nilai, namaBidang) {
        if (nilai === undefined || nilai === null || nilai === "") throw new Error("Bidang wajib belum diisi: " + namaBidang);
        return nilai;
      },
      ringkasanAudit() { return this.audit.slice(); }
    },
    pengembangan: {
      nama: "Pengembangan",
      fungsi: ["penulisan kode", "konfigurasi", "integrasi", "pengujian", "perbaikan"],
      uji(namaUji, pemeriksaan) {
        const lulus = Boolean(pemeriksaan());
        const hasil = { nama: String(namaUji), lulus, waktu: new Date().toISOString() };
        kelompok.keamanan.catat("pengujian", hasil);
        return hasil;
      }
    },
    publikasi: {
      nama: "Publikasi",
      fungsi: ["GitHub", "cabang", "GitHub Pages", "domain", "DNS", "deployment"],
      alamat(alamat) {
        const hasil = new URL(String(alamat));
        if (!["http:", "https:"].includes(hasil.protocol)) throw new Error("Alamat publikasi harus menggunakan HTTP atau HTTPS.");
        return hasil.href;
      },
      periksa() { return { siap: true, tindakan: "Pemeriksaan lokal; penerbitan memerlukan kredensial dan persetujuan terpisah." }; }
    },
    data: {
      nama: "Data dan Penyimpanan",
      fungsi: ["data utama", "data publik", "data privat", "indeks", "pemulihan"],
      simpan(kunci, nilai) {
        const teks = JSON.stringify(nilai);
        if (akar.localStorage) akar.localStorage.setItem("pb:" + kunci, teks);
        else this.simpanan.set(String(kunci), teks);
        return true;
      },
      ambil(kunci, bawaan = null) {
        const teks = akar.localStorage ? akar.localStorage.getItem("pb:" + kunci) : this.simpanan.get(String(kunci));
        return teks === null || teks === undefined ? bawaan : JSON.parse(teks);
      },
      simpanan: new Map()
    },
    standarisasi: {
      nama: "Standarisasi",
      fungsi: ["Bahasa Indonesia", "penamaan", "struktur berkas", "kode", "antarmuka"],
      namaBerkas(namaBerkas) {
        const hasil = String(namaBerkas).trim();
        if (!hasil || /[\\/]/.test(hasil)) throw new Error("Nama berkas harus berupa satu nama tanpa pemisah jalur.");
        return hasil;
      },
      bahasa: "id-ID",
      formatTanggal(nilai = new Date()) { return new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeStyle: "medium" }).format(new Date(nilai)); }
    }
  };

  const sistem = {
    nama, versi, kelompok,
    daftar() {
      return Object.entries(kelompok).map(([kunci, nilai]) => ({
        kunci, nama: nilai.nama, fungsi: nilai.fungsi.slice(), aktif: true
      }));
    },
    status() {
      return { nama, versi, aktif: true, jumlahSistem: Object.keys(kelompok).length, lingkungan: kelompok.arsitektur.status() };
    },
    hubungkan(target = akar) {
      target.PBProtokolWebsiteAplikasiURL = sistem;
      if (typeof document !== "undefined") {
        document.dispatchEvent(new CustomEvent("pb:protokol-siap", { detail: sistem.status() }));
      }
      return sistem.status();
    }
  };

  sistem.hubungkan();
  if (typeof module !== "undefined" && module.exports) module.exports = sistem;
})(typeof globalThis !== "undefined" ? globalThis : this);
