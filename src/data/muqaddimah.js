/* Muqaddimah (Persiapan Membaca): unit dan isi pelajaran. Disusun pengajar (referensi mockup).
   Huruf diambil dari data L (letters.js), tidak ditulis ulang. Unit yang belum berisi materi ditampilkan "segera hadir". */
const MQ_UNITS=[
 {n:1,t:"Pengenalan Huruf",ic:"book",tujuan:["Mengenal bentuk huruf Hijaiyah","Menyebutkan nama huruf","Mengetahui arah penulisan huruf"],letters:["ب","ت","ث"]},
 {n:2,t:"Bentuk dan Nama Huruf",ic:"hp",letters:[]},
 {n:3,t:"Titik pada Huruf",ic:"target",letters:[]},
 {n:4,t:"Huruf yang Mirip",ic:"type",letters:[]},
 {n:5,t:"Ingat Huruf",ic:"book",letters:[]},
 {n:6,t:"Latihan Membaca",ic:"bulb",letters:[]},
 {n:7,t:"Ulangan",ic:"target",letters:[]}
];
/* Langkah unit: pelajaran (per huruf) lalu tiga aktivitas. Hanya unit yang sudah berisi huruf yang punya langkah. */
const muqSteps=n=>{const u=MQ_UNITS[n-1];if(!u||!u.letters.length)return[];const p=u.letters.map((c,i)=>({k:"pel",c,i}));return[...p,{k:"d1"},{k:"c2"},{k:"s3"}]};
const muqName=c=>{const x=L.find(y=>y[0]===c);return x?x[1]:c};
