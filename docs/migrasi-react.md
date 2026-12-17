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

---

## 10. Lampiran: Paket 12 prompt (rencana fitur belajar)

Teks lengkap ke-12 prompt dan README-nya disimpan apa adanya di `docs/prompt-pack-12/`. Paket ini bukan bagian migrasi React: isinya rencana fitur belajar yang bertahap dan universal (bisa dipakai untuk Iqro, doa, atau materi lain). Bagian ini merangkum isinya, membandingkannya dengan QURO sekarang, dan menjelaskan hubungannya dengan migrasi.

### 10.1 Ringkasan 12 tahap

| # | Tahap | Inti | Berkas |
|---|---|---|---|
| 1 | Tandai sebagai Hafalan | Tombol tandai/batal di halaman detail yang sudah ada, disimpan di `localStorage`, jadi sumber review | `01_tandai_sebagai_hafalan.md` |
| 2 | Struktur 10 Level | 10 level, **1 level = 1 pertanyaan = 1 game**, level 1 terbuka, sisanya terkunci berurutan | `02_struktur_10_level.md` |
| 3 | Map / Journey | Pakai map yang sudah ada, tampilkan Open/Locked/Completed dari data nyata, jangan redesign | `03_map_progression.md` |
| 4 | XP + Bintang | Dari hasil level nyata, tanpa reward ganda, audit sistem yang sudah ada | `04_xp_bintang.md` |
| 5 | Streak Harian | Hanya berubah saat minimal 1 level selesai, tanggal lokal `YYYY-MM-DD` | `05_streak_harian.md` |
| 6 | Badge / Pencapaian | 6 badge dari progres nyata, counter `n/6`, umpan balik sekali | `06_badge_pencapaian.md` |
| 7 | Gameplay 10 Level | Susun, tebak, pilihan ganda, cocokkan, lengkapi, ulang dengan pertanyaan berbeda, memory; tanpa game over permanen | `07_gameplay_10_level.md` |
| 8 | Reward & Feedback | Hasil level yang jujur: bintang, XP, level terbuka, badge, streak hanya jika benar-benar berubah | `08_reward_feedback.md` |
| 9 | Progress & Statistik | Completed, persen, total bintang, XP, streak, badge, dari data nyata | `09_progress_statistik.md` |
| 10 | Review / Latihan Ulang | Latihan dari materi bertanda, bukan Level 11, tanpa XP/streak/badge agar tidak bisa farming | `10_review_latihan_ulang.md` |
| 11 | Final Polish UI/UX | Konsistensi, mobile (360/390/412/768), tema terang/gelap, storage aman, performa | `11_final_polish_ui_ux.md` |
| 12 | Final QA & Release | Audit 14 area, prioritas bug P0-P3, uji alur pengguna baru, status `READY FOR RELEASE` | `12_final_qa_release.md` |

Prinsip dari README paket: jalankan satu prompt per tahap, uji dulu sebelum lanjut, pertahankan arsitektur, data, navigasi, dan UI yang sudah bagus, dan jangan merombak seluruh aplikasi untuk satu fitur. Tahap 12 tidak boleh dipakai untuk menambah fitur.

### 10.2 Perbandingan dengan QURO sekarang

Hasil pemeriksaan kode (perlu dikonfirmasi oleh Anda sebelum dijadikan keputusan):

| Tahap | Kondisi di QURO | Selisih |
|---|---|---|
| 1 Tandai Hafalan | Ada penanda halaman (`iqBM`, kunci `jilid-halaman`) di pembaca | Belum ada "hafalan" sebagai sumber latihan; penanda yang ada hanya penanda baca |
| 2 Struktur 10 Level | Satu level = satu halaman Iqro; jumlah level mengikuti `JL[j].n` per jilid, plus peti hadiah tiap 5 level dan kuis jilid di puncak | **Bertabrakan:** QURO bukan 10 level tetap, dan satu level berisi langkah per baris, bukan satu pertanyaan satu game |
| 3 Map | Peta Iqro per jilid dengan status terkunci/saat ini/selesai; sedang dirombak (lihat rencana peta) | Sudah sesuai arahnya; tinggal menjaga satu sumber data progres |
| 4 XP + Bintang | Bintang dari kuis per halaman dan syarat lulus `LOCK_MIN`; koin +1 per jawaban benar | **XP tidak ditemukan.** Bintang dan koin sudah ada |
| 5 Streak | `streakN()` menghitung hari dengan waktu belajar minimal 60 detik, ditambah pembeku streak | Aturannya berbeda (waktu belajar, bukan level selesai), dan pembeku streak adalah fitur tambahan di luar paket |
| 6 Badge | Halaman Lencana dengan daftar `BDG` yang sudah ada | Daftar dan pemicunya berbeda dari 6 badge di paket |
| 7 Gameplay | Folder `games/` berisi cari-huruf, dengar-pilih, lanjutkan-huruf, memory-huruf, susun-huruf, tebak-huruf, telusuri | Bagian tipenya mirip (susun, tebak, memory), tetapi tidak terikat ke level seperti di paket |
| 8 Reward | Hasil kuis dan wizard sudah ada | Perlu diaudit agar jujur dan tanpa reward ganda |
| 9 Statistik | Ada di Profil, Target, dan Lencana | Perlu diaudit terhadap rumus di tahap 9 |
| 10 Review | Belum ditemukan latihan ulang dari materi bertanda | Fitur baru |
| 11 Polish | Tema terang/gelap ada (`theme.js`) | Audit ulang |
| 12 QA | Tes: `smoke.js` (jsdom) dan `test-data.js` | Bisa dipakai sebagai dasar, ditambah uji alur pengguna baru dari tahap 12 |

### 10.3 Titik bentrok yang perlu diputuskan

1. **"10 level" vs peta per halaman.** README paket menegaskan agar konsep inti 1 level = 1 pertanyaan = 1 game tidak diubah. Peta QURO memakai satu halaman Iqro sebagai satu level dengan jumlah level yang berbeda tiap jilid. Pilihan:
   - **A (disarankan):** pertahankan struktur QURO. Pakai paket hanya untuk tahap yang tidak bergantung pada angka 10: 1 (hafalan), 4 (XP), 8, 9, 10, 11, 12.
   - **B:** tambahkan jalur 10 level sebagai mode terpisah (mis. "Tantangan 10 Level") di samping peta halaman. Ini fitur baru, bukan penggantian.
   - **C:** ganti struktur peta menjadi 10 level tetap. Ini perubahan besar dan memengaruhi progres pengguna yang sudah ada.
2. **XP:** belum ada. Tambahkan sebagai sistem baru (tahap 4) atau cukup bintang dan koin yang sudah ada?
3. **Streak:** pertahankan aturan sekarang (60 detik belajar dan pembeku streak) atau ikuti paket (hanya dari level selesai)? Mengubahnya akan mengubah angka streak pengguna lama.
4. **Badge:** pertahankan daftar `BDG` sekarang atau ganti ke 6 badge paket?
5. **Review (tahap 10):** sumbernya "materi bertanda". Apakah penanda baca yang ada dipakai ulang atau dibuat penanda hafalan terpisah?

### 10.4 Hubungan dengan migrasi React

- Rencana bagian 2 menyatakan fitur baru tidak ditambah selama migrasi. Paket ini berisi fitur baru, jadi urutannya:
  - **Disarankan:** kerjakan paket **setelah** Fase 4 migrasi (React stabil). Tahap 1, 4, 10 adalah fitur baru dan lebih mudah ditulis sebagai komponen dan store React daripada pada string HTML lama.
  - **Alternatif:** kerjakan lebih dulu tahap yang hanya mengaudit (8, 9, 11, 12) pada kode sekarang, tetapi hasilnya ikut tertulis ulang saat migrasi.
- **Tahap 12 dipakai ulang sebagai penerimaan migrasi.** Daftar 14 area audit, prioritas bug P0 sampai P3, dan uji alur pengguna baru dipakai di akhir Fase 4 untuk membuktikan tidak ada regresi, termasuk keamanan data `localStorage` (data kosong atau rusak, tidak ada reward ganda).
- **Aturan paket yang berlaku untuk semua fitur baru:** jangan reward palsu, jangan reward ganda, jangan hapus progres tanpa alasan, tidak ada Level 11, review tidak mengubah progres utama.
- **Cara pakai paket:** satu prompt per tahap, uji, lalu lanjut. Jangan memberi AI coding beberapa tahap sekaligus.

### 10.5 Keputusan tambahan (lanjutan bagian 8)

7. Struktur level: A, B, atau C (bagian 10.3 nomor 1)?
8. Apakah XP dibuat sebagai sistem baru?
9. Aturan streak dan daftar badge: pertahankan yang sekarang atau ikuti paket?
10. Paket dikerjakan setelah migrasi (disarankan) atau sebagian lebih dulu?
