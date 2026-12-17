/* Tab Iqro = peta belajar (dunia). Header: profil · progres jilid (ketuk = info jilid & sedang belajar apa) · koin.
   Kartu bisa dibalik: depan = sedang belajar, belakang = halaman terakhir. Di bawah: lompat ke jilid berikutnya. */
let iqFlip=false;
const iqStars=p=>((iqQZ["p"+jl+"-"+p])||{}).s||0;
const iqStarRow=s=>[1,2,3,4].map(i=>`<span class="${i<=s?"on":""}">${ic("star","w-5 h-5")}</span>`).join("");
V.books=()=>{if(!JL[jl]||!JL[jl].ok||!jOpen(jl)){jl=1;pn=iqLast[1]||1}
 const o=JL[jl],pct=jp(jl),cur=pmCur(jl),last=Math.max(1,maxOpen(jl)),
  matOk=(()=>{try{return localStorage.getItem("iqro_materi_ok")==="1"}catch(e){return false}})(),
  nxt=(!matOk&&jl===1)?`<button data-go="materi" class="${card} w-full flex items-center gap-3 text-left mt-4 !p-3.5"><span class="w-10 h-10 rounded-xl bg-soft grid place-items-center shrink-0 text-brand">${ic("book","w-5 h-5")}</span><div class="flex-1"><b class="block">Mulai dari materi dasar</b><small class="text-mute text-xs">Kenali huruf dan harakat dulu sebelum Iqro 1</small></div><span class="text-brand">${ic("cr")}</span></button>`:"",
  lanjut=!qOk("p"+jl+"-"+cur)?`<div id="pmgo" class="pmgo-w" data-dir="down"><div class="pmgo-i"><button data-act="pmgo" class="btn pmgo" aria-label="Lanjut ke halaman ${cur}" title="Lanjut: Halaman ${cur}">${ic("ar","w-6 h-6")}</button></div></div>`:"",
  dn=Array.from({length:o.n},(_,i)=>qOk("p"+jl+"-"+(i+1))).filter(Boolean).length,
  nj=(jl<6&&JL[jl+1]&&JL[jl+1].ok)?`<section class="iq-jump"><small>SELANJUTNYA</small><b>Iqro ${jl+1}</b><p>${JL[jl+1].n} halaman menunggumu. Yuk lanjut!</p><button data-act="wd" data-w="${jl+1}" class="iq-jbtn">LOMPAT KE SINI?</button></section>`:"";
 setTimeout(()=>{if(typeof pmGoUpd=="function")pmGoUpd()},60);
 return `<div class="iq-bar"><button data-go="profil" class="iq-av" aria-label="Profil">${ic("user","w-6 h-6")}</button><button data-act="iqinfo" class="iq-pill" aria-label="Iqro ${jl}, ${pct} persen selesai">${ic("book","w-5 h-5")}<b>Iqro ${jl}</b><small>${pct}%</small></button><span class="iq-coin" aria-label="${coins} koin">${coin("w-6 h-6")}<b>${coins}</b></span></div>
<div class="iq-flipw"><div class="iq-flip ${iqFlip?"on":""}">
 <button data-act="iqflip" class="iq-face iq-front" aria-label="Lihat halaman terakhir"><small>Sedang belajar</small><b>Iqro ${jl} · Halaman ${cur}</b><i class="bar"><span style="width:${pct}%"></span></i><em>Ketuk untuk halaman terakhir</em></button>
 <button data-act="iqflip" class="iq-face iq-back" aria-label="Kembali ke sedang belajar"><small>Halaman terakhir</small><b>Iqro ${jl} · Halaman ${last}</b><span class="iq-st">${iqStarRow(iqStars(last))}</span><em>Ketuk untuk kembali</em></button>
</div></div>
${nxt}${pathMap(jl)}${nj}<div style="height:120px" aria-hidden="true"></div>${lanjut}`};
document.addEventListener("click",e=>{const t=e.target.closest("[data-act=iqflip],[data-act=iqinfo]");if(!t)return;
 if(t.dataset.act==="iqflip"){iqFlip=!iqFlip;render();return}
 const cur=pmCur(jl);
 modal({t:"Iqro "+jl+" · "+jp(jl)+"%",p:"Kamu sedang belajar Halaman "+cur+". Lanjut dari sini?",b:"Nanti",y:"Lanjut belajar",ok:()=>wzStart(jl,cur)});
});
