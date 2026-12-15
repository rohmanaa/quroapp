/* Catatan: style inline display:flex mengalahkan kelas .hidden, jadi saat menutup display juga di-set none (kalau tidak, toast menempel terus).
   toast(pesan, jenis): jenis = nama reaksi (lihat components/reaksi.js). Tanpa pesan, kalimat bawaan reaksi dipakai.
   Tata letak diatur inline supaya tidak bergantung pada kelas Tailwind: satu baris, gambar 36 px, teks rata tengah. */
let tLast="",tAt=0;
/* pesan yang sama tidak diulang dalam 3 detik (mis. swipe berulang di halaman terakhir, status online/offline yang berganti cepat) */
function toast(m,k){k=k||"info";const t=$("#t"),hasImg=k&&typeof RK!=="undefined"&&RK[k]!==undefined;
 const msg=m==null?(typeof rkT==="function"?rkT(k):""):m;
 const key=k+"|"+msg,now=Date.now();if(key===tLast&&now-tAt<3000)return;tLast=key;tAt=now;
 t.style.cssText="display:flex;align-items:center;justify-content:center;gap:10px;white-space:nowrap;line-height:1.2;max-width:calc(100vw - 32px);padding:"+(hasImg?"6px 20px 6px 8px":"12px 20px")+";min-height:0";
 t.innerHTML=hasImg?`<img src="src/assets/reaksi/${k}.webp" alt="" draggable="false" style="width:36px;height:36px;object-fit:contain;flex:none;display:block"><span style="overflow:hidden;text-overflow:ellipsis">${esc(msg)}</span>`:`<span style="overflow:hidden;text-overflow:ellipsis">${esc(msg)}</span>`;
 t.classList.remove("hidden");clearTimeout(window.tt);window.tt=setTimeout(()=>{t.classList.add("hidden");t.style.display="none"},hasImg?2600:2000)}
