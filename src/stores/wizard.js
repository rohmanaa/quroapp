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
  const ends=wzSecs(st.length),arPool=[...new Map(cellsOf(pg).map(c=>[cl(c.arabic),c.arabic])).values()];
  QZ={kind:"p",jl,pn,w:1,ph:0,got:0,qs:st.map((x,i)=>wzQ(x.c,pool,arPool,wzTier(i,ends),i)),rows:st.map(x=>x.r),ends,res:[],brk:false,heard:{},i:0,pick:-1,right:0,stars:0,fresh:[],tried:{},bad:{},hint:{},sus:{},msg:""};
  go("wizard");
}
/* ===== Tiga tingkat bantuan: Belajar (audio+contoh selalu ada) > Latihan (bantuan dikurangi) > Ujian (tanpa petunjuk, boleh mengulang) =====
   Tiap bagian (1/3) = satu tingkat. Soal mengutamakan huruf Arab dan suara; tulisan Latin hanya bantuan. */
const WZ_TIER=[{n:"Belajar",d:"Suara dan contoh selalu ada",i:"book"},{n:"Latihan",d:"Bantuan dikurangi",i:"bulb"},{n:"Ujian",d:"Coba sendiri, boleh mengulang",i:"target"}];
const wzTier=(i,ends)=>{const k=ends.findIndex(e=>i<=e);return ends.length===1?1:k===0?0:k===ends.length-1?2:1};
/* jenis soal: same = pilih bacaan Arab yang sama; hear = dengar lalu pilih Arab; susun = susun potongan; latin = baca lalu pilih tulisan Latin (hanya di Ujian) */
function wzQ(c,pool,arPool,t,i){
  const base=mkQ(c,pool),toks=c.arabic.split(/\s+/).filter(x=>x&&x!=="=");
  let type=t===0?"same":t===1?(i%2?"susun":"hear"):(i%2?"latin":"hear");
  if(type==="susun"&&toks.length<2)type="hear";
  const dis=shuf(arPool.filter(a=>cl(a)!==cl(c.arabic))).slice(0,3);
  if((type==="same"||type==="hear")&&dis.length<3)type="latin";
  const q={...base,type,tier:t,lat:base.ans,toks};
  if(type==="same"||type==="hear"){q.ans=c.arabic;q.opts=shuf([c.arabic].concat(dis))}
  if(type==="susun"){q.opts=["benar","salah"];q.ans="benar";let o=shuf(toks.map((_,j)=>j)),g=0;while(o.every((v,j)=>v===j)&&g++<20)o=shuf(o);q.tk=o}
  return q}
/* nilai jawaban: salah pertama = tidak langsung salah (dengar lagi, coba lagi); salah kedua baru dihitung salah dan mengurangi nyawa */
function wzJudge(ok,ix,reset){const q=QZ.qs[QZ.i],first=!QZ.tried[QZ.i];
  if(!ok)msAdd(QZ.jl,QZ.pn,q.type==="susun"?q.toks.join(" "):q.ar,q.lat);
  if(!ok&&first){QZ.tried[QZ.i]=1;if(ix!=null)(QZ.bad[QZ.i]=QZ.bad[QZ.i]||[]).push(ix);QZ.msg="Hampir! Dengarkan lagi, lalu coba sekali lagi.";if(reset)reset();say(q.hear);render();return}
  QZ.pick=ix!=null?ix:(ok?0:1);(QZ.res=QZ.res||[])[QZ.i]=ok;
  if(ok){QZ.right++;if(first){coins+=1;QZ.got=(QZ.got||0)+1}}else QZ.lives=Math.max(0,(QZ.lives??3)-1);
  QZ.msg="";render()}
function wzOpt(ix){const q=QZ.qs[QZ.i];if((QZ.bad[QZ.i]||[]).includes(ix))return;wzJudge(q.opts[ix]===q.ans,ix)}
/* topik tiap jilid (untuk "Tujuan Belajar") */
const JTOPIC={1:"huruf bertanda fathah",2:"huruf bertanda kasrah dan dhammah",3:"bacaan panjang (mad)",4:"sukun dan tanwin",5:"tasydid",6:"gabungan semua tanda baca dan ujian"};
/* lembar "Mulai Level" (referensi): tema dunia, nomor level, tujuan belajar, bintang yang sudah didapat, tombol Mulai Belajar */
function lvSheet(p){const t=PMT[jl]||PMT[1],h=CVH[jl-1],st=pmQ(jl,p),M=$("#m");loadPg(jl,p);const km=krMateri(jl,p);
 mok=()=>wzStart(jl,p);mcb=null;
 M.innerHTML=`<div data-act="none" class="ls-w up" role="dialog" aria-modal="true" aria-label="Level ${p}, Iqro ${jl}"><div class="ls-h" style="background:linear-gradient(180deg,hsl(${h} 60% 62%),hsl(${h} 55% 42%))"><button data-act="mclose" class="ib ls-x" aria-label="Tutup">${ic("x")}</button><img class="ls-b" src="src/assets/iqro-badge/jilid-${jl}.png" alt="" draggable="false"></div>
<section class="ls-c"><span class="ls-tag">Level ${p}</span><h3 class="text-xl font-black mt-1.5">Halaman ${p} · Iqro ${jl}</h3>${km.huruf.length?`<p class="ls-hf">Huruf: <span dir="rtl" class="ar">${km.huruf.join(" ")}</span></p>`:""}${km.baris?`<p class="ls-mn">${ic("clock","w-4 h-4")}± ${km.menit} menit · ${km.baris} baris</p>`:""}<div class="ls-st" aria-label="${Math.min(3,st)} dari 3 bintang${st===4?", sempurna":""}">${[1,2,3].map(q=>`<span class="${q<=st?"on":""}">${ic("star","w-7 h-7")}</span>`).join("")}</div>${st===4?`<p class="text-xs font-black text-brand mt-1">Sempurna!</p>`:""}</section>
<div class="ls-g"><b>Hari ini kita belajar: ${JTOPIC[jl]}</b><ol>
<li><span>${ic("book","w-5 h-5")}</span><div><b>Mengenal bacaan</b><p>Lihat huruf Arabnya dan dengarkan bunyinya. Tidak perlu bisa membaca dulu.</p></div></li>
<li><span>${ic("vol","w-5 h-5")}</span><div><b>Berlatih</b><p>Dengar, cocokkan, dan susun. Salah? Boleh dengar lagi dan coba lagi.</p></div></li>
<li><span>${ic("target","w-5 h-5")}</span><div><b>Ujian kecil</b><p>Coba sendiri tanpa petunjuk, lalu dapat bintang.</p></div></li></ol></div><div class="px-4 mt-4"><button data-act="mok" class="btn w-full inline-flex items-center justify-center gap-2">${ic("play","w-5 h-5")}${st?"Ulangi Belajar":"Mulai Belajar"}</button></div></div>`;
 M.classList.add("items-end");M.classList.remove("items-center","p-6","hidden")}
/* ketuk bacaan di fase pelajari = dicatat sebagai sudah dipelajari (penanganan suara tetap di events.js) */
document.addEventListener("click",e=>{const t=e.target.closest("[data-cell]");if(!t||S!=="wizard"||!QZ||!QZ.w||QZ.ph!==0)return;QZ.heard[QZ.i+"-"+t.dataset.cell]=1});
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t)return;const d=t.dataset,a=d.act;
 if(a==="pmnode"){const p=+d.p;if(!pgOpen(jl,p))return lockPg(jl,p);
  return lvSheet(p)}
 if(a==="hmgo"){if(!JL[jl]||!JL[jl].ok||!jOpen(jl))jl=1;go("books");lvSheet(pmCur(jl))}
 if(a==="wd"){const j=+d.w;if(!JL[j].ok)return toast("Iqro "+j+" segera hadir");if(!jOpen(j))return lockJ(j);jl=j;pn=iqLast[j]||1;render();pmScroll()}
 if(a==="pmread"){pn=pmCur(jl);go("reader")}
 if(a==="wzcont")wzStart(jl,pmCur(jl));
 if(a==="pmgo")pmScroll(true);
 if(a==="wznext"&&QZ&&!askSave())wzStart(QZ.jl,QZ.pn+1);
 if(a==="wzgo"&&QZ&&QZ.w&&wzHeardAll()){QZ.ph=1;QZ.msg="";render();if(autoSay)say(QZ.qs[QZ.i].hear)}
 if(a==="wzhint"&&QZ&&QZ.w){QZ.hint[QZ.i]=1;render()}
 if(a==="wzt"&&QZ&&QZ.w&&QZ.pick<0){const i=QZ.i,sx=QZ.sus[i]=QZ.sus[i]||[],k=+d.k,p=sx.indexOf(k);p>=0?sx.splice(p,1):sx.push(k);render()}
 if(a==="wzchk"&&QZ&&QZ.w&&QZ.pick<0){const q=QZ.qs[QZ.i],sx=QZ.sus[QZ.i]||[];if(sx.length<q.toks.length)return;wzJudge(sx.every((v,j)=>v===j),null,()=>{QZ.sus[QZ.i]=[]})}
 if(a==="wzbrk"&&QZ&&QZ.brk){QZ.brk=false;QZ.i++;QZ.pick=-1;QZ.ph=0;scrollTo(0,0);render()}
 if(a==="wzx")modal({t:"Keluar dari latihan?",p:"Koin yang sudah didapat tetap tersimpan, tapi bintang halaman ini belum dihitung.",b:"Lanjut belajar",y:"Keluar",ok:()=>{QZ=null;go("books")}});
});
