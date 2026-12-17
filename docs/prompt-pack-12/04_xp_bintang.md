# PROMPT 04 — XP + Bintang (Universal)

## Tujuan
Implementasikan atau rapikan sistem XP dan bintang berbasis hasil belajar.

## Aturan
- XP dan bintang berasal dari penyelesaian level yang nyata.
- Jangan menampilkan reward palsu.
- Bintang maksimal mengikuti desain aplikasi; jika menggunakan 3 bintang per level, total 10 level = 30 bintang.
- Simpan progress di `localStorage`.
- Reload tidak boleh menghilangkan XP/bintang.
- Hindari double reward akibat double tap atau reload.
- Jangan membuat coin/shop/leaderboard pada tahap ini.

## Integrasi
Setelah level selesai:
1. Validasi jawaban.
2. Tentukan hasil.
3. Simpan bintang.
4. Tambahkan XP.
5. Simpan progress.
6. Update UI.

Jika sistem XP/bintang sudah ada, audit dan gunakan sistem tersebut daripada membuat sistem duplikat.
