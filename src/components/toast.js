/* toast(pesan, jenis): jenis = nama reaksi (lihat components/reaksi.js). Tanpa pesan, kalimat bawaan reaksi dipakai. */
function toast(m,k){k=k||"info";const t=$("#t"),r=k&&typeof rk==="function"?rk(k,"w-9"):"",msg=m==null?(typeof rkT==="function"?rkT(k):""):m;
 t.innerHTML=r?`<span style="display:inline-flex;align-items:center;gap:8px;margin:-8px 0 -8px -10px">${r}<span>${esc(msg)}</span></span>`:esc(msg);
 t.classList.remove("hidden");clearTimeout(window.tt);window.tt=setTimeout(()=>t.classList.add("hidden"),k?2600:2000)}
