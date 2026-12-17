# PROMPT 09 — Progress & Statistik (Universal)

## Tujuan
Tampilkan ringkasan perkembangan belajar menggunakan data nyata.

## Lokasi
Gunakan Profil atau area progress yang SUDAH ADA. Jangan membuat halaman baru jika tidak perlu.

## Data
Gunakan:
- `hafalanProgress` atau progress level yang setara.
- `levelStars`.
- XP.
- `streakData`.
- `badges`.

## Perhitungan
- Total level = 10.
- Completed = jumlah level yang benar-benar selesai.
- Persentase = `completed / 10 * 100`.
- Total bintang = jumlah bintang aktual, misalnya maksimal 30 jika 3 per level.
- Tampilkan XP.
- Tampilkan streak.
- Tampilkan jumlah badge.

Jangan menghitung level yang hanya unlocked sebagai completed.

## Dynamic
Jika memungkinkan, UI langsung berubah setelah level selesai tanpa reload.

## Final state
Jika semua 10 level selesai:
- Progress = 100%.
- Semua level completed.
- Statistik sesuai data sebenarnya.
