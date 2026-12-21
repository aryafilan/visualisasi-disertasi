# Peta visualisasi PAS Teori Graf Lanjut

Acuan pemeriksaan tanggal 22 Desember 2026 adalah Bab I–V Teori Graf Lanjut di Project-PAS-UB, termasuk empat naskah hasil dan studi kasus jaringan komunikasi. Nomor pada tabel mengikuti katalog. Kolom awal menunjukkan materi yang sudah dapat dijelajahi pada 29 halaman pertama. Kolom tambahan menunjukkan pertanyaan yang sebelumnya belum memiliki simulasi tersendiri atau baru dijelaskan secara singkat.

| Bagian | Halaman awal | Halaman tambahan dan hal yang dapat diuji |
|---|---|---|
| Bab I dan III, hubungan rumusan masalah | 01–06 | 35 menghubungkan perubahan bobot, keluarga optimal, informasi untuk pembaruan, dan keputusan |
| Bab II, graf fuzzy dan kekuatan lintasan | 01–02 | 30 syarat keanggotaan, 31 minimum dan produk, 32 transformasi logaritma, 33 minimaks |
| Bab II, lintasan bebas sisi dan kaktus | 03–05, 11 | 34 blok dan jembatan, 36 augmentasi aliran, 40 dua siklus |
| Bab II dan IV, alat dan metode | 07–09, 15–16, 29 | 38 dominasi, 39 batas perubahan, 47 tabel dinamis, 61 pengujian per RM |
| 5.1 RM1, respons parametrik | 06–11 | 36 aliran satuan, 37 penghapusan sisi, 38 pasangan yang dapat dibuang, 39 batas perubahan nilai, 40 pembagian cabang |
| 5.2 RM2, kekritisan dan kestabilan | 12–14 | 41 lintasan terlemah, 42 ambang lokal, 43 pergantian keluarga dibandingkan dengan titik patah, 44 konstruksi pada kaktus, 63 empat jenis kekritisan |
| 5.3 RM3, representasi dan pembaruan | 15–18 | 45–46 dua contoh penyangkal, 47 rekursi tabel, 48 kompatibilitas lintasan, 49 pemilihan keluarga menurut urutan, 64 rekonstruksi pasangan |
| 5.4 RM4, indeks | 19–22 | 50 batas indeks, 51 peralihan arah, 52 batas perubahan, 53 beberapa target, 54 sisi langsung, 55 graf lengkap, 56–57 pembagian cabang dan maksimum datar, 62 prediksi lokal |
| 5.5 jaringan komunikasi | 23–28 | 58 dua interval setelah penguatan, 59 perubahan sisi kritis pada empat keadaan, 60 kenaikan bobot minimum setelah gangguan |
| Pemeriksaan komputasional | 29 | 61 membandingkan model dan enumerasi untuk setiap RM |

## Cara menggunakan peta

Ekstrak ZIP dan buka **index.html**. Cari judul atau pilih kelompok materi. Untuk demonstrasi singkat gunakan urutan berikut.

- **RM2**. Buka 43 dan pilih satu peristiwa. Bandingkan keluarga sebelum, tepat pada, dan sesudah peristiwa. Lanjutkan ke 63 untuk melihat perbedaan arah kenaikan dan penurunan.
- **RM3**. Buka 45, lalu 46. Amati informasi yang sama pada kedua graf sebelum mengubah bobot. Periksa kembali sesudah perubahan, lalu gunakan 47–49 untuk menelusuri cara memperoleh hasil.
- **Studi kasus**. Pada 58, bandingkan interval yang mempertahankan keluarga awal dengan interval yang memenuhi target. Periksa 59 dan ubah target pada 60 untuk melihat apakah pilihan perbaikan berubah.

## Batas cakupan

Setiap simulasi mengisolasi satu gagasan. Sejumlah halaman memakai graf kecil atau parameter ilustratif agar semua pilihan mudah diperiksa. Halaman 36 menampilkan urutan augmentasi pada graf contoh. Halaman 60 mengukur kenaikan bobot, tanpa model biaya rupiah. Bagian naratif, kajian pustaka, pembuktian lengkap, dan keseluruhan eksperimen berskala besar tetap dirujuk pada naskah PAS.

Pemeriksaan lokal meliputi 4.000 uji graf contoh dan 6.240 uji jaringan serta 12 nilai acuan pada skrip awal. Skrip tambahan membandingkan nilai, banyak keluarga optimal, dan hasil pemilihan menurut urutan pada 4.096 kombinasi himpunan sisi dan ukuran keluarga. Halaman 61 menyediakan 800, 76, 800, dan 200 perbandingan berturut-turut untuk RM1 sampai RM4.

## Daftar halaman tambahan

- [30 · Keanggotaan graf fuzzy](30-keanggotaan.html) — Bobot sisi mana yang diizinkan?
- [31 · Minimum dan produk](31-minimum.html) — Apakah dua aturan memilih lintasan yang sama?
- [32 · Transformasi logaritma](32-logaritma.html) — Mengapa lintasan terkuat menjadi yang terpendek?
- [33 · Panjang terpanjang](33-minimaks.html) — Bagaimana memilih dua lintasan melalui panjang logaritmik?
- [34 · Blok dan jembatan](34-blok.html) — Kapan satu jembatan membatasi seluruh jaringan?
- [35 · Dari bobot ke keputusan](35-alur.html) — Apa yang diteruskan dari satu RM ke RM berikutnya?
- [36 · Augmentasi aliran](36-aliran.html) — Bagaimana mencapai empat lintasan bebas sisi?
- [37 · Arti konstanta A](37-hapus-sisi.html) — Berapa kekuatan yang tersisa tanpa sisi pilihan?
- [38 · Dominasi pasangan](38-dominan.html) — Kapan satu pasangan selalu mengungguli yang lain?
- [39 · Batas perubahan nilai](39-batas-respons.html) — Seberapa besar kenaikan konektivitas yang mungkin?
- [40 · Dua siklus berurutan](40-kaktus.html) — Apakah hasil kali yang sama menjamin minimum yang sama?
- [41 · Himpunan sisi penentu](41-lemah.html) — Apa akibat dua lintasan terlemah yang seri?
- [42 · Ambang perubahan lokal](42-theta.html) — Sejauh mana prediksi lokal berlaku?
- [43 · Pergantian dan titik patah](43-pergantian.html) — Apakah perubahan kemiringan selalu mengganti keluarga?
- [44 · Pergantian pada kaktus](44-siklus-ganti.html) — Bagaimana pertambahan siklus memengaruhi jumlah pergantian?
- [45 · Informasi satu bobot](45-satu-bobot.html) — Cukupkah menyimpan semua pemenang awal?
- [46 · Informasi satu kurva](46-dua-bobot.html) — Bisakah dua kurva identik memberi prediksi berbeda?
- [47 · Tabel himpunan sisi](47-tabel-dp.html) — Bagaimana mengisi satu sel tabel konektivitas?
- [48 · Graf kompatibilitas](48-ambang-lintasan.html) — Lintasan mana yang dapat membentuk keluarga optimal?
- [49 · Keluarga ke-n](49-urutan.html) — Bagaimana menemukan keluarga ketiga tanpa mendaftar semuanya?
- [50 · Batas indeks](50-rasio.html) — Kapan indeks mencapai banyak lintasan bebas sisi?
- [51 · Titik peralihan indeks](51-puncak.html) — Mengapa arah perubahan indeks dapat berbalik?
- [52 · Batas perubahan indeks](52-batas-indeks.html) — Seberapa jauh indeks dapat bergeser?
- [53 · Beberapa target](53-target-ganda.html) — Adakah satu bobot yang memenuhi semua target?
- [54 · Sisi langsung](54-langsung.html) — Di posisi mana bobot sisi baru masuk ke urutan nilai?
- [55 · Graf lengkap](55-lengkap.html) — Kapan lintasan dua sisi sudah cukup pada graf lengkap?
- [56 · Pembagian tiga siklus](56-pembagian.html) — Bagaimana membagi cabang lemah agar kedua lintasan seimbang?
- [57 · Puncak datar pada kaktus](57-plateau.html) — Mengapa banyak bobot dapat memberi indeks maksimum yang sama?
- [58 · Stabilitas layanan](58-stabil-kasus.html) — Apakah mempertahankan keluarga sama dengan mempertahankan layanan?
- [59 · Perubahan sisi kritis](59-kritis-kasus.html) — Sisi mana yang menjadi kritis setelah penguatan?
- [60 · Kenaikan minimum](60-biaya-kasus.html) — Setelah gangguan, sisi mana yang paling hemat diperbaiki?
- [61 · Uji empat RM](61-uji-rm.html) — Apakah hasil hitung langsung cocok dengan rumus?
- [62 · Pengaruh lokal pada indeks](62-indeks-lokal.html) — Kapan perubahan penyebut mengalahkan kenaikan pembilang?
- [63 · Empat jenis kekritisan](63-empat-himpunan.html) — Bagaimana memperoleh semua sisi kritis tanpa mencoba setiap sisi?
- [64 · Membaca kembali pasangan](64-rekonstruksi.html) — Bisakah pasangan minimal diperoleh dari kurva saja?
