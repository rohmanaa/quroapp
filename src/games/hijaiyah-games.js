/* Game Hijaiyah (dipulihkan dari archive/hijaiyah-migration/copy/games) sebagai game native.
   Tiap game dibungkus IIFE agar variabel internalnya (ML, tinit, A, dst.) tidak bentrok. Daftarnya memakai kunci dari MG (src/data/games.js). */

/* Susun Huruf */
(function(){
const A={ar:"ا",n:"Alif",lat:"ALIF",w:"Apel",e:"🍎",h:130};
GN.reg("build",{slug:"susun-huruf",title:"Susun Huruf",hint:"Susun nama huruf Arab ini dengan huruf Latin.",
 init:()=>({ok:0,tiles:GN.shf(["A","L","I","F","K","M","E"]),put:[null,null,null,null]}),
 view:s=>`<div class="tile rounded-[28px] p-4 text-center" style="--h:${A.h}"><div class="flex items-center justify-center gap-4"><span class="ar text-[96px] leading-[1.4]">${A.ar}</span><span class="mas">${fe("red-apple","w-20 h-20")}</span></div></div><div dir="ltr" class="flex justify-center gap-2 my-4">${s.put.map((t,i)=>`<button data-act="gn_bx" data-i="${i}" class="w-12 h-14 rounded-2xl grid place-items-center text-2xl font-black border-2 ${t!=null?"bg-soft text-brand border-brand":"border-dashed border-line"}">${t!=null?s.tiles[t]:""}</button>`).join("")}</div><div dir="ltr" class="flex justify-center flex-wrap gap-2">${s.tiles.map((c,i)=>`<button data-act="gn_bt" data-i="${i}" class="w-12 h-12 rounded-2xl bg-card border-2 border-line text-xl font-black shadow-[0_3px_0_var(--line)] ${s.put.includes(i)?"opacity-30 pointer-events-none":""}">${c}</button>`).join("")}</div><button data-act="gn_bc" class="btn w-full mt-4">Cek jawaban</button>`,
 act(a,i,s,c){
  if(a==="gn_bt"){const f=s.put.indexOf(null);if(f<0)return false;s.put[f]=i}
  if(a==="gn_bx")s.put[i]=null;
  if(a==="gn_bc"){if(s.put.includes(null))return c.toast("Isi semua kotak dulu ya");
   if(s.put.map(n=>s.tiles[n]).join("")===A.lat)c.win();else{c.toast("Belum tepat, coba lagi ya");s.put=[null,null,null,null]}}}
});
})();

/* Memory Huruf: 4 level x 8 huruf (daftar huruf bersama L) */
(function(){
const MPL=8,MEMN=MPL,MLV=Math.ceil(L.length/MPL);let ML=0;
GN.reg("match",{slug:"memory-huruf",title:"Memory Huruf",hint:"Balik dua kartu, cocokkan dua huruf Arab yang sama. Tiap level 8 huruf.",
 init:()=>({ok:0,cards:GN.shf(L.slice(ML*MPL,ML*MPL+MPL).flatMap((l,j)=>{const p=ML*MPL+j;return [{p,t:0},{p,t:0}]})),open:[],done:{},n:0,mv:0,lock:0}),
 view:s=>`<div class="flex gap-2 mb-2 overflow-x-auto">${Array.from({length:MLV},(_,v)=>`<button data-act="gn_lv" data-i="${v}" class="${GN.chip} !text-xs !px-3 !py-1.5 shrink-0 ${v===ML?"bg-brand text-on":"bg-soft text-brand"}">Level ${v+1}</button>`).join("")}</div><p class="text-xs font-bold text-mute mb-3">${L[ML*MPL][1]} – ${L[Math.min(L.length,ML*MPL+MPL)-1][1]}</p><div class="flex items-center justify-between mb-3"><span class="${GN.chip} bg-soft text-brand">Pasangan <b id="mp">${s.n}</b>/${MEMN}</span><span class="${GN.chip} bg-soft text-brand">Langkah <b id="mm">${s.mv}</b></span></div><div dir="ltr" class="grid grid-cols-4 gap-2.5">${s.cards.map((c,i)=>`<button data-act="gn_mf" data-i="${i}" class="mc ${s.done[i]?"ok":""}" style="--h:${c.p*12}" aria-label="Kartu ${i+1}"><i><s>${ic("moon","w-5 h-5")}</s><b>${c.t?`<span class="font-black text-[13px] leading-tight text-center px-0.5">${L[c.p][1]}</span>`:`<span class="ar text-[46px] leading-[1.5]">${L[c.p][0]}</span>`}</b></i></button>`).join("")}</div>`,
 next:c=>{ML++;c.reset()},
 act(a,i,s,c){
  if(a==="gn_lv"){ML=i;c.reset();return false}
  if(a!=="gn_mf")return;
  if(s.lock||s.done[i]||s.open.includes(i))return false;
  c.t.classList.add("on");s.open.push(i);
  if(s.open.length===2){const[x,y]=s.open,bx=document.querySelectorAll(".mc");s.mv++;const m=document.getElementById("mm");if(m)m.textContent=s.mv;s.lock=1;
   if(s.cards[x].p===s.cards[y].p)setTimeout(()=>{s.done[x]=s.done[y]=1;bx[x]?.classList.add("ok");bx[y]?.classList.add("ok");s.n++;s.open=[];s.lock=0;const e=document.getElementById("mp");if(e)e.textContent=s.n;
    if(s.n===MEMN){const nx=ML<MLV-1;c.win({t:"Yey Alhamdulillah, benar!",p:nx?"Level "+(ML+1)+" selesai dalam "+s.mv+" langkah.":"Semua 30 huruf sudah kamu kuasai!",b:nx?"Level berikutnya":"Lanjut",again:nx})}},450);
   else setTimeout(()=>{bx[x]?.classList.remove("on");bx[y]?.classList.remove("on");s.open=[];s.lock=0},850)}
  return false}
});
})();

/* Tebak Huruf: apel diawali huruf hijaiyah yang mana? */
(function(){
GN.reg("pick",{slug:"tebak-huruf",title:"Tebak Huruf",hint:"Apel diawali huruf hijaiyah yang mana?",
 init:()=>({ok:0,bad:{},o:GN.shf(["ا","ب","ت"])}),
 view:s=>`<div class="text-center mb-4"><span class="flex justify-center mas">${fe("red-apple","w-28 h-28")}</span><b class="text-2xl">Apel</b></div><div class="grid grid-cols-3 gap-3">${s.o.map((c,i)=>GN.arb(c,i,"gn_pk",s.bad[c]?"opacity-40":"")).join("")}</div>`,
 act(a,i,s,c){if(a!=="gn_pk")return;const h=s.o[i];if(h==="ا")c.win();else{s.bad[h]=1;c.toast("Belum tepat, coba lagi ya")}}
});
})();

/* Telusuri: ikuti garis putus-putus dari atas ke bawah dengan jari (canvas) */
(function(){
function tinit(s){const c=document.getElementById("tc");if(!c)return;const x=c.getContext("2d");x.lineWidth=14;x.lineCap=x.lineJoin="round";x.strokeStyle=x.fillStyle="#3DB54A";let d=0,l;
 const P=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*320/r.height]};
 c.onpointerdown=e=>{d=1;c.setPointerCapture(e.pointerId);l=P(e);s.pts.push(l);x.beginPath();x.arc(l[0],l[1],7,0,7);x.fill()};
 c.onpointermove=e=>{if(!d)return;const p=P(e),n=Math.max(1,Math.ceil(Math.hypot(p[0]-l[0],p[1]-l[1])/8));for(let i=1;i<=n;i++)s.pts.push([l[0]+(p[0]-l[0])*i/n,l[1]+(p[1]-l[1])*i/n]);x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(p[0],p[1]);x.stroke();l=p};
 c.onpointerup=c.onpointercancel=()=>d=0}
GN.reg("trace",{slug:"telusuri",title:"Telusuri",hint:"Ikuti garis putus-putus dengan jarimu, dari atas ke bawah.",
 init:()=>({ok:0,pts:[]}),
 view:s=>`<div class="relative mx-auto" style="max-width:300px"><svg viewBox="0 0 300 320" class="w-full rounded-3xl bg-soft"><line x1="150" y1="40" x2="150" y2="280" stroke="var(--card)" stroke-width="44" stroke-linecap="round"/><line x1="150" y1="40" x2="150" y2="280" stroke="${s.ok?"#3DB54A":"var(--mute)"}" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/><circle cx="150" cy="40" r="14" fill="#3DB54A"/><text x="150" y="46" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">1</text></svg>${s.ok?"":`<canvas id="tc" width="300" height="320" class="absolute inset-0 w-full h-full" style="touch-action:none"></canvas>`}</div>${s.ok?"":`<div class="flex gap-3 mt-4"><button data-act="gn_tr" class="btn btn-w">Ulang</button><button data-act="gn_tc" class="btn flex-1">Selesai</button></div>`}`,
 after:s=>tinit(s),
 act(a,i,s,c){
  if(a==="gn_tr")s.pts=[];
  if(a==="gn_tc"){const g=s.pts;if(g.length<8)return c.toast("Telusuri garisnya dulu ya");let cv=0;for(let j=0;j<=10;j++)if(g.some(p=>Math.hypot(p[0]-150,p[1]-(40+24*j))<30))cv++;const nr=g.filter(p=>Math.abs(p[0]-150)<45&&p[1]>20&&p[1]<300).length/g.length;if(cv>=9&&nr>=.7)c.win();else{c.toast("Hampir! Ikuti garisnya dari atas ke bawah");s.pts=[]}}}
});
})();

/* Cari Huruf: temukan semua huruf Alif yang bersembunyi (ada 3) */
(function(){
GN.reg("find",{slug:"cari-huruf",title:"Cari Huruf",hint:"Ketuk semua huruf Alif yang bersembunyi (ada 3).",
 init:()=>({ok:0,cells:["ب","ا","ت","ث","ن","ا","ل","ب","ي","ا","ت","ث"],f:{}}),
 view:s=>`<div class="grid grid-cols-3 gap-3">${s.cells.map((c,i)=>GN.arb(c,i,"gn_fd",s.f[i]?"ring-4 ring-brand":"")).join("")}</div><p class="text-center font-black text-brand mt-3">Ditemukan ${Object.keys(s.f).length}/3</p>`,
 act(a,i,s,c){if(a!=="gn_fd")return;if(s.cells[i]==="ا"){s.f[i]=1;if(Object.keys(s.f).length===3)c.win()}else c.toast("Itu bukan Alif, coba lagi ya")}
});
})();

/* Lanjutkan Huruf: pilih huruf yang datang setelah huruf ini (urutan hijaiyah) */
(function(){
GN.reg("next",{slug:"lanjutkan-huruf",title:"Lanjutkan Huruf",hint:"Pilih huruf yang datang setelah huruf ini, sesuai urutan hijaiyah.",
 init:()=>{const i=Math.floor(Math.random()*27),c=i+1,o=[c];while(o.length<3){const r=Math.floor(Math.random()*29);if(r!==c&&r!==i&&!o.includes(r))o.push(r)}return {ok:0,bad:{},q:i,o:GN.shf(o)}},
 view:s=>`<div class="text-center mb-4"><div dir="rtl" class="flex justify-center items-center gap-3"><span class="tile ar rounded-2xl w-20 h-24 text-[56px] grid place-items-center" style="--h:${s.q*12}">${L[s.q][0]}</span><span class="tile rounded-2xl w-20 h-24 grid place-items-center text-4xl font-black" style="--h:0">?</span></div><b class="block mt-2">${L[s.q][1]} → ?</b></div><div class="grid grid-cols-3 gap-3">${s.o.map((c,i)=>GN.arb(L[c][0],i,"gn_nx",s.bad[c]?"opacity-40":"")).join("")}</div>`,
 act(a,i,s,c){if(a!=="gn_nx")return;const h=s.o[i];if(h===s.q+1)c.win();else{s.bad[h]=1;c.toast("Belum tepat, coba lagi ya")}}
});
})();
