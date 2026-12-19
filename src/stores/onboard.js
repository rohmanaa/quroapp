/* Onboarding tanpa akun (alur gaya Duolingo): sapaan -> 3 pertanyaan -> titik mulai -> pelajaran pertama.
   Jawaban hanya disimpan di perangkat (iqro_ob). Akun baru ditawarkan setelah satu level lulus. */
const OB_STEPS=["hi","level","why","goal","install","start","load"];
const OB_LEVEL=["Aku baru mulai mengenal huruf Arab","Aku kenal sebagian huruf hijaiyah","Aku bisa membaca huruf berharakat","Aku bisa membaca kata dan kalimat pendek","Aku bisa membaca Al-Qur’an, ingin memperlancar"];
const OB_WHY=[["quran","book","Bisa membaca Al-Qur’an"],["salat","star","Memperbaiki bacaan salat"],["sekolah","target","Mendukung sekolah/TPA"],["keluarga","users","Mengajari anak atau keluarga"],["waktu","clock","Memanfaatkan waktu"],["lain","bulb","Lainnya"]];
const OB_GOAL=[[3,"Santai"],[10,"Biasa"],[15,"Serius"],[30,"Hebat"]];
let OB={i:0,level:-1,why:[],goal:0,start:"",test:null,jilid:1},OBI=null;
const obStep=()=>OB_STEPS[OB.i];
function obReset(){OB={i:0,level:-1,why:[],goal:0,start:"",test:null,jilid:1}}
function guestEnter(){U={name:"Teman",g:"L",guest:1};
  try{localStorage.setItem("iqro_acc",JSON.stringify(U))}catch(e){}ses(1)}
/* true = layar tawaran simpan akun dibuka (sekali saja, hanya tamu yang baru lulus) */
function askSave(){if(!U||!U.guest||!cloudOn()||!QZ||!QZ.stars)return false;
  try{if(localStorage.getItem("iqro_asked"))return false;localStorage.setItem("iqro_asked","1")}catch(e){return false}
  QZ=null;go("save");return true}
const obStandalone=()=>{try{return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}catch(e){return false}};
/* Animasi pindah langkah (hanya saat berpindah, bukan saat memilih jawaban): geser sesuai arah, maskot melompat, gelembung muncul, pilihan masuk bergantian, bar progres meluncur dari nilai sebelumnya. Kelas dilepas setelah selesai supaya animasi maskot biasa jalan lagi. */
let OBP=0,obT=0;
function obEnter(dir){if(trans==="off")return;const r=document.querySelector("#app .ob");if(!r)return;
  r.querySelectorAll(".ob-body>*,.ob-row,.ob-opt").forEach((e,i)=>e.style.setProperty("--i",i));
  r.classList.add("ob-in",dir<0?"ob-in-b":"ob-in-f");clearTimeout(obT);obT=setTimeout(()=>r.classList.remove("ob-in","ob-in-b","ob-in-f"),1100)}
function obShow(dir){render();scrollTo(0,0);obEnter(dir||1)}
function obNext(){OB.i++;if(obStep()==="install"&&obStandalone())OB.i++;obShow()}
function obBack(){if(OB.test){OB.test=null;return obShow(-1)}if(OB.i<=0)return go("welcome");OB.i--;if(obStep()==="install"&&obStandalone())OB.i--;obShow(-1)}
/* ---- tes penempatan: 2 soal per jilid; jilid pertama yang tidak benar semua = titik mulai ---- */
function obQs(j){const cells=[],n=JL[j].n;[Math.ceil(n*.6),n-2].forEach(p=>{loadPg(j,p);const pg=IQ[j+"-"+p];if(pg&&pg.content)cells.push(...cellsOf(pg))});
  const pool=cells.map(c=>String(c.latin).trim());return shuf(cells).slice(0,2).map(c=>mkQ(c,pool))}
function obTest(){const run=()=>{const qs=obQs(1);if(!qs.length){OB.jilid=1;return obLoad()}OB.test={j:1,qs,i:0,right:0};obShow()};needBook(2)?bookGate(run):run()}
function obAnswer(ix){const T=OB.test;if(!T)return;const q=T.qs[T.i];if(ix>=0&&q.opts[ix]===q.ans)T.right++;T.i++;
  if(ix>=0&&T.i<T.qs.length)return obShow();
  const pass=ix>=0&&T.right===T.qs.length,next=T.j+1;
  if(pass&&JL[next]&&JL[next].ok){const qs=obQs(next);if(qs.length){OB.test={j:next,qs,i:0,right:0};return obShow()}}
  OB.jilid=T.j;OB.test=null;obLoad()}
function obLoad(){OB.i=OB_STEPS.indexOf("load");obShow();setTimeout(obFinish,1600)}
function obFinish(){if(S!=="onboard"||obStep()!=="load")return;
  goal=OB.goal||10;saveGoal();try{localStorage.setItem("iqro_ob",JSON.stringify({level:OB.level,why:OB.why,jilid:OB.jilid}))}catch(e){}
  guestEnter();jl=OB.jilid;go("books");wzStart(OB.jilid,1)}
addEventListener("beforeinstallprompt",e=>{if(!U){e.preventDefault();OBI=e}});
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t||t.disabled)return;const d=t.dataset,a=d.act;
  if(a==="obstart"){obReset();go("onboard")}
  if(S!=="onboard")return;
  if(a==="obnext")obNext();
  if(a==="obback")obBack();
  if(a==="obpick"){const k=d.k;if(k==="why"){const x=OB.why.indexOf(d.v);x>=0?OB.why.splice(x,1):OB.why.push(d.v)}else OB[k]=k==="level"||k==="goal"?+d.v:d.v;render()}
  if(a==="obinstall"){if(OBI){const p=OBI;OBI=null;p.prompt();(p.userChoice||Promise.resolve()).then(()=>{if(S==="onboard"&&obStep()==="install")obNext()})}else obNext()}
  if(a==="obbegin"){if(OB.start==="test")obTest();else{OB.jilid=1;obLoad()}}
  if(a==="obans")obAnswer(+d.i);
});

/* Pengingat simpan progres untuk tamu: streak >= 3 hari, hanya bila akun awan tersedia; ditutup = tidak muncul lagi 3 hari */
function gsvOn(n){if(!U||!U.guest||!cloudOn()||n<3)return false;try{return Date.now()-(+localStorage.getItem("iqro_gsv")||0)>3*864e5}catch(e){return false}}
document.addEventListener("click",e=>{const t=e.target.closest('[data-act="gsvx"]');if(!t)return;try{localStorage.setItem("iqro_gsv",String(Date.now()))}catch(x){}render()});
