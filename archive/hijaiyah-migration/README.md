# Arsip migrasi Hijaiyah (UNIQOF)

Status: **Pending migration**. Tidak ada yang dihapus permanen. Salinan kode materi dan game ada di `copy/`, daftar file (ukuran + hash) ada di `manifest.json`.

## Keputusan

| Fitur | Keputusan | Status di repo ini |
|---|---|---|
| 30 huruf Hijaiyah | Pindahkan | Data pindah ke `src/data/hijaiyah/letters.js` (nama global tetap, Iqro tidak berubah). Salinan asli di `copy/`. |
| Harakat | Pindahkan | Data pindah ke `src/data/hijaiyah/harakat.js`. Salinan asli di `copy/`. |
| Tanda baca lanjutan | Pindahkan (tertunda) | `src/data/tajwid.js` masih dipakai kuis Iqro (`stores/quiz.js`). Belum dipindah. |
| 7 game Hijaiyah | Pindahkan | Salinan ada di `copy/games/`. Navigasi masih mengarah ke game (Home, Ulangi, lobby). |
| Audio huruf | Ikut dipindahkan | Tidak ada file audio. Suara dari `speechSynthesis` browser (`stores/reader.js`). |
| Ilustrasi dan ikon | Ikut dipindahkan | Ikon game inline di `src/assets/emoji.js` (dipakai bersama, tetap di Iqro). |
| Data dan progres game | Audit dan siapkan migrasi | Audit selesai, lihat `audit-progres.md`. |

## Langkah yang sudah dikerjakan

1. Data huruf dan harakat dipindah ke `src/data/hijaiyah/` (index.html dan 7 halaman game diperbarui, tes lolos 212/212).
2. Audit progres selesai (`audit-progres.md`).
3. `tajwid.js` tetap di Iqro karena dipakai kuis Iqro.

## Yang belum aman dipindahkan

1. **`letters.js` dan `harakat.js` dipakai runtime Iqro.** `src/utils/helpers.js`, `src/events.js`, dan `src/stores/reader.js` membacanya. Memindahkannya sekarang akan merusak Iqro. Perlu dibuat dulu lapisan yang mengambil data dari satu tempat (misalnya `src/data/hijaiyah/`) lalu Iqro memakai lapisan itu.
2. **`tajwid.js`** dipakai latihan Iqro, bukan materi Hijaiyah murni. Perlu keputusan apakah ikut pindah atau tetap di Iqro.
3. **Navigasi Hijaiyah** ada di `src/views/books.js` (kartu "Mulai dari materi dasar"), `src/views/materi.js`, `src/views/home.js` (tile Materi dan Jelajahi), `src/views/review.js` (grid game), `src/components/games-home.js`, dan lobby `games/`. Menghapusnya hanya boleh setelah aplikasi Hijaiyah siap, sesuai catatan awal.
4. **Data dan progres game** (`iqro_miss`, `iqro_ses`, `MS`, `RV`, dan progres per game) belum diaudit. Perlu dipastikan data ini tidak hilang saat pemisahan.

## Yang bisa dipakai ulang vs perlu dikembangkan

**Bisa dipakai ulang:**
- Pengenalan huruf: `src/views/huruf.js`, `letters.js`
- Harakat: `src/views/harakat.js`, `harakat.js`
- Bunyi huruf: `speechSynthesis` (`stores/reader.js`)
- 7 game: `games/*` dan `games/_shared/` (mesin game bersama)

**Perlu dikembangkan:**
- Bentuk huruf (posisi awal, tengah, akhir): belum ada datanya.
- Makhraj: belum ada.
- Latihan menulis: `telusuri` baru mengikuti titik-titik, belum ada latihan menulis bebas.

## Isi folder ini

- `manifest.json`: daftar file per kelompok, lengkap dengan ukuran dan hash.
- `copy/`: salinan kode materi dan game Hijaiyah. Salinan ini tidak dipakai aplikasi.

## Verifikasi (langkah 3)

- Semua salinan di `copy/` cocok dengan hash di `manifest.json` (tidak ada yang hilang atau berubah).
- `src/data/hijaiyah/letters.js` dan `harakat.js` identik dengan sumber asli sebelum dipindah.
- `tajwid.js` tetap di `src/data/` karena kuis Iqro (`stores/quiz.js`) memakainya. Keputusan "Pindahkan" untuk tanda baca lanjutan ditunda sampai kuis tanda baca punya tempat sendiri.

## Keputusan yang masih menunggu Anda

1. Tanda baca lanjutan: ikut pindah beserta kuisnya, atau tetap di Iqro.
2. Navigasi Hijaiyah: dihapus setelah aplikasi Hijaiyah siap, bukan sebelumnya.

## Pembaruan: langkah 1 dan 2 dikerjakan

1. **Akses Hijaiyah disembunyikan dari navigasi Iqro** lewat flag `HIJ_NAV` di `src/data/hijaiyah/nav.js` (nilai `false`). Yang disembunyikan: kartu "Mulai dari materi dasar" di Iqro 1, tile Materi dan blok Jelajahi di Home, dan grid game di Ulangi (diganti "Segera hadir"). Kode dan data tetap ada. Untuk mengembalikan, ubah flag ke `true`.
2. **Kuis tanda baca dipindah ke arsip.** `src/views/tajwid.js` dan `src/data/tajwid.js` dipindah ke `moved/`. Di Iqro, kartu tanda baca di Materi dan kartu di `quiz-cards.js` sudah dihapus, dan `quiz.js` tidak lagi membuat soal tanda baca. `src/utils/tajwid.js` tetap di Iqro karena dipakai pewarnaan tajwid di pembaca Iqro.

Tes tetap lolos (209/209).
