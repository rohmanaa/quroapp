/* Toko Reaksi: beli reaksi dengan koin, pakai sebagai reaksi di Komunitas dan Leaderboard.
   Toko: localStorage "iqro_shop" = {own:[id...], spent:total koin terpakai}.
   "spent" ikut disinkronkan (nilai terbesar menang) supaya belanja tidak "dikembalikan" saat sinkron antar HP, lihat merge() di cloud.js.
   Reaksi: localStorage "iqro_react" = {"p:<id kabar>":idReaksi,"u:<nama>":idReaksi}. Hanya reaksi yang dimiliki yang bisa dipilih. */
const SH_FREE=["berhasil","benar","salah","info"];
/* ID maskot lama (v1.60 dan sebelumnya) -> reaksi yang paling dekat, supaya data pengguna lama tetap bisa dipakai */
const SH_MIG={utama:"berhasil",melambai:"berhasil",senang:"berhasil",semangat:"sukses",rayakan:"hadiah",ngantuk:"tidur",bingung:"tanya",iqro1:"berhasil",iqro2:"bintang",iqro3:"pencapaian",iqro4:"cinta",iqro5:"medali",iqro6:"pencapaian",excited:"bintang",keren:"pencapaian",bangga:"medali",marah:"salah",kesal:"kesalahan",sedih:"sedih",kedinginan:"cemas",tidur:"tidur"};
const shopMig=i=>SH_MIG[i]||i;
const shopLoad=()=>{const d={own:SH_FREE.slice(),spent:0};try{const v=JSON.parse(localStorage.getItem("iqro_shop"));if(v&&typeof v==="object"){const ids=SHOP.map(x=>x.id);if(Array.isArray(v.own))v.own.forEach(i=>{i=shopMig(i);if(ids.includes(i)&&!d.own.includes(i))d.own.push(i)});if(Number.isInteger(v.spent)&&v.spent>=0&&v.spent<=1e7)d.spent=v.spent}}catch(e){}return d};
let SH=shopLoad();
const shopSave=()=>{try{localStorage.setItem("iqro_shop",JSON.stringify(SH));localStorage.setItem("iqro_coins",String(Math.max(0,Math.floor(coins)||0)))}catch(e){}};
const shopHas=id=>SH.own.includes(id);
function shopBuy(id){const it=SHOP.find(x=>x.id===id);if(!it||shopHas(id))return;if(coins<it.p)return toast("Koinmu belum cukup. Yuk selesaikan misi dan kuis!","sedih");
 coins-=it.p;SH.spent+=it.p;SH.own.push(id);shopSave();render();toast(it.n+" jadi milikmu. Yey Alhamdulillah!","berhasil")}

/* ---- reaksi ---- */
const rxLoad=()=>{const d={};try{const v=JSON.parse(localStorage.getItem("iqro_react")),ids=SHOP.map(x=>x.id);if(v&&typeof v==="object"&&!Array.isArray(v))Object.keys(v).slice(0,400).forEach(k=>{const m=shopMig(v[k]);if(/^[pu]:.{1,30}$/.test(k)&&ids.includes(m))d[k]=m})}catch(e){}return d};
let RX=rxLoad();
function rxSet(k,id){if(!/^[pu]:.{1,30}$/.test(k)||!shopHas(id))return false;RX[k]=id;try{localStorage.setItem("iqro_react",JSON.stringify(RX))}catch(e){}return true}
document.addEventListener("click",e=>{const t=e.target.closest("[data-act]");if(!t)return;const a=t.dataset.act,id=t.dataset.id;
 if(a==="shopbuy"){const it=SHOP.find(x=>x.id===id);if(!it)return;if(coins<it.p)return toast("Koinmu belum cukup. Yuk selesaikan misi dan kuis!","sedih");modal({center:1,t:"Beli "+it.n+"?",p:"Harga "+it.p+" koin. Koinmu sekarang "+coins+".",ok:1,b:"Batal",y:"Beli"});mok=()=>shopBuy(id)}
 if(a==="rx")rxOpen(t.dataset.k);
 if(a==="rxset"){if(rxSet(t.dataset.k,id)){$("#m").classList.add("hidden");render();toast("Reaksi "+rxName(id)+" terkirim!")}}
 if(a==="rxshop"){$("#m").classList.add("hidden");go("shop")}});
