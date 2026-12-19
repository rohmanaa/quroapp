# Audit data dan progres (langkah 2)

## Progres yang khusus Hijaiyah
- `iqro_miss`: daftar bacaan yang salah dan perlu diulang (fitur Ulangi). Ditulis oleh `src/stores/review.js` dan `wzJudge` di `src/stores/wizard.js`. Diisi per bacaan (jilid|arab). Ikut ke cadangan (`src/services/backup.js`).
  - Tindakan saat pindah: tetap terbaca oleh aplikasi Iqro selama fitur Ulangi masih ada di Iqro. Jika Ulangi pindah, kunci ini ikut pindah dan `backup.js` harus diperbarui.

## Game Hijaiyah tidak menyimpan progres sendiri
- Ketujuh game (`games/*`) hanya mengirim koin lewat `postMessage` ke aplikasi (`games/_shared/kit.js` dan `src/services/game-host.js`).
- Tidak ada kunci `localStorage` khusus game.
- Tindakan saat pindah: cukup pindahkan kode game. Koin tetap di Iqro (`iqro_coins`) kecuali aplikasi Hijaiyah punya dompet sendiri.

## Kunci bersama (tetap di Iqro, dipakai game)
- `iqro_th` (tema, dibaca `games/_shared/kit.js` dan `theme.js`).
- `iqro_coins`, `iqro_acc` (akun).

## Kunci Iqro yang tidak boleh ikut pindah
- `iqro_quiz`, `iqro_time`, `iqro_last`, `iqro_lastj`, `iqro_done`, `iqro_lock`, `iqro_chest`, `iqro_jbonus`, `iqro_materi_ok`, `iqro_pg_*`.

## Risiko
- Kunci `iqro_materi_ok` mengatur kartu "Mulai dari materi dasar" di Iqro. Jika materi dasar pindah, kartu ini perlu diganti.
- Cadangan (`backup.js`) memvalidasi semua kunci. Jika kunci dipindah, daftar `KEYS` harus diperbarui agar cadangan tidak rusak.
