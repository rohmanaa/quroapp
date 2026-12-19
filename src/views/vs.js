/* Layar Duel lawan Quro Bot (logika di stores/vs.js) */
V.vs=()=>{if(!VS)return `<div class="text-center mt-10"><button data-act="vsgo" class="btn">Mulai duel</button></div>`;
  const b=VS.bot0,n=VS.qs.length,chip=(nm,sc,pp,c)=>`<div class="vs-p ${c}"><small>${nm}</small><b>${sc}</b>${pp!=null?`<em>${pp>0?"+"+pp:"0"}</em>`:""}</div>`;
  const hd=`<div class="flex items-center gap-3 mb-3"><button data-act="vsx" class="ib" aria-label="Keluar dari duel">${ic("x")}</button><h1 class="flex-1 font-black text-lg">Duel Iqro ${jl}</h1><b class="text-mute text-sm">${Math.min(VS.i+1,n)}/${n}</b></div>`;
  if(VS.done){const w=VS.me>VS.bot,d=VS.me===VS.bot;
    return hd+`<section class="${card} text-center"><div class="flex justify-center">${mas("w-28",w?"rayakan":d?"senang":"semangat")}</div><h2 class="text-2xl font-black mt-2">${w?"Kamu menang!":d?"Seri!":"Quro Bot menang"}</h2><div class="vs-sc mt-3">${chip("Kamu",VS.me,null,"me")}${chip(b.n,VS.bot,null,"bot")}</div><p class="font-extrabold mt-3 inline-flex items-center gap-1">${coin()}+${VS.reward}</p></section><button data-act="vsagain" class="btn w-full mt-4">Duel lagi</button><button data-act="vsx" class="w-full mt-2 py-3 font-black text-brand">Selesai</button><button data-act="vsfriend" class="vs-fr">Lawan teman · segera hadir</button>`}
  const q=VS.qs[VS.i],r=VS.ph==="r";
  return hd+`<div class="vs-sc">${chip("Kamu",VS.me,r?VS.mp:null,"me")}${chip(b.n,VS.bot,r?VS.bp:null,"bot")}</div>
<div class="vs-tm" aria-hidden="true"><i id="vsbar" style="width:${r?0:100}%"></i></div>
<h2 class="text-xl font-black text-center">Bacaan ini dibaca…</h2><section class="${card} text-center mt-3"><div class="py-2">${wzAr(q.ar.split(/\s+/).join(" "),"text-[52px]")}</div></section>
<div class="opt-g mt-3">${q.opts.map((o,i)=>{const isA=o===q.ans,me=i===VS.ans;let c="";if(r){if(isA)c="ok fx-ok";else if(me)c="no fx-no"}return `<button data-act="vsopt" data-i="${i}" ${r?"disabled":""} class="wz-o ${c}"><span dir="ltr" class="flex-1 text-center">${o}</span></button>`}).join("")}</div>
${r?`<div class="pm-fb ${VS.ans>=0&&q.opts[VS.ans]===q.ans?"ok":"no"}"><b>${VS.ans===-2?"Waktu habis! Bacaannya: "+q.ans:VS.mp>0?"Benar! Alhamdulillah":"Bacaannya: "+q.ans}</b><button data-act="vsnext" class="btn w-full mt-3">${VS.i+1>=n?"Lihat hasil":"Lanjut"}</button></div>`:""}`};
