# Rencana migrasi QURO ke React (dan Capacitor)

Dokumen ini rencana, belum ada kode yang diubah. Keputusan yang perlu Anda ambil ada di bagian 8.

## 1. Kondisi sekarang (dihitung dari repo)

- 34 layar (`src/views`), 15 komponen, 10 store, 10 layanan, 12 berkas data.
- Sekitar 1.800 baris JS, tetapi banyak baris sangat panjang (template string dan logika dicampur). Angka baris menyesatkan; ukuran sebenarnya lebih besar.
- 206 baris CSS, ditambah Tailwind yang dikompilasi (`tailwind.in.css`).
- `index.html` memuat 78 `<script>` secara berurutan. Semua berbagi variabel global (`U`, `coins`, `iqT`, `dk`, `V`, dan lain-lain).
- Layar dibuat dengan string HTML (`V.nama=() => \`...\``) dan dipasang lewat `innerHTML`. Navigasi lewat atribut `data-go` dan `data-act`.
- 30 kunci `localStorage` (`iqro_*`), plus sinkronisasi ke Supabase (`services/cloud.js`).
- Service worker dibuat oleh `tools/make-sw.js` dari `sw.template.js`. Setiap rilis mengubah hash dan versi.
- Tes: `tests/smoke.js` (429 baris, jsdom, 180 pemeriksaan) dan `tools/test-data.js`, plus `tools/test-ikon.js`.

Implikasi: ini bukan aplikasi kecil. Migrasi mengubah cara semua layar ditulis, jadi harus bertahap.

## 2. Tujuan

1. Setiap layar menjadi komponen React dengan state yang jelas, bukan string HTML.
2. Data pengguna (`iqro_*`, akun, progres) tidak hilang untuk pengguna yang sudah ada.
3. Fitur dan tampilan tetap sama selama migrasi (regresi nol). Tes yang ada tetap lolos.
4. Hasil akhir bisa dibungkus Capacitor (Android dulu) tanpa menulis ulang lagi.

Bukan tujuan: merombak desain, mengubah format data, atau menambah fitur baru selama migrasi.

## 3. Arsitektur target

- **Build:** Vite + React + TypeScript (disarankan). Keluaran statis, tetap PWA.
- **Routing:** React Router dengan rute yang sama seperti sekarang (`home`, `books`, `reader`, `leaderboard`, dan seterusnya), supaya tautan dan `history` tetap bekerja.
- **State:** store yang sekarang (`progress`, `shop`, `chest`, `freeze`, `quiz`, `lock`, `community`) dipetakan ke Zustand (atau Context + reducer). Fungsi murni dalam file store dipertahankan dan diuji langsung.
- **Data statis:** `src/data/*.js` tetap sebagai modul ES, diimpor secara lazy per fitur (`iqro-lazy.js` sudah konsep ini).
- **Gaya:** Tailwind tetap. Kelas dan token warna yang sudah ada dipertahankan, jadi tampilan tidak berubah.
- **Layanan:** `cloud.js`, `backup.js`, `offline.js`, `update.js` dipindah apa adanya dulu, lalu dibungkus hook.
- **Service worker:** `make-sw.js` diadaptasi untuk output Vite (daftar berkas dari hasil build, bukan dari `index.html`).
- **Ikon keadaan:** `ikon-status.js` dan `app-icon.js` menjadi satu hook `useAppIcon()`. Pengait `window.Capacitor` tetap ada.

## 4. Pemetaan dan urutan kerja

Bertahap, tiap fase harus lolos tes sebelum lanjut.

**Fase 0: Persiapan (1 minggu)**
- Buat cabang `migrasi-react`. `main` tidak disentuh.
- Bekukan baseline: rekam tangkapan layar setiap layar utama dari versi sekarang sebagai referensi regresi.
- Tambahkan tes end-to-end (Playwright) untuk alur kritis: daftar/masuk, belajar satu halaman, kuis, toko, peti, leaderboard.

**Fase 1: Kerangka (1 minggu)**
- Vite + React + TS, Tailwind, router, shell (header, bottom bar, toast, modal, reaksi).
- Jalankan bersama versi lama: rute yang belum dipindah tetap dimuat dari halaman lama (iframe atau mount terpisah). Ini menjaga aplikasi tetap bisa rilis.

**Fase 2: Store dan logika (2 minggu)**
- Pindahkan `state.js`, `progress.js`, `reader.js`, `quiz.js`, `wizard.js`, `shop.js`, `chest.js`, `freeze.js`, `lock.js`, `community.js` ke modul TS murni. Tes unit per fungsi.
- Pastikan semua kunci `localStorage` dibaca dengan format yang sama (lihat bagian 6).

**Fase 3: Layar, bertahap (4 sampai 6 minggu)**
Urutan dari yang paling sederhana dan paling sedikit ketergantungan:
1. Layar statis: tentang, privasi, profil, pengaturan, tema.
2. Keadaan dan kartu: home, target, streak, absen, lencana, ikon.
3. Iqro dan pembaca: books, materi, huruf, harakat, reader, peta Iqro.
4. Latihan dan kuis: latihan, wizard, quiz, quizres, tajwid.
5. Sosial: community, reels, friends, leaderboard, reaksi, shop.
6. Game: games, game (ada `games/` berisi 10 game yang harus tetap utuh; lihat bagian 7).
- Setiap layar dipindah dalam satu PR, dibandingkan dengan tangkapan layar baseline.

**Fase 4: Pembersihan (1 minggu)**
- Hapus `index.html` dengan 78 script, `V.x=` dan string HTML, helper global yang tidak dipakai.
- Hapus rute jembatan dari fase 1.

**Fase 5: Capacitor Android (2 minggu)**
- Bungkus hasil build. Plugin `QuroIcon` (activity-alias) ditulis sebagai plugin Capacitor resmi.
- Uji di HP nyata: ikon keadaan, notifikasi, offline, login.

Perkiraan total: sekitar 3 sampai 4 bulan dengan satu pengembang penuh waktu. Ini perkiraan kasar dan bisa berubah setelah fase 0.

## 5. Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Data pengguna hilang saat kunci `localStorage` berubah | Tinggi | Tidak mengubah nama kunci. Jika perlu, migrasi dengan versi data dan uji dengan data lama. |
| Regresi visual | Sedang | Tangkapan layar baseline per layar, dibandingkan tiap PR. |
| Service worker menyimpan versi lama | Sedang | Uji pembaruan dari versi lama ke baru di perangkat. |
| Tes jsdom lama tidak cocok dengan React | Sedang | Tes diganti Playwright per alur, tes unit untuk logika murni. |
| Fitur lama terlewat (ada 34 layar) | Sedang | Daftar fitur dari `routes.js` dan `main.js` dicentang satu per satu. |
| Ikon native tidak bisa diuji di sini | Tinggi | Uji di HP fisik setelah fase 5. |
| Kode minified-style sulit dibaca saat dipindah | Sedang | Format ulang saat dipindah, tapi tanpa mengubah logika. |

## 6. Data dan kompatibilitas

- Semua kunci `iqro_*` tetap sama selama migrasi. Pengguna lama tidak perlu login ulang atau kehilangan progres.
- Jika perlu bentuk data baru, tambahkan kunci `iqro_v2_*` dan migrasi sekali jalan, dengan cadangan sebelum migrasi.
- Akun dan sinkronisasi Supabase tidak berubah skemanya (`supabase/schema.sql`).

## 7. Game

Folder `games/` (10 game) sudah berupa aplikasi terpisah yang dimuat lewat `game-host.js`. Pilihan:
- **Opsi A (disarankan):** game tetap berupa halaman terpisah di dalam aplikasi, dimuat lewat iframe seperti sekarang. Tidak perlu ditulis ulang di React. Paling cepat.
- **Opsi B:** game dipindah ke komponen React satu per satu. Mahal dan tidak perlu untuk tujuan migrasi ini.

## 8. Keputusan yang perlu Anda ambil

1. **Tujuan React:** cukup React + Vite (disarankan), atau ingin Next.js (butuh server, tidak cocok untuk aplikasi offline ini)?
2. **TypeScript:** ya (disarankan) atau JavaScript saja?
3. **Game:** Opsi A atau B?
4. **Capacitor:** Android dulu, iOS nanti (disarankan)?
5. **Jadwal:** apakah fitur baru boleh ditunda selama migrasi, atau dikerjakan paralel?
6. **Tampilan:** harus identik piksel demi piksel, atau boleh rapikan kecil?

## 9. Langkah berikutnya

Setelah Anda menjawab bagian 8, saya bisa:
1. Membuat cabang `migrasi-react` dan fase 0 (baseline tangkapan layar, daftar fitur, rencana tes Playwright).
2. Menyiapkan kerangka Vite + React + TS di cabang itu tanpa menyentuh `main`.
