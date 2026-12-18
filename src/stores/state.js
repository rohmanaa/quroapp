/* State aplikasi + localStorage: tema, akun, pengaturan baca, waktu belajar, bookmark */
let hk=0;
/* Baca JSON dari localStorage dengan cek bentuk; data rusak/diubah diabaikan */
const lsj=(k,ok,def)=>{try{const v=JSON.parse(localStorage.getItem(k));return ok(v)?v:def}catch(e){return def}};
const isO=v=>v&&typeof v==="object"&&!Array.isArray(v);
let TH="system";try{TH=localStorage.getItem("iqro_th")||"system"}catch(e){}
function setTheme(m){TH=m;try{localStorage.setItem("iqro_th",m)}catch(e){}const r=document.documentElement;if(m==="system")r.removeAttribute("data-theme");else r.setAttribute("data-theme",m)}
setTheme(["light","dark"].includes(TH)?TH:"system");
let U=null,G="",RS=1,otpC="",lk={},emo={},emoP=null;try{const a=lsj("iqro_acc",x=>isO(x)&&typeof x.name==="string"&&x.name.length<=20,null);if(a&&localStorage.getItem("iqro_ses")==="1")U=a}catch(e){}
let S=U?"home":"welcome",pg=0,sel=0,play=false,coins=130,ci=0,claimed=false,tabF=0,li=0;
let jl=1,pn=1,showLat=true,iqDN={},iqLast={},fsOn=false,pj=1,useColor=true,petOpen=false,fz=1,BK=null,trans="slide",mblink=true,navDir=1,fromGames=false;
try{const z=JSON.parse(localStorage.getItem("iqro_last"));if(z&&JL[z.j]&&JL[z.j].ok){jl=z.j;pn=z.p||1}iqLast=lsj("iqro_lastj",isO,{});iqDN=lsj("iqro_done",isO,{})}catch(e){}
const persist=()=>{try{iqLast[jl]=pn;localStorage.setItem("iqro_lastj",JSON.stringify(iqLast));localStorage.setItem("iqro_last",JSON.stringify({j:jl,p:pn}));localStorage.setItem("iqro_done",JSON.stringify(iqDN))}catch(e){}};
let rs=.6,autoSay=true;
let useTj=true,iqQZ={},iqPosts=[];
try{iqQZ=lsj("iqro_quiz",isO,{});iqPosts=lsj("iqro_posts",a=>Array.isArray(a)&&a.every(x=>isO(x)&&typeof x.n==="string"),[])}catch(e){}
try{const z=JSON.parse(localStorage.getItem("iqro_set"));if(z){useTj=z.tj!==false;useColor=z.c!==false;showLat=z.l!==false;if(z.z>=0&&z.z<=2)fz=z.z;if(z.t)trans=z.t;mblink=z.mb!==false;if(z.r>=.3&&z.r<=1)rs=z.r;autoSay=z.a!==false}}catch(e){}
const saveSet=()=>{try{localStorage.setItem("iqro_set",JSON.stringify({c:useColor,l:showLat,z:fz,t:trans,mb:mblink,tj:useTj,r:rs,a:autoSay}))}catch(e){}};
/* ===== Waktu belajar nyata (tersimpan di perangkat) ===== */
const dk=d=>{d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
/* ===== Absen 7 hari (tersimpan): c = hari beruntun 0-7, d = tanggal klaim terakhir.
   Klaim hari ini -> sudah diambil; klaim kemarin -> lanjut (siklus 7 selesai mulai lagi dari 0); bolong sehari -> ulang dari 0. ===== */
const absLoad=()=>{const v=lsj("iqro_absen",x=>isO(x)&&Number.isInteger(x.c)&&x.c>=0&&x.c<=7&&typeof x.d==="string",{c:0,d:""}),t=dk();if(v.d===t)return{c:v.c,claimed:true};const y=new Date();y.setDate(y.getDate()-1);if(v.d===dk(y))return{c:v.c===7?0:v.c,claimed:false};return{c:0,claimed:false}};
const absSave=()=>{try{localStorage.setItem("iqro_absen",JSON.stringify({c:ci,d:dk()}))}catch(e){}};
{const a=absLoad();ci=a.c;claimed=a.claimed}
/* lewat tengah malam saat app terbuka: segarkan status absen */
document.addEventListener("visibilitychange",()=>{if(document.hidden)return;const a=absLoad();if(a.c!==ci||a.claimed!==claimed){ci=a.c;claimed=a.claimed;if(S==="home"||S==="daily")render()}});
let iqT={},goal=10,lastAct=Date.now(),goalMsg="";
try{iqT=lsj("iqro_time",isO,{});goal=+localStorage.getItem("iqro_goal")||10;goalMsg=localStorage.getItem("iqro_gmsg")||""}catch(e){}
const saveT=()=>{try{localStorage.setItem("iqro_time",JSON.stringify(iqT))}catch(e){}};
let iqBM={};iqBM=lsj("iqro_bm",isO,{});
const saveBM=()=>{try{localStorage.setItem("iqro_bm",JSON.stringify(iqBM))}catch(e){}};
let offBusy=0;
const acc=()=>{try{return JSON.parse(localStorage.getItem("iqro_acc"))}catch(e){return null}};
const ses=U=>{try{if(U)localStorage.setItem("iqro_ses","1");else localStorage.removeItem("iqro_ses")}catch(e){}};
