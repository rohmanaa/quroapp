# PROMPT 01 — Tandai sebagai Hafalan (Universal)

## Tujuan
Tambahkan kemampuan menandai konten pembelajaran sebagai materi yang ingin dipelajari/diulang, tanpa membuat halaman atau sistem baru.

## Instruksi
- Gunakan halaman detail/konten yang SUDAH ADA.
- Tambahkan tombol:
  - `🧠 Tandai sebagai Hafalan`
  - berubah menjadi `✓ Sudah Ditandai sebagai Hafalan`
- Simpan ID konten yang ditandai di `localStorage`.
- Data harus tetap ada setelah reload.
- User dapat membatalkan tanda.
- Jadikan data ini sebagai sumber untuk fitur latihan/review di tahap berikutnya.
- Jangan membuat database online.
- Jangan membuat 100 level.
- Jangan membuat mini-game baru pada tahap ini.
- Jangan mengubah bottom navigation yang sudah ada.
- Jangan merombak UI yang sudah bagus.

## Prinsip Universal
Jangan hardcode nama aplikasi, nama materi, endpoint, atau struktur data tertentu jika aplikasi target memiliki struktur berbeda. Adaptasikan ke data/model yang sudah ada.

## Acceptance
- Tombol dapat ditekan.
- Status berubah dengan benar.
- Data tersimpan setelah reload.
- Unmark bekerja.
- Tidak ada error JavaScript.
