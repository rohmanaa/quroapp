/* Duel (VS): 5 soal bacaan dari halaman Iqro yang sudah dipelajari, lawan Quro Bot. Poin = 10 + bonus kecepatan.
   Tempat lawan teman (orang sungguhan) sudah disiapkan di layar; itu butuh server, dikerjakan setelah frontend selesai. */
const VS_N=5,VS_T=10000,VS_BOT=[{n:"Quro Bot",acc:.7,lo:1800,hi:7000}];
let VS=null,vsT=0,vsB=0,vsK=0;
function vsStop(){clearInterval(vsT);clearTimeout(vsB);vsT=vsB=0}
function vsStart(){
  if(needBook(jl))return bookGate(vsStart);
  const top=Math.max(1,maxOpen(jl)),cells=[];
  for(let p=1;p<=top;p++){loadPg(jl,p);const pg=IQ[jl+"-"+p];if(pg&&pg.content)cells.push(...cellsOf(pg).filter(c=>c.arabic&&String(c.latin||"").trim()))}
  const pool=cells.map(c=>String(c.latin).trim()),seen={},pick=[];
  shuf(cells).forEach(c=>{const k=String(c.latin).trim();if(!seen[k]&&pick.length<VS_N){seen[k]=1;pick.push(c)}});
  if(pick.length<3)return toast("Belajar beberapa halaman dulu, baru bisa duel");
  VS={qs:pick.map(c=>mkQ(c,pool)),i:0,me:0,bot:0,ph:"q",ans:-1,mp:0,bp:0,bot0:VS_BOT[0],log:[],done:false};
  go("vs");vsRound()
}
function vsRound(){vsStop();const b=VS.bot0;VS.ph="q";VS.ans=-1;VS.mp=VS.bp=0;VS.t0=Date.now();
  VS.bd=b.lo+Math.random()*(b.hi-b.lo);VS.bok=Math.random()<b.acc;
  render();
  vsT=setInterval(()=>{if(S!=="vs"||!VS||VS.ph!=="q")return vsStop();const l=VS_T-(Date.now()-VS.t0),e=document.getElementById("vsbar");
    if(e)e.style.width=Math.max(0,l/VS_T*100)+"%";if(l<=0)vsEnd(-2)},100)}
const vsPts=ms=>10+Math.max(0,Math.ceil((VS_T-ms)/1000));
function vsEnd(ix){if(!VS||VS.ph!=="q")return;vsStop();const q=VS.qs[VS.i],el=Date.now()-VS.t0,ok=ix>=0&&q.opts[ix]===q.ans;
  VS.ans=ix;VS.mp=ok?vsPts(el):0;VS.bp=VS.bok&&VS.bd<VS_T?vsPts(VS.bd):0;VS.me+=VS.mp;VS.bot+=VS.bp;VS.ph="r";
  if(!ok)msAdd(jl,pn,q.ar,q.ans);render()}
function vsNext(){if(!VS||VS.ph!=="r")return;VS.i++;if(VS.i>=VS.qs.length){VS.done=true;const w=VS.me>VS.bot,d=VS.me===VS.bot;VS.reward=w?5:d?2:1;coins+=VS.reward;persist();VS.ph="end";return render()}vsRound()}
function vsLeave(){vsStop();VS=null;go("home")}
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t||t.disabled)return;const a=t.dataset.act;
  if(a==="vsgo")vsStart();
  if(a==="vsopt"&&VS&&S==="vs")vsEnd(+t.dataset.i);
  if(a==="vsnext")vsNext();
  if(a==="vsagain")vsStart();
  if(a==="vsx")vsLeave();
  if(a==="vsfriend")toast("Duel lawan teman segera hadir");
});
