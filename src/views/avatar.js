/* Layar Ganti Avatar (rute "avatar"): pratinjau, gaya dasar, kategori, undo/redo/acak, simpan */
let AV=null,AVT=0,AVH=[],AVR=[];
const AVTABS=["Wajah","Rambut","Hijab","Aksesoris","Pakaian"];
const AVROWS=[[["e","Mata","eye",0],["br","Alis","brow",0],["m","Mulut","mouth",0],["c","Pipi","cheek",1]],[["h","Rambut","hair",1]],[["hj","Hijab","hijab",1]],[["k","Penutup kepala","kopiah",1],["ac","Aksesori","acc",1]],[["b","Pakaian","body",0]]];
const avOpts=g=>g==="body"?Object.keys(AVB):Object.keys(AVM).filter(k=>AVM[k][2]===g);
const avIco={undo:'<path d="M9 7 5 11l4 4M5 11h9a5 5 0 0 1 0 10h-3"/>',redo:'<path d="m15 7 4 4-4 4M19 11h-9a5 5 0 0 0 0 10h3"/>',rnd:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',ck:'<path d="m5 12 5 5 9-10"/>',no:'<circle cx="12" cy="12" r="8"/><path d="m6.5 17.5 11-11"/>',pen:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'};
const avSvg=(n,c="w-5 h-5")=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${avIco[n]}</svg>`;
const avPush=()=>{AVH.push(JSON.stringify(AV));if(AVH.length>40)AVH.shift();AVR=[]};
function avAct(a,d){
 if(a==="avtab"){AVT=+d.i;render();return}
 if(a==="avpre"){avPush();AV=avPreset(d.v);render();return}
 if(a==="avpick"){avPush();AV[d.k]=d.v;if(d.k==="hj"&&d.v){AV.h="";AV.k=""}if(d.k==="h"&&d.v)AV.hj="";if(d.k==="k"&&d.v)AV.hj="";render();return}
 if(a==="avundo"){if(!AVH.length)return;AVR.push(JSON.stringify(AV));AV=JSON.parse(AVH.pop());render();return}
 if(a==="avredo"){if(!AVR.length)return;AVH.push(JSON.stringify(AV));AV=JSON.parse(AVR.pop());render();return}
 if(a==="avrand"){avPush();const pick=g=>{const o=avOpts(g);return o[Math.floor(Math.random()*o.length)]},t=["l","p","j"][Math.floor(Math.random()*3)];
  AV=avPreset(t);AV.e=pick("eye");AV.br=pick("brow");AV.m=pick("mouth");AV.b=pick("body");AV.sk=AVS[Math.floor(Math.random()*AVS.length)];AV.bc=AVC[Math.floor(Math.random()*AVC.length)];AV.c=Math.random()<.6?"cheek_dot":"";
  if(t==="j")AV.hj=pick("hijab");else AV.h=pick("hair");if(Math.random()<.35)AV.ac=pick("acc");render();return}
 if(a==="avsave"){try{localStorage.setItem("iqro_avatar",JSON.stringify(AV))}catch(e){}AV=null;AVH=[];AVR=[];toast("Avatar tersimpan!");go("profile")}
}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;if(a&&a.slice(0,2)==="av"&&a!=="avail")avAct(a,b.dataset)});
V.avatar=()=>{if(!AV){AV=avCfg()||avPreset(U&&U.g==="P"?"p":"l");AVH=[];AVR=[];AVT=0}
 const tile=(k,id,label)=>{const on=(AV[k]||"")===id;return `<button data-act="avpick" data-k="${k}" data-v="${id}" class="avo ${on?"on":""}" aria-label="${label}" aria-pressed="${on}">${id?(k==="b"?`<svg viewBox="100 930 1060 316" style="width:92%" aria-hidden="true">${avBody(id,AV.bc,"back")}${avBody(id,AV.bc,"front")}</svg>`:AVM[id][0].map(m=>`<img src="${avSrc(m[0])}" alt="" draggable="false">`).join("")):`<span class="avno">${avSvg("no","w-6 h-6")}</span>`}${on?`<span class="avck">${avSvg("ck","w-3.5 h-3.5")}</span>`:""}</button>`};
 const swr=(lb,k,pal)=>`<div class="mb-1"><b class="text-sm block mb-1.5">${lb}</b><div class="flex gap-2 overflow-x-auto pb-1">${pal.map(h=>`<button data-act="avpick" data-k="${k}" data-v="${h}" class="avsw ${AV[k]===h?"on":""}" style="background:${h}" aria-label="${lb} ${h}" aria-pressed="${AV[k]===h}"></button>`).join("")}</div></div>`;
 const row=([k,lb,g,opt])=>`<div class="mb-3"><b class="text-sm block mb-1.5">${lb}</b><div class="flex gap-2 overflow-x-auto pb-1">${(opt?[tile(k,"","Tanpa "+lb.toLowerCase())]:[]).concat(avOpts(g).map((id,i)=>tile(k,id,lb+" "+(i+1)))).join("")}</div></div>`;
 const pre=[["l","Laki-laki"],["p","Perempuan"],["j","Berhijab"]];
 return `<div class="flex items-center justify-between mb-3"><div><h1 class="text-3xl font-black">Avatar</h1><p class="text-mute text-xs font-bold">Pilih gayamu, lalu simpan.</p></div><div class="flex gap-2">${[["avundo","undo",!AVH.length,"Urungkan"],["avredo","redo",!AVR.length,"Ulangi"],["avrand","rnd",0,"Acak"]].map(([a,i,dis,l])=>`<button data-act="${a}" class="avib" ${dis?"disabled":""} aria-label="${l}">${avSvg(i)}</button>`).join("")}</div></div>
<div class="flex justify-center"><div class="avc avfit">${avHTML(AV,"w-full")}</div></div>
<div class="avpre">${pre.map(([k,l])=>`<button data-act="avpre" data-v="${k}" class="avpb" aria-label="Gaya ${l}"><span class="avpc avfit">${avHTML(avPreset(k),"w-full")}</span><small>${l}</small></button>`).join("")}</div>
<div class="avtabs" role="tablist">${AVTABS.map((t,i)=>`<button data-act="avtab" data-i="${i}" role="tab" aria-selected="${i===AVT}" class="${i===AVT?"on":""}">${t}</button>`).join("")}</div>
<section class="${card} !p-3.5 mt-3">${AVROWS[AVT].map(row).join("")}${AVT===4?swr("Warna","bc",AVC):""}${AVT===0?swr("Warna kulit","sk",AVS):""}</section>
<button data-act="avsave" class="btn w-full mt-4">Simpan avatar</button><div style="height:96px"></div>`};
