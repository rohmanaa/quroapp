/* Peti hadiah di peta Iqro. Peti muncul setelah tiap CH_EVERY level (kecuali level terakhir, karena di puncak sudah ada Kuis Jilid).
   Peti terbuka setelah level sebelum peti itu LULUS (minimal ★LOCK_MIN). Isinya tetap, tidak diacak: koin, dan tiap peti ke-2
   (setelah level 10, 20, 30) ditambah 1 pembeku streak (lihat freeze.js).
   Penyimpanan: iqro_chest = {"c<jilid>-<level>":1}. Ikut tersinkron antar HP (gabungan), jadi satu peti hanya sekali dibuka. */
const CH_EVERY=5;
const chLoad=()=>{try{const v=JSON.parse(localStorage.getItem("iqro_chest")),o={};if(v&&typeof v==="object"&&!Array.isArray(v))Object.keys(v).forEach(k=>{if(/^c[1-6]-\d{1,2}$/.test(k)&&v[k])o[k]=1});return o}catch(e){return{}}};
let CH=chLoad();
const chSave=()=>{try{localStorage.setItem("iqro_chest",JSON.stringify(CH))}catch(e){}};
const chId=(j,m)=>"c"+j+"-"+m;
const chList=j=>{const n=JL[j]?JL[j].n:0,a=[];for(let m=CH_EVERY;m<n;m+=CH_EVERY)a.push(m);return a};
const chReward=(j,m)=>{const k=m/CH_EVERY;return{coins:10+5*((k-1)%3)+(j-1)*2,freeze:k%2===0?1:0}};
/* lk = terkunci, rd = siap dibuka, op = sudah dibuka */
const chState=(j,m)=>CH[chId(j,m)]?"op":qOk("p"+j+"-"+m)?"rd":"lk";
const chIsFz=(j,m)=>chReward(j,m).freeze===1;
const chLabel=(j,m)=>{const r=chReward(j,m);return r.coins+" koin"+(r.freeze?" + 1 pembeku streak":"")};
function chOpen(j,m){const id=chId(j,m);if(CH[id]||chState(j,m)!=="rd")return false;const r=chReward(j,m);CH[id]=1;coins+=r.coins;chSave();
 modal({center:1,rk:"hadiah",t:"Peti terbuka!",p:"Kamu dapat "+chLabel(j,m)+"."+(r.freeze?" Pembeku streak melindungi streakmu kalau suatu hari kamu terlewat belajar.":""),b:"Alhamdulillah"});render();return true}
document.addEventListener("click",e=>{const t=e.target.closest("[data-act=pmchest]");if(!t)return;const m=+t.dataset.m,j=jl,st=chState(j,m);
 if(st==="op")return toast("Peti ini sudah kamu buka");
 if(st==="lk")return modal({t:"Peti masih terkunci",p:"Lulus level "+m+" (minimal ★"+LOCK_MIN+") untuk membuka peti ini. Isinya "+chLabel(j,m)+".",b:"Oke"});
 chOpen(j,m)});
