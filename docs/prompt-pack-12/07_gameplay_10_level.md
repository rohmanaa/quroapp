# PROMPT 07 — Gameplay 10 Level (Universal)

## Tujuan
Implementasikan 10 level permainan belajar.

## Aturan inti
**1 level = 1 pertanyaan = 1 game.**

Tidak boleh ada beberapa mini-game dalam satu level.

## Urutan
1. Arrange
2. Guess
3. Multiple Choice
4. Match
5. Fill
6. Arrange — pertanyaan berbeda
7. Guess — pertanyaan berbeda
8. Multiple Choice — pertanyaan berbeda
9. Match — pertanyaan berbeda
10. Memory

## Ketentuan
- Level 1 terbuka.
- Level berikutnya terkunci sampai level sebelumnya selesai.
- Jawaban salah boleh dicoba lagi.
- Jangan gunakan konsep `GAME OVER` permanen.
- Jangan membuat audio sebagai mini-game.
- Audio biasa boleh tetap ada jika memang sudah menjadi fitur aplikasi.
- Gunakan data konten aplikasi yang tersedia.
- Simpan hasil ke `localStorage`.
- Pastikan pertanyaan Level 6–10 tidak hanya menduplikasi pertanyaan Level 1–5.

## Adaptasi Universal
Untuk Iqro, `materi` dapat berupa huruf/harakat/bacaan.
Untuk doa, dapat berupa doa.
Untuk aplikasi lain, gunakan konten yang tersedia tanpa mengubah arsitektur level.
