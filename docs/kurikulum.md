# Kurikulum QURO (lapisan di atas buku Iqro)

Acuan kurikulum = buku Iqro asli (KH. As'ad Humam), lewat data `src/data/iqro1-buku.js` dan `iqro2-6-buku.js`. UI, ilustrasi, latihan, dan progres khusus QURO.
**Urutan jilid, halaman, dan baris tidak boleh diubah tanpa validasi pengajar Iqro. Audio/pelafalan juga perlu diverifikasi pengajar.**

| Entitas | Arti | Di kode |
|---|---|---|
| jilid | Iqro 1-6, punya dunia/tema (`JNAME`, `PMT`) dan topik (`JTOPIC`) | `data/iqro.js`, `stores/wizard.js` |
| halaman | halaman buku = satu level di peta | `IQ["<jilid>-<hal>"]`, `JL[j].n` |
| materi | kelompok baris dalam satu halaman (3 bagian = Belajar, Latihan, Ujian) | `wzSecs`, `WZ_TIER` |
| bacaan | satu sel/baris: teks Arab (`arabic`), Latin sebagai bantuan (`latin`), audio (`say()`) | `rowsOf`, `cellsOf` |
| latihan | soal turunan bacaan: pilih sama, dengar lalu pilih, susun, baca lalu pilih Latin | `wzQ` di `stores/wizard.js` |
| evaluasi | bintang tiap halaman/jilid (`iqQZ["p<j>-<h>"]`, `iqQZ["j<j>"]`), kunci level | `stores/quiz.js`, `stores/lock.js` |

`src/data/kurikulum.js` hanya MEMBACA data buku untuk ringkasan (huruf dasar tiap halaman, jumlah baris, perkiraan menit) yang tampil di lembar Mulai Level dan layar Level Selesai. Tidak ada urutan yang ditulis ulang.

Pemetaan pengalaman: pengenalan huruf = "Kenali bacaan", bacaan berharakat = dengarkan dan tirukan, rangkaian huruf = latihan membaca, baris berikutnya = tantangan berikutnya.
