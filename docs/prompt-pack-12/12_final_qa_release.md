# PROMPT 12 — Final QA & Release (Universal)

## Peran
Bertindak sebagai senior QA engineer + frontend engineer.

Jangan menambah fitur baru. Fokus memastikan aplikasi siap dipakai.

## Audit menyeluruh

### 1. Navigation
Periksa semua halaman, bottom navigation, back navigation, modal, dan transisi.

### 2. Content/API
Periksa loading, success, empty, error, retry, data tidak lengkap, dan data API yang berubah.

### 3. Detail
Periksa konten, favorit, audio jika ada, tandai hafalan, unmark, dan tombol latihan ulang.

### 4. Learning Journey
Periksa:
- 10 level.
- Level 1 terbuka.
- Level berikutnya terkunci.
- Penyelesaian level membuka level berikutnya.
- 1 level = 1 pertanyaan = 1 game.
- Level 6–10 memakai pertanyaan berbeda.
- Tidak ada Level 11.

### 5. Gameplay
Periksa arrange, guess, multiple choice, match, fill, dan memory sesuai struktur aplikasi.

Pastikan:
- Jawaban benar bekerja.
- Jawaban salah memberi feedback.
- Retry bekerja.
- Tidak ada permanent game over.
- Tidak ada double submit.
- Tidak ada audio mini-game.

### 6. Reward
Periksa:
- XP.
- Bintang.
- Unlock.
- Result screen.
- Feedback reward.
- Tidak ada reward palsu.
- Tidak ada duplicate reward.

### 7. Streak
Pastikan:
- Aktivitas belajar benar-benar selesai.
- Hari yang sama hanya dihitung sekali.
- Hari berikutnya +1.
- Lewat hari reset ke 1.
- Reload aman.
- Perbandingan menggunakan tanggal lokal.

### 8. Badge
Periksa seluruh trigger badge dan state locked/unlocked.
Pastikan badge tidak diberikan dua kali.

### 9. Statistik
Periksa:
- Completed levels.
- Persentase.
- Total stars.
- XP.
- Streak.
- Badge count.
- State 100%.

### 10. Review
Periksa:
- Materi bertanda dapat direview.
- Unmark menghilangkan tombol review.
- Review bukan Level 11.
- Review tidak mengubah progress utama.
- Review tidak melakukan farming reward.

### 11. Persistence
Uji:
- Reload.
- Tutup/buka aplikasi.
- Data kosong.
- Data storage tidak valid.
- Progress tidak hilang.
- Tidak ada duplicate state.

### 12. Responsive
Uji minimal:
- 360 px
- 390 px
- 412 px
- 768 px

Pastikan:
- Tidak overflow.
- Tidak ada elemen terpotong.
- Touch target nyaman.
- Modal tidak keluar layar.

### 13. Dark Mode
Periksa seluruh halaman dan state.

### 14. JavaScript
Cari:
- console error.
- undefined function.
- duplicate event listener.
- race condition.
- null reference.
- broken selector.
- dead code yang aman dibersihkan.
- debug log yang tidak diperlukan.

Jangan menghapus kode hanya berdasarkan asumsi. Pastikan tidak dipakai bagian lain.

## Prioritas bug
- P0 = aplikasi tidak bisa digunakan / data hilang / crash.
- P1 = fitur inti rusak.
- P2 = bug UI/UX penting tetapi workaround tersedia.
- P3 = polish/minor.

Perbaiki P0 dan P1 terlebih dahulu.

## End-to-end test
Simulasikan user baru:
1. Buka aplikasi.
2. Buka materi.
3. Tandai materi untuk belajar.
4. Masuk journey.
5. Selesaikan Level 1.
6. Periksa XP/bintang.
7. Periksa unlock Level 2.
8. Periksa streak.
9. Periksa badge.
10. Lanjut sampai Level 10.
11. Periksa statistik 100%.
12. Gunakan review.
13. Reload.
14. Pastikan seluruh progress aman.

## Acceptance
Aplikasi hanya boleh dinyatakan siap jika:
- Tidak ada P0.
- Tidak ada P1.
- Semua flow utama dapat diselesaikan.
- Progress aman.
- UI responsive.
- Tidak ada JavaScript error kritis.
- Tidak ada reward palsu.
- Tidak ada fitur baru yang diam-diam ditambahkan.

## Final report
Berikan:
- Bug yang ditemukan.
- Bug yang diperbaiki.
- Risiko yang tersisa.
- Test yang dilakukan.
- Status akhir.

Jika seluruh acceptance terpenuhi, tulis:
`READY FOR RELEASE`
