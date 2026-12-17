/* Wizard belajar per halaman (gaya Duolingo). Tiap BARIS halaman dipelajari penuh (semua bacaan di baris diketuk), lalu dijawab.
   Baris dibagi 3 bagian; tiap bagian yang lulus (>= 66% benar) = 1 bintang, semua benar = 4 bintang.
   Memakai ulang mesin kuis (QZ, qzFinish, kunci level): hasilnya disimpan sebagai bintang kuis halaman ("p<jilid>-<hal>").
   NOTE FOR AI: huruf Arab = RTL, jangan membalik urutan sel; baris dirender lewat rowsOf()/cellH(). */
LRN.push("wizard");
/* batas akhir tiap bagian (indeks baris), 3 bagian sebisa mungkin sama besar */
const wzSecs=n=>[...new Set([Math.round(n/3)-1,Math.round(2*n/3)-1,n-1].filter(x=>x>=0))].sort((a,b)=>a-b);
/* hasil satu bagian: c benar dari t, lulus bila >= 66% */
function wzSec(W,k){const e=W.ends[k],s=k?W.ends[k-1]+1:0;let c=0;for(let i=s;i<=e;i++)if(W.res&&W.res[i])c++;const t=e-s+1;return{c,t,pass:c/t>=.66}}
/* semua bacaan di baris aktif sudah diketuk (didengar) */
const wzHeardAll=()=>!!QZ&&QZ.rows[QZ.i].every(c=>QZ.heard[QZ.i+"-"+c.order_id]);
function wzStart(j,p){
  jl=j;pn=p;
  if(needBook(jl))return bookGate(()=>wzStart(j,p));
  loadPg(jl,pn);const pg=curPg();if(!pg)return toast("Halaman belum dimuat, coba lagi");
  const pool=cellsOf(pg).map(c=>String(c.latin).trim());
  let st=[];rowsOf(pg).forEach(r=>{const v=r.filter(c=>c.arabic&&String(c.latin||"").trim());if(v.length)st.push({r,c:v[Math.floor(Math.random()*v.length)]})});
  if(!st.length||pool.length<1)return toast("Halaman ini belum bisa dilatih");
  iqDN[jl+"-"+pn]=1;try{localStorage.setItem("iqro_lastts",Date.now())}catch(e){}persist();stopSeq();
  QZ={kind:"p",jl,pn,w:1,ph:0,got:0,qs:st.map(s=>mkQ(s.c,pool)),rows:st.map(s=>s.r),ends:wzSecs(st.length),res:[],brk:false,heard:{},i:0,pick:-1,right:0,stars:0,fresh:[]};
  go("wizard");
}
/* topik tiap jilid (untuk "Tujuan Belajar") */
const JTOPIC={1:"huruf bertanda fathah",2:"huruf bertanda kasrah dan dhammah",3:"bacaan panjang (mad)",4:"sukun dan tanwin",5:"tasydid",6:"gabungan semua tanda baca dan ujian"};
/* lembar "Mulai Level" (referensi): tema dunia, nomor level, tujuan belajar, bintang yang sudah didapat, tombol Mulai Belajar */
function lvSheet(p){const t=PMT[jl]||PMT[1],h=CVH[jl-1],st=pmQ(jl,p),M=$("#m");
 mok=()=>wzStart(jl,p);mcb=null;
 M.innerHTML=`<div data-act="none" class="ls-w up" role="dialog" aria-modal="true" aria-label="Level ${p}, Iqro ${jl}"><div class="ls-h" style="background:linear-gradient(180deg,hsl(${h} 60% 62%),hsl(${h} 55% 42%))"><button data-act="mclose" class="ib ls-x" aria-label="Tutup">${ic("x")}</button><img class="ls-b" src="src/assets/iqro-badge/jilid-${jl}.png" alt="" draggable="false"></div>
<section class="ls-c"><span class="ls-tag">Level ${p}</span><h3 class="text-xl font-black mt-1.5">Halaman ${p} · Iqro ${jl}</h3><div class="ls-st" aria-label="${st} dari 3 bintang">${[1,2,3].map(q=>`<span class="${q<=st?"on":""}">${ic("star","w-7 h-7")}</span>`).join("")}</div></section>
<div class="ls-g"><span class="w-10 h-10 rounded-xl bg-card grid place-items-center text-brand shrink-0">${ic("book","w-5 h-5")}</span><div><b>Tujuan Belajar</b><p>Mengenal dan membaca ${JTOPIC[jl]} pada Iqro Jilid ${jl}. Dengarkan tiap baris, jawab, lalu kumpulkan bintang dan koin.</p></div></div>
<div class="px-4 mt-4"><button data-act="mok" class="btn w-full inline-flex items-center justify-center gap-2">${ic("play","w-5 h-5")}${st?"Ulangi Belajar":"Mulai Belajar"}</button></div></div>`;
 M.classList.add("items-end");M.classList.remove("items-center","p-6","hidden")}
/* ketuk bacaan di fase pelajari = dicatat sebagai sudah dipelajari (penanganan suara tetap di events.js) */
document.addEventListener("click",e=>{const t=e.target.closest("[data-cell]");if(!t||S!=="wizard"||!QZ||!QZ.w||QZ.ph!==0)return;QZ.heard[QZ.i+"-"+t.dataset.cell]=1});
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t)return;const d=t.dataset,a=d.act;
 if(a==="pmnode"){const p=+d.p;if(!pgOpen(jl,p))return lockPg(jl,p);
  if(p===pmCur(jl)&&!qOk("p"+jl+"-"+p))return wzStart(jl,p);
  return lvSheet(p)}
 if(a==="wd"){const j=+d.w;if(!JL[j].ok)return toast("Iqro "+j+" segera hadir");if(!jOpen(j))return lockJ(j);jl=j;pn=iqLast[j]||1;render();pmScroll()}
 if(a==="pmread"){pn=pmCur(jl);go("reader")}
 if(a==="wzcont")wzStart(jl,pmCur(jl));
 if(a==="pmgo")pmScroll(true);
 if(a==="wznext"&&QZ)wzStart(QZ.jl,QZ.pn+1);
 if(a==="wzgo"&&QZ&&QZ.w&&wzHeardAll()){QZ.ph=1;render();say(QZ.qs[QZ.i].hear)}
 if(a==="wzbrk"&&QZ&&QZ.brk){QZ.brk=false;QZ.i++;QZ.pick=-1;QZ.ph=0;scrollTo(0,0);render()}
 if(a==="wzx")modal({t:"Keluar dari latihan?",p:"Koin yang sudah didapat tetap tersimpan, tapi bintang halaman ini belum dihitung.",b:"Lanjut belajar",y:"Keluar",ok:()=>{QZ=null;go("books")}});
});
