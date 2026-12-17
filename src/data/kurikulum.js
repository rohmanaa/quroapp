/* Lapisan kurikulum QURO = TURUNAN dari data buku Iqro (src/data/iqro*-buku.js). Urutan jilid, halaman, dan baris tidak diubah.
   Model: jilid (1-6) > halaman (level di peta) > materi (bagian 1/3 dari baris halaman) > bacaan (teks Arab + suara) > latihan (soal, stores/wizard.js) > evaluasi (bintang, iqQZ).
   Fungsi di sini hanya MEMBACA data; validasi isi dan pelafalan tetap oleh pengajar Iqro. Lihat docs/kurikulum.md. */
const KR_HRF=/[\u0621-\u064A]/g,KR_NORM={"\u0623":"\u0627","\u0625":"\u0627","\u0622":"\u0627","\u0671":"\u0627","\u0624":"\u0648","\u0626":"\u064A","\u0649":"\u064A"};
/* huruf dasar (tanpa harakat) yang muncul di halaman, urut kemunculan; null bila halaman belum dimuat */
function krHuruf(j,p,max){const pg=IQ[j+"-"+p];if(!pg||!pg.content)return null;const out=[];
  pg.content.forEach(c=>(String(c.arabic||"").match(KR_HRF)||[]).forEach(h=>{h=KR_NORM[h]||h;if(!out.includes(h))out.push(h)}));return out.slice(0,max||4)}
/* ringkasan satu halaman: dipakai lembar Mulai Level dan layar Level Selesai */
function krMateri(j,p){const pg=IQ[j+"-"+p],ok=!!(pg&&pg.content),baris=ok?rowsOf(pg).length:0;
  return{jilid:j,halaman:p,topik:typeof JTOPIC!=="undefined"?JTOPIC[j]:"",huruf:krHuruf(j,p)||[],baris,menit:Math.max(2,Math.round(baris*.4))}}
