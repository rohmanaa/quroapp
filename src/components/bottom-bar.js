/* Inti: navigasi (go), render, bar bawah, modal, toast */
const B={vs:"home",account:"profile",avatar:"profile",badges:"profile",leaderboard:"community",about:"profile",theme:"profile",daily:"home",shop:"home",huruf:"books",harakat:"books",bookdetail:"books",reader:"books",share:"profile",friends:"profile",progress:"profile",target:"profile",notifications:"profile",audio:"profile",privacy:"profile",welcome:"login",onboard:"welcome",save:"home",quiz:"books",wizard:"books",materi:"home",muq:"materi",muqu:"muq",quizres:"books",tajwid:"books"};
/* Urutan tab: Iqro sengaja di tengah (indeks 2) */
/* Tab yang belum tersedia: label tetap tampil, ketuk = pesan "segera hadir" (tidak pindah layar) */
const SOON={};
/* Layar game tampil di tab Main (review) */
const TS=()=>S==="game"||S==="games"?"review":S;
const TABS=[["home","Home","home"],["review","Main","play"],["books","Iqro","book"],["community","Komunitas","users"],["profile","Profil","user"]];
function bar(){
  const au=["login","reg","wizard","welcome","onboard","save","vs"].includes(S)||(S==="review"&&RV&&RV.i<RV.qs.length);$("nav").style.display=au?"none":"";document.querySelector("header").style.display=au?"none":"";if(au)return;
  if(!B[S]){const bi=$("#bi");bi.style.width="";bi.style.padding="";if(bi.dataset.m==="tabs"&&bi.children.length===TABS.length){[...bi.children].forEach((b,i)=>{const on=TS()===TABS[i][0],sp=b.firstElementChild;b.classList.toggle("text-brand",on);b.classList.toggle("tbn-on",on);b.classList.toggle("text-mute",!on);sp.classList.toggle("-translate-y-0.5",on);sp.style.filter=on?"":"grayscale(1)";sp.style.opacity=on?"":".5"});return}bi.dataset.m="tabs";bi.innerHTML=TABS.map(([k,l,i])=>`<button data-go="${k}" class="tbn flex-1 flex flex-col items-center gap-0.5 text-[11px] font-extrabold ${TS()===k?"text-brand tbn-on":"text-mute"}"><span class="px-4 py-1 rounded-2xl ${TS()===k?"-translate-y-0.5":""}" style="${TS()===k?"":"filter:grayscale(1);opacity:.5"}">${ikm(i,"w-7 h-7")}</span>${l}</button>`).join("");return}
  const back=`<button data-back class="w-11 h-11 shrink-0 rounded-full bg-soft text-brand grid place-items-center" aria-label="Kembali">${ic("al")}</button>`;
  const x={bookdetail:JL[jl].ok?`<button data-act="wzcont" class="btn flex-1">Lanjut belajar</button><button data-go="reader" class="ib" aria-label="Baca halaman">${ic("book")}</button>`:`<button data-act="soon" class="btn flex-1 opacity-60">Segera hadir</button>`,
  reader:`<span class="flex-1"></span><button data-act="next" class="ib" aria-label="Halaman berikutnya">${ic("cl")}</button><button data-act="pick" class="px-4 h-11 rounded-full bg-soft text-brand text-sm font-black inline-flex items-center justify-center gap-1" aria-label="Pilih halaman">${pn} / ${JL[jl].n}${ic("cd","w-4 h-4")}</button><button data-act="prev" class="ib" aria-label="Halaman sebelumnya">${ic("cr")}</button>`}[S];
  $("#bi").dataset.m="x";$("#bi").innerHTML=back+(x||"");$("#bi").style.width=x?"":"fit-content";$("#bi").style.padding=x?"":"8px";
}
