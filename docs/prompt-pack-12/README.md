# Universal 12 Prompt Pack — Learning App

Paket ini berisi 12 prompt bertahap untuk mengembangkan aplikasi edukasi anak secara modular.

## Prinsip utama

Prompt dibuat **universal**, bukan khusus Qudrot, Quro, Iqro, Doa, atau satu jenis materi tertentu.

Yang dipertahankan:
- arsitektur aplikasi yang sudah ada;
- data dan API yang sudah tersedia;
- navigation yang sudah ada;
- localStorage/progress yang sudah ada;
- UI yang sudah bagus.

Yang disesuaikan:
- nama aplikasi;
- jenis materi;
- sumber data/API;
- label dan istilah;
- visual/branding;
- bentuk pertanyaan sesuai konten.

## Urutan

1. Tandai sebagai Hafalan
2. Struktur 10 Level
3. Map / Journey Progression
4. XP + Bintang
5. Streak Harian
6. Badge / Pencapaian
7. Gameplay 10 Level
8. Reward & Feedback
9. Progress & Statistik
10. Review / Latihan Ulang
11. Final Polish UI/UX
12. Final QA & Release

## Cara pakai

Jalankan satu prompt pada satu tahap.

Jangan meminta AI coding langsung merombak seluruh aplikasi jika tahap tersebut hanya meminta satu fitur.

Sebelum tahap berikutnya:
1. Jalankan aplikasi.
2. Test fitur tahap tersebut.
3. Pastikan tidak ada error.
4. Baru lanjut ke prompt berikutnya.

## Adaptasi untuk Iqro

Contoh:
- `doa` → `huruf`, `harakat`, `bacaan`, atau `materi Iqro`.
- `hafalan` → `latihan membaca`.
- `Tandai sebagai Hafalan` → dapat diganti menjadi `⭐ Simpan untuk Latihan`.
- Game arrange → susun huruf/harakat/bacaan.
- Guess → tebak huruf/bacaan.
- Match → cocokkan huruf dengan suara/teks/gambar jika memang didukung.
- Review → latihan ulang materi yang disimpan.

Jangan mengubah konsep inti 1 level = 1 pertanyaan = 1 game.

## Catatan penting

Prompt 03 sengaja tidak memaksa redesign map. Jika aplikasi target sudah mempunyai map/journey yang bagus, pertahankan dan integrasikan data level ke dalamnya.

Prompt 07 tidak membuat audio sebagai mini-game. Audio hanya boleh menjadi fitur biasa jika aplikasi memang memilikinya.

Prompt 12 adalah QA/release terakhir dan tidak boleh digunakan untuk menambahkan fitur baru.
