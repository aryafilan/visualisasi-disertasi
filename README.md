# Visualisasi Disertasi

Konektivitas multilintasan **max-product** pada graf fuzzy. Setiap halaman membahas satu pertanyaan.

[Unduh seluruh koleksi (ZIP)](https://github.com/aryafilan/visualisasi-disertasi/archive/refs/heads/main.zip), ekstrak, lalu buka **index.html** di Chrome atau Edge terbaru. Tidak memerlukan server, instalasi, atau koneksi internet. Gunakan tombol **Unduh HTML** untuk menyimpan satu halaman mandiri. Saat dibuka, halaman mandiri mulai dari keadaan awal.

## Peta 64 visualisasi

Buka [peta materi PAS Teori Graf Lanjut](AUDIT-PAS.md) untuk mencocokkan subbab dan nomor halaman. Katalog menyediakan pencarian dan filter. Halaman 30–64 melengkapi 29 halaman awal. Coba halaman 43 untuk membedakan pergantian keluarga dan titik patah, 46 untuk menguji kecukupan satu kurva, dan 58 untuk membandingkan kestabilan keluarga dengan ambang layanan.

## Rute presentasi

- Dasar dan RM1 — 01 → 03 → 06 → 08. Bedakan lintasan terkuat dan keluarga terbaik.
- RM2 dan RM3 — 12 → 14 → 18. Coba $\frac{2}{9}$ dan amati dua keluarga optimal. Pada halaman 18 naikkan $ua_4$ hingga 1.
- RM4 — 20 → 21. Bandingkan $\frac{1}{3}$ dengan 1 kemudian cari semua bobot pemaksimum indeks.
- Studi kasus — 23 sampai 28. Dua lintasan bebas sisi harus sama-sama mencapai $0.44$.
- Pemeriksaan — 29. Bandingkan enumerasi langsung dengan pasangan per lintasan dan hasil reduksi.

## Acuan dan ketelitian

Materi mengacu pada empat rumusan masalah proposal dan contoh Bab V Teori Graf Lanjut, terutama Gambar 5.1 dan Subbab 5.5. Graf sederhana tak berarah dengan bobot sisi positif paling besar 1. Titik u dan v tetap. $R_k$ menyingkat $R_k^{\Pi}(u,v)$. Pergantian halaman memulai keadaan yang diperlukan untuk pertanyaan berikutnya.

Penelusuran mendalam menghasilkan lintasan sederhana. Enumerasi membentuk keluarga bebas sisi. Nilai maksimum dari kekuatan minimum semua keluarga adalah $R_k$. Kurva indeks memakai sampel tambahan di antara batas ruas. Perhitungan maksimum menggunakan batas ruas analitis. Titik nol di ujung kiri melambangkan limit. Tombol pecahan memakai nilai sebelum pembulatan.

JavaScript memakai bilangan titik mengambang dengan toleransi absolut $10^{-10}$. Pemeriksaan numerik tidak menggantikan bukti matematis. Halaman 13 mencontohkan perubahan lokal sebesar 0.01%. Halaman 29 memeriksa 4 keadaan × 13 sisi × 3 ukuran keluarga × 40 bobot.

## Notasi matematika

Setiap HTML menyertakan KaTeX 0.16.6 secara lokal (lisensi MIT, lihat KATEX-LICENSE.txt). Ekspresi LaTeX dirender menjadi MathML, termasuk nilai saat parameter berubah. Gunakan peramban modern dengan dukungan MathML. Berkas math.js mengatur notasi dan gallery.py membangun halaman katalog.

## Pemeliharaan

Ubah engine.js (perhitungan), ui.js (interaksi), topics.txt (katalog) atau style.css (tampilan). Jalankan `python3 build.py` dari direktori ini untuk menghasilkan app.js dan 65 berkas HTML termasuk katalog. Halaman 30–64 memakai tambahan `additional.py`, `additional.js`, `additional.txt`, `defaults.js`, dan `more.css`. Jalankan `node test.js` dan `node test-additional.cjs` dengan Node.js 22 atau lebih baru. Setiap halaman memuat sendiri gambar awal, gaya, dan JavaScript. Tidak perlu membawa app.js saat menyalin HTML. Pertahankan semua HTML dalam satu folder untuk navigasi antartopik. Gunakan ikon unduh untuk membuat salinan tanpa navigasi. Untuk membangun ulang dari sumber, gunakan Python 3.10+ dan Node.js 22+.
