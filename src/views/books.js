/* Tab Iqro = peta belajar (dunia). Header: profil · progres jilid (ketuk = info jilid & sedang belajar apa) · koin.
   Kartu bisa dibalik: depan = sedang belajar, belakang = halaman terakhir. Di bawah: lompat ke jilid berikutnya. */
/* baris pilihan jilid + info jilid di atas peta (referensi): chip Iqro 1-6, lalu nama dunia dan jumlah level/bintang */
function iqStrip(dn,n){const t=PMT[jl]||PMT[1];return `<div class="iq-info"><button data-act="jpick-open" class="iq-ij" aria-label="Ganti jilid Iqro, sekarang Iqro ${jl}" aria-haspopup="dialog"><img src="src/assets/iqro-badge/jilid-${jl}.png" alt="" draggable="false"><div><b>Iqro ${jl}</b><small>${JNAME[jl]}</small></div><span class="iq-chev">${ic("cr","w-4 h-4")}</span></button><div class="iq-lv" style="background:${t.pe}"><span>${dn} / ${n} Level</span>${ic("star","w-4 h-4")}<span>${tot_(n)}</span></div><button data-act="jdet" class="iq-i" aria-label="Detail Iqro ${jl}">${ic("chart","w-5 h-5")}</button></div>`}
/* jumlah bintang semua level di jilid ini */
function tot_(n){let t=0;for(let p=1;p<=n;p++)t+=((iqQZ["p"+jl+"-"+p])||{}).s||0;return t}
/* kartu "Selanjutnya" di luar peta: lompat ke jilid berikutnya */
function iqNext(){return (jl<6&&JL[jl+1]&&JL[jl+1].ok)?`<section class="iq-jump"><small>SELANJUTNYA</small><b>Lanjut ke Iqro ${jl+1}</b><button data-act="wd" data-w="${jl+1}" class="iq-jbtn">LOMPAT KE SINI?</button></section>`:""}
V.books=()=>{if(!JL[jl]||!JL[jl].ok||!jOpen(jl)){jl=1;pn=iqLast[1]||1}
 const o=JL[jl],pct=jp(jl),cur=pmCur(jl),
  matOk=(()=>{try{return localStorage.getItem("iqro_materi_ok")==="1"}catch(e){return false}})(),
  nxt=(HIJ_NAV&&!matOk&&jl===1)?`<button data-go="materi" class="${card} w-full flex items-center gap-3 text-left mt-4 !p-3.5"><span class="w-10 h-10 rounded-xl bg-soft grid place-items-center shrink-0 text-brand">${ic("book","w-5 h-5")}</span><div class="flex-1"><b class="block">Mulai dari materi dasar</b><small class="text-mute text-xs">Kenali huruf dan harakat dulu sebelum Iqro 1</small></div><span class="text-brand">${ic("cr")}</span></button>`:"",
  lanjut=!qOk("p"+jl+"-"+cur)?`<div id="pmgo" class="pmgo-w" data-dir="down"><div class="pmgo-i"><button data-act="pmgo" class="btn pmgo" aria-label="Lanjut ke halaman ${cur}" title="Lanjut: Halaman ${cur}">${ic("ar","w-6 h-6")}</button></div></div>`:"",
  dn=Array.from({length:o.n},(_,i)=>qOk("p"+jl+"-"+(i+1))).filter(Boolean).length;

 setTimeout(()=>{if(typeof pmGoUpd=="function")pmGoUpd()},60);
 return `${iqPick?jpickHTML():""}
${iqStrip(dn,o.n)}${nxt}${pathMap(jl)}${iqNext()}<div style="height:120px" aria-hidden="true"></div>${lanjut}`};
document.addEventListener("click",e=>{const jd=e.target.closest("[data-act=jdet]");if(jd){go("jdetail");return}
 const j=e.target.closest("[data-act=jpick-sel]"),dn=e.target.closest("[data-act=jdone]"),op=e.target.closest("[data-act=jpick-open]"),cl=e.target.closest("[data-act=jpick-x]");
 if(op){iqPick=true;render();return}
 if(cl){iqPick=false;render();return}
 if(j){jl=+j.dataset.w;pn=iqLast[jl]||1;iqPick=false;render();pmScroll();return}
 if(dn){const nx=+dn.dataset.next;if(nx){jl=nx;pn=1;QZ=null;go("books")}else{QZ=null;go("books")}return}
 const t=e.target.closest("[data-act=iqinfo]");if(!t)return;
 const cur=pmCur(jl);
 modal({t:"Iqro "+jl+" · "+jp(jl)+"%",p:"Kamu sedang belajar Halaman "+cur+". Lanjut dari sini?",b:"Nanti",y:"Lanjut belajar",ok:()=>wzStart(jl,cur)});
});
