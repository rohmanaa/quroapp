# PROMPT 10 — Review / Latihan Ulang (Universal)

## Tujuan
Berikan latihan ulang dari materi yang sebelumnya ditandai user sebagai materi belajar.

## Sumber
Konten yang ditandai melalui tombol `Tandai sebagai Hafalan` menjadi sumber review.

## UX
Pada detail materi yang sudah ditandai, tampilkan:
`🔄 Latihan Lagi`

Review:
- 1 materi.
- 1 latihan sederhana.
- Contoh: arrange/susun.
- Tidak menjadi Level 11.
- Tidak mengubah progress 10 level utama.

## Reward
Jika sistem reward review belum ada:
- Jangan beri XP/bintang agar tidak bisa farming reward.
- Jangan menambah streak.
- Jangan memicu badge.
- Jangan membuka level.

## Unmark
Jika user membatalkan tanda:
- Tombol review menghilang.
- Progress level utama tetap aman.
- Jangan menghapus progress utama.

Gunakan `localStorage`.
