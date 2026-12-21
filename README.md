# Visualisasi Disertasi

Konektivitas multijalur **max-product** pada graf fuzzy. Setiap halaman membahas satu pertanyaan.

[Unduh seluruh koleksi (ZIP)](https://github.com/aryafilan/visualisasi-disertasi/archive/refs/heads/main.zip), ekstrak, lalu buka **index.html** di Chrome atau Edge terbaru. Tidak memerlukan server, instalasi, atau koneksi internet. Gunakan tombol **Unduh HTML** untuk menyimpan satu halaman mandiri. Saat dibuka, halaman mandiri mulai dari keadaan awal.

## Rute presentasi

- Dasar dan RM1 — 01 → 03 → 06 → 08. Bedakan lintasan terkuat dan keluarga terbaik.
- RM2 dan RM3 — 12 → 14 → 18. Coba 2/9 dan amati dua keluarga optimal. Pada halaman 18 naikkan ua₄ hingga 1.
- RM4 — 20 → 21. Bandingkan ⅓ dengan 1 kemudian cari semua bobot pemaksimum indeks.
- Studi kasus — 23 sampai 28. Dua lintasan bebas sisi harus sama-sama mencapai 0.44.
- Pemeriksaan — 29. Bandingkan enumerasi langsung dengan pasangan per lintasan dan hasil reduksi.

## Acuan dan ketelitian

Materi mengacu pada empat rumusan masalah proposal dan contoh Bab V Teori Graf Lanjut, terutama Gambar 5.1 dan Subbab 5.5. Graf sederhana tak berarah dengan bobot sisi positif paling besar 1. Titik u dan v tetap. Rₖ menyingkat Rₖ^Π(u,v). Pergantian halaman memulai keadaan yang diperlukan untuk pertanyaan berikutnya.

Penelusuran mendalam menghasilkan lintasan sederhana. Enumerasi membentuk keluarga bebas sisi. Nilai maksimum dari kekuatan minimum semua keluarga adalah Rₖ. Kurva indeks memakai sampel tambahan di antara batas ruas. Perhitungan maksimum menggunakan batas ruas analitis. Titik nol di ujung kiri melambangkan limit. Tombol pecahan memakai nilai sebelum pembulatan.

JavaScript memakai bilangan titik mengambang dengan toleransi absolut 10⁻¹⁰. Pemeriksaan numerik tidak menggantikan bukti matematis. Halaman 13 mencontohkan perubahan lokal sebesar 0.01%. Halaman 29 memeriksa 4 keadaan × 13 sisi × 3 ukuran keluarga × 40 bobot.

## Pemeliharaan

Ubah engine.js (perhitungan), ui.js (interaksi), topics.txt (katalog) atau style.css (tampilan). Jalankan `python3 build.py` dari direktori ini untuk menghasilkan app.js dan 30 halaman HTML. Jalankan `node test.js` dengan Node.js 22 atau lebih baru. Setiap halaman memuat sendiri gambar awal, gaya, dan JavaScript. Tidak perlu membawa app.js saat menyalin HTML. Pertahankan semua HTML dalam satu folder untuk navigasi antartopik. Gunakan ikon unduh untuk membuat salinan tanpa navigasi. Untuk membangun ulang dari sumber, gunakan Python 3.10+ dan Node.js 22+.
