# PROMPT 11 — Final Polish UI/UX (Universal)

## Tujuan
Rapikan kualitas aplikasi tanpa mengubah logika utama.

## Jangan
- Jangan redesign total.
- Jangan mengubah arsitektur fitur.
- Jangan menghapus fitur yang sudah bekerja.
- Jangan membuat sistem baru.

## Audit
### Konsistensi
- Button.
- Card.
- Typography.
- Spacing.
- Icon.
- Radius.
- Shadow.
- State locked/open/completed.

### Mobile
- Mobile-first.
- Touch target nyaman.
- Tidak ada tombol terlalu kecil.
- Tidak ada overflow horizontal.
- Uji minimal 360, 390, 412, dan 768 px.

### Interaksi
- Micro-interaction seperlunya.
- Feedback tap jelas.
- Hindari double action.
- Loading/error/empty state jelas.

### Konten
- Detail konten memiliki hierarchy yang jelas.
- Materi RTL tetap benar bila menggunakan bahasa Arab.
- Jangan membalik array/teks Arab secara manual.
- Navigasi back tetap masuk akal.

### Theme
Audit light/dark mode:
- Kontras.
- Card.
- Text.
- Locked state.
- Modal.
- Button.

### Navigasi
Pertahankan bottom navigation aplikasi yang sudah ada.

### Storage
Pastikan `localStorage` aman:
- Tidak crash jika data kosong/rusak.
- Tidak menghapus progress tanpa alasan.
- Tidak terjadi duplicate reward.

### Performance
- Hindari render berulang yang tidak perlu.
- Bersihkan listener yang duplicate.
- Pastikan tidak ada error JavaScript.
