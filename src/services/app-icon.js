/* Ikon aplikasi (gaya Duolingo), mengikuti keadaan belajar:
   - Default (belum ada streak, belum pernah lama tidak belajar): maskot senang, TANPA api.
   - Ada streak: maskot ekspresi sesuai tingkat + lencana api berisi jumlah hari (api-1..4).
   - Tidak belajar AI_IDLE hari atau lebih berturut-turut: maskot MARAH, tanpa api.
   Ubah tabel di bawah untuk mengganti ekspresi, tingkat api, batas hari, dan teks milestone. */
const AI_IDLE=3;                               /* hari terlewat berturut-turut sebelum ikon marah */
const AI_TIER=[[1,"senang",1],[7,"bintang",2],[14,"cinta",2],[30,"keren",3],[100,"medali",4]]; /* [streak minimal, ekspresi (src/assets/ikon/dasar-*.webp), api 1..4] */
const AI_TEXT=[[7,"Hebat, seminggu beruntun!"],[14,"Dua minggu, mantap!"],[30,"Luar biasa, sebulan penuh!"],[100,"Juara QURO!"]]; /* teks saat streak mencapai angka ini */
const aiPick=(n,idle)=>{
  if(idle>=AI_IDLE)return{face:"marah",fl:0};
  if(n<1)return{face:"senang",fl:0};
  let t=AI_TIER[0];AI_TIER.forEach(x=>{if(n>=x[0])t=x});
  return{face:t[1],fl:t[2]}};
/* gambar reaksi (src/assets/reaksi, transparan tanpa latar) untuk tiap ekspresi ikon */
const AI_RX={senang:"benar",bintang:"bintang",cinta:"cinta",keren:"pencapaian",medali:"medali",marah:"sedih"};
const aiSrc=t=>"src/assets/reaksi/"+(AI_RX[t.face]||"benar")+".webp";
const aiFace=n=>(AI_TIER.find(x=>x[0]===n)||[])[1]||"senang";
/* teks milestone untuk streak n (dipakai Profil dan Home) */
const streakTxt=n=>{let t="Semangat, terus lanjutkan!";AI_TEXT.forEach(x=>{if(n>=x[0])t=x[1]});return t};
/* lencana api untuk dipakai di teks UI (mis. kartu Absen) */
const apiBadge=n=>{const f=aiPick(n,0).fl;return `<img src="src/assets/api-flame/flame-${f}.png" alt="" class="inline-block h-5 w-auto align-middle" draggable="false">`};  /* api tanpa alas (Home): 0 = abu-abu, 1..4 = kuning/oranye/merah/pelangi */
/* hari berturut-turut tidak belajar sampai sekarang (hari ini belum dihitung). Belum pernah belajar = 0 */
function idleN(){const ok=typeof dayOk==="function"?dayOk:x=>secOf(x)>=60;const d=new Date();if(ok(d))return 0;d.setDate(d.getDate()-1);let k=0;while(!ok(d)&&k<400){k++;d.setDate(d.getDate()-1)}return k<400?k:0}
const aiLoad=u=>aiImg[u]||(aiImg[u]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u}));
const aiImg={};
/* keadaan khusus dari ikon-status.js menang atas aturan biasa di atas */
/* ikon aplikasi hanya mengikuti streak (bukan ikon status lain), jadi keadaan khusus dimatikan */
const aiStatus=n=>null;
const aiPickAll=(n,idle)=>aiStatus(n)||aiPick(n,idle);
let aiKey="",aiData="";
async function aiDraw(n,t,size){
  const c=document.createElement("canvas");c.width=c.height=size;const g=c.getContext("2d");
  const [b,f]=await Promise.all([aiLoad(t.src||aiSrc(t)),t.fl?aiLoad("src/assets/ikon/api-"+t.fl+".webp"):null]);
  if(!b)return"";
  g.imageSmoothingQuality="high";{const pad=size*.06,k=Math.min((size-2*pad)/b.width,(size-2*pad)/b.height),dw=b.width*k,dh=b.height*k;g.drawImage(b,(size-dw)/2,(size-dh)/2,dw,dh)}
  if(t.fl&&f){
    const w=size*.46,h=w*f.height/f.width,x=size*.51,y=size*.04;g.drawImage(f,x,y,w,h);
    /* angka di dalam kapsul (kanan-bawah lencana) */
    const s=String(n),fs=h*(s.length>=3?.30:s.length===2?.38:.44);
    try{if(document.fonts&&document.fonts.load)await document.fonts.load("900 20px Nunito")}catch(e){}
    g.font="900 "+fs+"px Nunito,system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.lineJoin="round";
    const cx=x+w*.745,cy=y+h*.69;g.lineWidth=fs*.16;g.strokeStyle="rgba(150,50,0,.55)";g.strokeText(s,cx,cy);g.fillStyle="#fff";g.fillText(s,cx,cy)}
  return c.toDataURL("image/png")}
async function aiUpdate(){
  let n=0,idle=0;try{n=typeof streakN==="function"?streakN():0}catch(e){}try{idle=idleN()}catch(e){}
  const t=aiPickAll(n,idle),key=t.face+"|"+t.fl+"|"+(t.fl?n:0);if(key===aiKey)return;aiKey=key;
  const [s64,s180]=await Promise.all([aiDraw(n,t,64),aiDraw(n,t,180)]);if(!s64||key!==aiKey)return;aiData=s180;
  const hd=document.head;
  hd.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach(l=>l.remove());
  const mk=(rel,href,sz)=>{const l=document.createElement("link");l.rel=rel;if(sz)l.sizes=sz;l.type="image/png";l.href=href;hd.appendChild(l)};
  mk("icon",s64,"64x64");mk("apple-touch-icon",s180,"180x180");
  const im=document.getElementById("aiPrev");if(im)im.src=aiData}
/* kartu pratinjau di Profil: keadaan + teks milestone */
const aiCard=()=>{
  let n=0,idle=0;try{n=streakN()}catch(e){}try{idle=idleN()}catch(e){}
  if(n<1)return""; /* tanpa streak, kartu ikon disembunyikan di Profil */
  const t=aiPickAll(n,idle);
  let msg;
  if(idle>=AI_IDLE)msg="Sudah "+idle+" hari belum belajar. Yuk kembali, Quro menunggu!";
  else if(n>0){let tx="Semangat, terus lanjutkan!";AI_TEXT.forEach(x=>{if(n>=x[0])tx=x[1]});msg="Streak "+n+" hari. "+tx}
  else msg="Belum ada streak. Mulai belajar hari ini!";
  return `<section class="${card} mt-4 !p-3 flex items-center gap-3"><img id="aiPrev" src="${aiData||(t.src||aiSrc(t))}" alt="" style="width:56px;height:56px;border-radius:16px" draggable="false"><div><b class="block text-sm">Ikon aplikasi</b><small class="text-mute text-xs font-bold">${msg}</small></div></section>`};
addEventListener("load",()=>{if(typeof iksOpen==="function")iksOpen();aiUpdate();setInterval(aiUpdate,20000)});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)aiUpdate()});
