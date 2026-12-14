/* Maskot QURO (WebP transparan di src/assets/mascot/, gambar 2: 10 ekspresi).
   mas(kelas, mood): kelas = ukuran Tailwind (mis. "w-32"); mood = salah satu:
   senang, excited, keren, cinta, bangga, marah, kesal, sedih, kedinginan, tidur.
   Nama lama (utama, melambai, semangat, rayakan, ngantuk, bingung, iqro1..6) dipetakan ke yang baru.
   Nama yang tidak dikenal jatuh ke "senang". */
const MAS_MOOD=["senang","excited","keren","cinta","bangga","marah","kesal","sedih","kedinginan","tidur"];
const MAS_ALIAS={utama:"senang",melambai:"senang",semangat:"excited",rayakan:"bangga",ngantuk:"tidur",bingung:"kesal",iqro1:"senang",iqro2:"excited",iqro3:"keren",iqro4:"cinta",iqro5:"bangga",iqro6:"keren"};
const mas=(c="w-32",m="senang")=>{const k=MAS_ALIAS[m]||m;return `<img class="mas ${c}" src="src/assets/mascot/${MAS_MOOD.includes(k)?k:"senang"}.webp" alt="" aria-hidden="true" decoding="async" draggable="false" style="height:auto">`};
