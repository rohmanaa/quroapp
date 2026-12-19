/* Wizard belajar per halaman (gaya Duolingo). Tiap BARIS halaman dipelajari penuh (semua bacaan di baris diketuk), lalu dijawab.
   Baris dibagi 3 bagian; tiap bagian yang lulus (>= 66% benar) = 1 bintang, semua benar = 4 bintang.
   Memakai ulang mesin kuis (QZ, qzFinish, kunci level): hasilnya disimpan sebagai bintang kuis halaman ("p<jilid>-<hal>").
   NOTE FOR AI: huruf Arab = RTL, jangan membalik urutan sel; baris dirender lewat rowsOf()/cellH(). */
LRN.push("wizard");
/* batas akhir tiap bagian (indeks baris), 3 bagian sebisa mungkin sama besar */
const wzSecs=n=>[...new Set([Math.round(n/3)-1,Math.round(2*n/3)-1,n-1].filter(x=>x>=0))].sort((a,b)=>a-b);
/* hasil satu bagian: c benar dari t, lulus bila >= 66% */
function wzSec(W,k){const e=W.ends[k],s=k?W.ends[k-1]+1:0;let c=0;for(let i=s;i<=e;i++)if(W.res&&W.res[i])c++;const t=e-s+1;return{c,t,pass:c/t>=.66}}
function wzStart(j,p){
  jl=j;pn=p;
  if(needBook(jl))return bookGate(()=>wzStart(j,p));
  loadPg(jl,pn);const pg=curPg();if(!pg)return toast("Halaman belum dimuat, coba lagi");
  const pool=cellsOf(pg).map(c=>String(c.latin).trim());
  let st=[];rowsOf(pg).forEach(r=>{const v=r.filter(c=>c.arabic&&String(c.latin||"").trim());if(v.length)st.push({r,c:v[Math.floor(Math.random()*v.length)]})});
  if(!st.length||pool.length<1)return toast("Halaman ini belum bisa dilatih");
  iqDN[jl+"-"+pn]=1;try{localStorage.setItem("iqro_lastts",Date.now())}catch(e){}persist();
  const prs=[...new Map(cellsOf(pg).filter(c=>c.arabic&&String(c.latin||"").trim()).map(c=>[cl(c.arabic),[c.arabic,String(c.latin).trim()]])).values()];
  const ends=wzSecs(st.length),arPool=[...new Map(cellsOf(pg).map(c=>[cl(c.arabic),c.arabic])).values()];
  QZ={kind:"p",jl,pn,w:1,ph:0,got:0,qs:st.map((x,i)=>wzQ(x.c,pool,arPool,wzTier(i,ends),i,prs)),rows:st.map(x=>x.r),ends,res:[],brk:false,gm:{},i:0,pick:-1,right:0,stars:0,fresh:[],tried:{},bad:{},hint:{},sus:{},msg:""};
  go("wizard");
}
/* ===== Tiga tingkat bantuan: Belajar (contoh + Latin selalu ada) > Latihan (bantuan dikurangi) > Ujian (tanpa petunjuk, boleh mengulang) =====
   Tiap bagian (1/3) = satu tingkat. Tanpa suara: petunjuk soal berupa tulisan Latin. */
const WZ_TIER=[{n:"Belajar",d:"Contoh dan bacaan Latin selalu ada",i:"book"},{n:"Latihan",d:"Bantuan dikurangi",i:"bulb"},{n:"Ujian",d:"Coba sendiri, boleh mengulang",i:"target"}];
const wzTier=(i,ends)=>{const k=ends.findIndex(e=>i<=e);return ends.length===1?1:k===0?0:k===ends.length-1?2:1};
/* jenis soal (game di dalam pelajaran): cari = ketuk semua bacaan yang cocok; cocok = pasangkan Arab-Latin (memory); same = pilih bacaan Arab yang sama; hear = lihat bacaan Latin lalu pilih Arab; susun = susun potongan; latin = baca lalu pilih tulisan Latin (hanya di Ujian) */
function wzQ(c,pool,arPool,t,i,prs){
  const base=mkQ(c,pool),toks=c.arabic.split(/\s+/).filter(x=>x&&x!=="=");
  let type=t===0?"same":t===1?["hear","cari","susun"][i%3]:["latin","cocok","hear"][i%3];
  if(type==="susun"&&toks.length<2)type="hear";
  const dis=shuf(arPool.filter(a=>cl(a)!==cl(c.arabic))).slice(0,3);
  if(type==="cari"&&dis.length<3)type="hear";
  if(type==="cocok"&&(!prs||prs.length<3))type="latin";
  if((type==="same"||type==="hear")&&dis.length<3)type="latin";
  const q={...base,type,tier:t,lat:base.ans,toks};
  if(type==="same"||type==="hear"){q.ans=c.arabic;q.opts=shuf([c.arabic].concat(dis))}
  if(type==="cari"){q.ans=c.arabic;q.need=2;q.cells=shuf([c.arabic,c.arabic].concat(dis.slice(0,4)))}
  if(type==="cocok"){const o=prs.filter(x=>cl(x[0])!==cl(c.arabic));q.pr=shuf([[c.arabic,String(c.latin).trim()]].concat(shuf(o).slice(0,3)));q.lo=shuf(q.pr.map((_,k)=>k))}
  if(type==="susun"){q.opts=["benar","salah"];q.ans="benar";let o=shuf(toks.map((_,j)=>j)),g=0;while(o.every((v,j)=>v===j)&&g++<20)o=shuf(o);q.tk=o}
  return q}
/* nilai jawaban: salah pertama = tidak langsung salah (lihat lagi, coba lagi); salah kedua baru dihitung salah dan mengurangi nyawa */
function wzJudge(ok,ix,reset){const q=QZ.qs[QZ.i],first=!QZ.tried[QZ.i];
  if(!ok)msAdd(QZ.jl,QZ.pn,q.type==="susun"?q.toks.join(" "):q.ar,q.lat);
  if(!ok&&first){QZ.tried[QZ.i]=1;if(ix!=null)(QZ.bad[QZ.i]=QZ.bad[QZ.i]||[]).push(ix);QZ.msg="Hampir! Lihat lagi, lalu coba sekali lagi.";if(reset)reset();render();return}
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
<li><span>${ic("book","w-5 h-5")}</span><div><b>Mengenal bacaan</b><p>Lihat huruf Arabnya beserta bacaan Latinnya. Tidak perlu bisa membaca dulu.</p></div></li>
<li><span>${ic("pencil","w-5 h-5")}</span><div><b>Berlatih</b><p>Cocokkan dan susun bacaan. Salah? Boleh lihat lagi dan coba lagi.</p></div></li>
<li><span>${ic("target","w-5 h-5")}</span><div><b>Ujian kecil</b><p>Coba sendiri tanpa petunjuk, lalu dapat bintang.</p></div></li></ol></div><div class="px-4 mt-4"><button data-act="mok" class="btn w-full inline-flex items-center justify-center gap-2">${ic("play","w-5 h-5")}${st?"Ulangi Belajar":"Mulai Belajar"}</button></div></div>`;
 M.classList.add("items-end");M.classList.remove("items-center","p-6","hidden")}
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t)return;const d=t.dataset,a=d.act;
 if(a==="pmnode"){const p=+d.p;if(!pgOpen(jl,p))return lockPg(jl,p);
  return lvSheet(p)}
 if(a==="hmgo"){if(!JL[jl]||!JL[jl].ok||!jOpen(jl))jl=1;go("books");lvSheet(pmCur(jl))}
 if(a==="wd"){const j=+d.w;if(!JL[j].ok)return toast("Iqro "+j+" segera hadir");if(!jOpen(j))return lockJ(j);jl=j;pn=iqLast[j]||1;render();pmScroll()}
 if(a==="pmread"){pn=pmCur(jl);go("reader")}
 if(a==="wzcont")wzStart(jl,pmCur(jl));
 if(a==="pmgo")pmScroll(true);
 if(a==="wznext"&&QZ&&!askSave())wzStart(QZ.jl,QZ.pn+1);
 if(a==="wzfd"&&QZ&&QZ.w&&QZ.pick<0){const i=QZ.i,q=QZ.qs[i],g=QZ.gm[i]=QZ.gm[i]||{f:[],bad:[]},k=+d.k;if(g.f.includes(k)||g.bad.includes(k))return;
  if(q.cells[k]===q.ans){g.f.push(k);QZ.msg="";if(g.f.length>=q.need)wzJudge(true,null);else render()}
  else{g.bad.push(k);wzJudge(false,null,()=>{})}}
 if((a==="wzmA"||a==="wzmL")&&QZ&&QZ.w&&QZ.pick<0){const i=QZ.i,q=QZ.qs[i],g=QZ.gm[i]=QZ.gm[i]||{a:-1,l:-1,done:[],e:0},k=+d.k;
  if(g.done.includes(k))return;if(a==="wzmA")g.a=k;else g.l=k;
  if(g.a<0||g.l<0)return render();
  if(g.a===g.l){g.done.push(g.a);g.a=g.l=-1;QZ.msg="";if(g.done.length>=q.pr.length)return wzJudge(g.e<2,null,()=>{delete QZ.gm[i]});return render()}
  g.e++;g.a=g.l=-1;if(g.e>=3)return wzJudge(false,null,()=>{delete QZ.gm[i]});QZ.msg="Belum cocok, coba lagi ya.";render()}
 if(a==="wzgo"&&QZ&&QZ.w){QZ.ph=1;QZ.msg="";render()}
 if(a==="wzhint"&&QZ&&QZ.w){QZ.hint[QZ.i]=1;render()}
 if(a==="wzt"&&QZ&&QZ.w&&QZ.pick<0){const i=QZ.i,sx=QZ.sus[i]=QZ.sus[i]||[],k=+d.k,p=sx.indexOf(k);p>=0?sx.splice(p,1):sx.push(k);render()}
 if(a==="wzchk"&&QZ&&QZ.w&&QZ.pick<0){const q=QZ.qs[QZ.i],sx=QZ.sus[QZ.i]||[];if(sx.length<q.toks.length)return;wzJudge(sx.every((v,j)=>v===j),null,()=>{QZ.sus[QZ.i]=[]})}
 if(a==="wzbrk"&&QZ&&QZ.brk){QZ.brk=false;QZ.i++;QZ.pick=-1;QZ.ph=0;scrollTo(0,0);render()}
 if(a==="wzx")modal({t:"Keluar dari latihan?",p:"Koin yang sudah didapat tetap tersimpan, tapi bintang halaman ini belum dihitung.",b:"Lanjut belajar",y:"Keluar",ok:()=>{QZ=null;go("books")}});
});
