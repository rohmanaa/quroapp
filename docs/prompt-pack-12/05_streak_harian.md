# PROMPT 05 — Streak Harian (Universal)

## Tujuan
Tambahkan streak berdasarkan aktivitas belajar yang benar-benar selesai.

## Aturan
- Streak hanya berubah ketika user menyelesaikan minimal 1 level belajar.
- Membuka aplikasi/halaman saja TIDAK dihitung.
- Gunakan tanggal lokal perangkat dengan format `YYYY-MM-DD`.
- Aktivitas pertama → streak 1.
- Aktivitas pada hari berikutnya → +1.
- Banyak level pada hari yang sama → hanya dihitung sekali.
- Jika melewati satu atau lebih hari → aktivitas berikutnya memulai streak dari 1.
- Jangan gunakan perbedaan timestamp untuk menentukan hari.
- Jangan memberi XP tambahan dari streak pada tahap ini.

## UI
Tampilkan ringkas di area Hafalan/Progress, misalnya:
`⚡35 XP   ⭐5/30   🔥3`

Berikan feedback streak hanya ketika streak berubah karena hari baru.

## Storage
Gunakan `localStorage`, misalnya objek `streakData`.

## Flow
Setelah level selesai secara valid:
`XP → Stars → Unlock → Streak`

Jangan menambahkan badge, coin, shop, lives, leaderboard, login, atau notifikasi.
