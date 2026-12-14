/* Reaksi maskot QURO: gambar di src/assets/reaksi/<nama>.webp, kalimat di sini (teks TIDAK menyatu dengan gambar,
   jadi mudah diubah/diterjemahkan). Pakai:
     rk("berhasil","w-24")      -> <img> maskot
     rkT("berhasil")            -> kalimatnya
     toast("teks","kesalahan")  -> toast dengan maskot (kalimat sendiri; tanpa teks = kalimat bawaan)
     modal({rk:"hadiah",...})   -> maskot di atas popup
     rkBox("notif")             -> blok tengah (maskot + kalimat) untuk keadaan kosong/galat
   Kondisi -> kalimat bawaan: */
const RK={
 berhasil:"Yeay! Kamu berhasil! 🎉", sukses:"Keren banget! 🌟", benar:"Betul! Pintar sekali!", salah:"Ups! Coba lagi, yuk!",
 notif:"Ups, belum ada kabar baru!", offline:"Waduh, internet terputus!", loading:"Tunggu sebentar, ya!", logout:"Yakin mau keluar?",
 hadiah:"Yeay! Ada hadiah untukmu!", pencapaian:"Wow, kamu luar biasa!", sedih:"Jangan menyerah, ya!", kesalahan:"Maaf, terjadi kesalahan!",
 tanya:"Hmm, apa ini?", pengingat:"Yuk, lanjut belajar!",
 /* gambar cadangan tanpa kalimat bawaan */
 info:"", bintang:"", medali:"", cemas:"", tidur:"", cinta:""};
const rkT=k=>RK[k]||"";
const rk=(k,c="w-24")=>RK[k]===undefined?"":`<img src="src/assets/reaksi/${k}.webp" alt="" class="${c}" draggable="false" style="height:auto;object-fit:contain;display:inline-block">`;
const rkBox=(k,msg,sub)=>`<section class="text-center py-6">${rk(k,"w-32")}<b class="block text-lg font-black mt-2">${esc(msg||rkT(k))}</b>${sub?`<p class="text-mute text-sm font-semibold mt-1">${esc(sub)}</p>`:""}</section>`;
/* internet mati / nyala lagi */
addEventListener("offline",()=>toast(null,"offline"));
