/* Daftar "Ulangi": bacaan yang pernah dijawab salah disimpan, lalu dilatih lagi.
   Bentuk: iqro_miss = {"<jilid>|<arab>":{j,p,ar,lat,c,t}}; c = benar berturut-turut saat diulang, t = waktu perubahan terakhir.
   Dianggap sudah dikuasai bila c >= RV_OK (entri disimpan supaya gabungan antar HP tidak memunculkannya lagi). */
const RV_OK=2,RV_MAX=100,RV_SESI=10;
let MS=lsj("iqro_miss",isO,{}),RV=null;
const msValid=x=>isO(x)&&typeof x.ar==="string"&&typeof x.lat==="string"&&Number.isInteger(x.c);
const msSave=()=>{const ks=Object.keys(MS);if(ks.length>RV_MAX)ks.sort((a,b)=>(MS[a].t||0)-(MS[b].t||0)).slice(0,ks.length-RV_MAX).forEach(k=>delete MS[k]);try{localStorage.setItem("iqro_miss",JSON.stringify(MS))}catch(e){}};
const msDue=()=>Object.keys(MS).filter(k=>msValid(MS[k])&&MS[k].c<RV_OK).sort((a,b)=>(MS[a].t||0)-(MS[b].t||0));
function msAdd(j,p,ar,lat){MS[j+"|"+ar]={j,p,ar,lat,c:0,t:Date.now()};msSave()}
function rvStart(){const ks=shuf(msDue().slice(0,RV_SESI));if(!ks.length)return;
  const pool=Object.values(MS).filter(msValid).map(x=>x.lat);
  RV={qs:ks.map(k=>({k,...mkQ({arabic:MS[k].ar,latin:MS[k].lat},pool)})),i:0,pick:-1,right:0};stopSeq();render();scrollTo(0,0)}
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t)return;const d=t.dataset,a=d.act;
  if(a==="rvstart")rvStart();
  if(!RV)return;
  if(a==="rvhear")say(RV.qs[RV.i].hear);
  if(a==="rvopt"&&RV.pick<0){const q=RV.qs[RV.i],m=MS[q.k];RV.pick=+d.i;const ok=q.opts[RV.pick]===q.ans;if(ok)RV.right++;if(m){m.c=ok?m.c+1:0;m.t=Date.now();msSave()}render()}
  if(a==="rvnext"&&RV.pick>=0){RV.i++;RV.pick=-1;if(RV.i>=RV.qs.length)misDone("ulang");render();scrollTo(0,0)}
  if(a==="rvx"){RV=null;render()}
});
