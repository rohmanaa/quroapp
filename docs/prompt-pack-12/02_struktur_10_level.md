# PROMPT 02 — Struktur 10 Level (Universal)

## Tujuan
Buat struktur perjalanan belajar berbasis level yang dapat dipakai ulang untuk aplikasi edukasi apa pun.

## Aturan inti
- Total: 10 level.
- `1 level = 1 pertanyaan = 1 game`.
- Satu level TIDAK berisi beberapa mini-game.
- Level 1 terbuka.
- Level berikutnya terkunci sampai level sebelumnya selesai.
- Progress disimpan di `localStorage`.

## Contoh struktur
1. Susun materi — 1 pertanyaan
2. Tebak materi — 1 pertanyaan
3. Pilihan ganda — 1 pertanyaan
4. Cocokkan — 1 pertanyaan
5. Lengkapi — 1 pertanyaan
6. Susun materi — pertanyaan berbeda
7. Tebak materi — pertanyaan berbeda
8. Pilihan ganda — pertanyaan berbeda
9. Cocokkan — pertanyaan berbeda
10. Memory — 1 pertanyaan

## Data
Gunakan struktur sederhana seperti:
`{ id: 1, session: 1, type: "arrange", ... }`

Jangan gunakan array `games:["..."]` untuk satu level.

## Prinsip Universal
Nama `doa`, `iqro`, `surah`, `kosakata`, atau materi lain harus mengikuti data aplikasi target. Jangan mengunci implementasi pada satu jenis konten.
