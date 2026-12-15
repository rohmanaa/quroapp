/* toast(pesan, jenis): jenis = nama reaksi (lihat components/reaksi.js). Tanpa pesan, kalimat bawaan reaksi dipakai.
   Tata letak diatur inline supaya tidak bergantung pada kelas Tailwind: satu baris, gambar 36 px, teks rata tengah. */
function toast(m,k){k=k||"info";const t=$("#t"),hasImg=k&&typeof RK!=="undefined"&&RK[k]!==undefined;
 const msg=m==null?(typeof rkT==="function"?rkT(k):""):m;
 t.style.cssText="display:flex;align-items:center;justify-content:center;gap:10px;white-space:nowrap;line-height:1.2;max-width:calc(100vw - 32px);padding:"+(hasImg?"6px 20px 6px 8px":"12px 20px")+";min-height:0";
 t.innerHTML=hasImg?`<img src="src/assets/reaksi/${k}.webp" alt="" draggable="false" style="width:36px;height:36px;object-fit:contain;flex:none;display:block"><span style="overflow:hidden;text-overflow:ellipsis">${esc(msg)}</span>`:`<span style="overflow:hidden;text-overflow:ellipsis">${esc(msg)}</span>`;
 t.classList.remove("hidden");clearTimeout(window.tt);window.tt=setTimeout(()=>t.classList.add("hidden"),hasImg?2600:2000)}
