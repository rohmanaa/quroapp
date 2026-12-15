/* Maskot: burung hud-hud, memakai gambar reaksi baru (src/assets/reaksi/*.webp).
   mas(kelas, mood): kelas = ukuran Tailwind (mis. "w-32"); mood = id maskot (lihat MAS_MAP / src/data/shop.js).
   masSrc(mood) = alamat gambarnya. id yang tidak dikenal jatuh ke "utama". Id lama (iqro1..6 dst.) tetap dipakai
   supaya maskot yang sudah dibeli pemain tidak hilang; hanya gambarnya yang diganti. */
const MAS_MAP={utama:"berhasil",melambai:"pengingat",senang:"cinta",semangat:"pencapaian",ngantuk:"tidur",bingung:"tanya",sedih:"sedih",rayakan:"medali",iqro1:"bintang",iqro2:"hadiah",iqro3:"sukses",iqro4:"benar",iqro5:"info",iqro6:"cemas"};
const masSrc=m=>"src/assets/reaksi/"+(MAS_MAP[m]||MAS_MAP.utama)+".webp";
const mas=(c="w-32",m="utama")=>`<img class="mas ${c}" src="${masSrc(m)}" alt="" aria-hidden="true" decoding="async" draggable="false" style="height:auto">`;
