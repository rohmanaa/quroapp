/* Ikon aplikasi mengikuti streak (gaya Duolingo).
   Tanpa streak: logo QURO biasa, TANPA api. Ada streak: logo + lencana api (gambar api-1..4) berisi jumlah hari.
   Ikon digambar di canvas lalu dipasang sebagai favicon dan apple-touch-icon (iPhone memakai ikon ini saat "Tambah ke Layar Utama").
   Catatan: ikon PWA yang sudah terpasang di Android diatur sistem dari manifest dan tidak bisa berubah sendiri.
   Logo di atas Home memakai ikon biasa (icons/icon-192.png), tidak ikut streak.
   Ubah tabel di bawah untuk mengganti ekspresi/warna api: [streak minimal, gambar dasar (src/assets/ikon/<nama>.webp), api (0 = tanpa api, 1..4 = api-N.webp)] */
const AI_TIER=[[0,"logo",0],[1,"logo",1],[7,"logo",2],[30,"logo",3],[100,"logo",4]];
const aiPick=n=>{let t=AI_TIER[0];AI_TIER.forEach(x=>{if(n>=x[0])t=x});return{face:t[1],fl:t[2]}};
const aiImg={};
const aiLoad=u=>aiImg[u]||(aiImg[u]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u}));
let aiKey="",aiData="";
async function aiDraw(n,size){
  const t=aiPick(n),c=document.createElement("canvas");c.width=c.height=size;const g=c.getContext("2d");
  const [b,f]=await Promise.all([aiLoad("src/assets/ikon/"+t.face+".webp"),t.fl?aiLoad("src/assets/ikon/api-"+t.fl+".webp"):null]);
  if(!b)return"";
  g.imageSmoothingQuality="high";g.drawImage(b,0,0,size,size);
  if(t.fl&&f){
    const w=size*.46,h=w*f.height/f.width,x=size*.51,y=size*.04;g.drawImage(f,x,y,w,h);
    /* angka di dalam kapsul (kanan-bawah lencana) */
    const s=String(n),fs=h*(s.length>=3?.30:s.length===2?.38:.44);
    try{if(document.fonts&&document.fonts.load)await document.fonts.load("900 20px Nunito")}catch(e){}
    g.font="900 "+fs+"px Nunito,system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.lineJoin="round";
    const cx=x+w*.745,cy=y+h*.69;g.lineWidth=fs*.16;g.strokeStyle="rgba(150,50,0,.55)";g.strokeText(s,cx,cy);g.fillStyle="#fff";g.fillText(s,cx,cy)}
  return c.toDataURL("image/png")}
async function aiUpdate(){
  let n=0;try{n=typeof streakN==="function"?streakN():0}catch(e){}
  let t=aiPick(n);const st=typeof iksNow==="function"?iksNow():"logo";if(st!=="logo")t={face:"status-"+st,fl:0};
  const key=t.face+"|"+t.fl+"|"+(t.fl?n:0);if(key===aiKey)return;aiKey=key;
  try{const P=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.QuroIcon;if(P&&P.set)P.set({name:st})}catch(e){}
  const [s64,s180]=await Promise.all([aiDraw(n,64),aiDraw(n,180)]);if(!s64||key!==aiKey)return;aiData=s180;
  const hd=document.head;
  hd.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach(l=>l.remove());
  const mk=(rel,href,sz)=>{const l=document.createElement("link");l.rel=rel;if(sz)l.sizes=sz;l.type="image/png";l.href=href;hd.appendChild(l)};
  mk("icon",s64,"64x64");mk("apple-touch-icon",s180,"180x180");
  const im=document.getElementById("aiPrev");if(im)im.src=aiData}
/* kartu pratinjau di Profil */
const aiCard=()=>{const n=(()=>{try{return streakN()}catch(e){return 0}})(),st=typeof iksNow==="function"?iksNow():"logo",t=st!=="logo"?{face:"status-"+st}:aiPick(n);
  return `<section class="${card} mt-4 !p-3 flex items-center gap-3"><img id="aiPrev" src="${aiData||"src/assets/ikon/"+t.face+".webp"}" alt="" style="width:56px;height:56px;border-radius:16px" draggable="false"><div><b class="block text-sm">Ikon aplikasi</b><small class="text-mute text-xs font-bold">${st!=="logo"?"Ikon keadaan: "+st:n>0?"Streak "+n+" hari: ikon memakai api":"Belum ada streak: ikon tanpa api"}</small></div></section>`};
addEventListener("load",()=>{if(typeof iksOpen==="function")iksOpen();aiUpdate();setInterval(aiUpdate,20000)});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)aiUpdate()});
