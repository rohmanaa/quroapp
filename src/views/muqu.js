/* Pemutar unit Muqaddimah (V.muqu) + penanganan tombol data-mq. Memakai MQ, muqStart, muqActStart, GK_shf dari src/views/muq.js. */
V.muqu=()=>{const u=MQ_UNITS[MQ.u-1],steps=muqSteps(MQ.u);
 if(MQ.done){const st=MQS.u[MQ.u]?MQS.u[MQ.u].stars:0;return `<div class="text-center mt-6"><h1 class="text-3xl font-black">Unit ${u.n} selesai!</h1><p class="text-mute font-bold mt-2">${"★".repeat(st)}</p><p class="text-sm mt-2">Kamu sudah mengenal huruf-huruf pertama!</p></div><button data-mq="back" class="btn w-full mt-6">Kembali ke Muqaddimah</button>`}
 const s=steps[MQ.i];if(!s)return "";const pr=Math.round(MQ.i/steps.length*100);
 const head=`<div class="flex items-center gap-3 mb-4"><button data-mq="back" class="ib" aria-label="Keluar">${ic("x")}</button><div class="flex-1 h-3 rounded-full bg-soft"><div class="h-3 rounded-full bg-brand" style="width:${pr}%"></div></div></div><h2 class="text-xl font-black text-center mb-4">Unit ${u.n} · ${u.t}</h2>`;
 let body="";
 if(s.k==="pel"){const ch=s.c;body=`<section class="${card} text-center"><div class="ar text-[120px] leading-[1.6]">${ch}</div><p class="mt-3 font-bold">Ini adalah huruf ${muqName(ch)} (${ch}).</p></section><div class="mt-4 flex gap-2"><button data-mq="next" class="btn flex-1">Lanjut</button></div>`}
 else if(s.k==="d1"){const st=MQ.st;body=`<p class="text-center font-bold mb-3">Mana huruf <b class="text-brand">${muqName(u.letters[0])}</b>?</p><div class="grid grid-cols-3 gap-3">${st.opts.map(c=>`<button data-mq="pick" data-c="${c}" class="${card} ar text-4xl py-4">${c}</button>`).join("")}</div><p class="text-center text-sm font-bold mt-3 text-mute">${st.msg}</p>`}
 else if(s.k==="c2"){const st=MQ.st;body=`<p class="text-center font-bold mb-3">Ketuk semua huruf ${u.letters[0]}.</p><div class="grid grid-cols-3 gap-3">${st.cells.map((x,i)=>`<button data-mq="cell" data-i="${i}" class="${card} ar text-4xl py-4 ${x.on?"opacity-40":""}">${x.c}</button>`).join("")}</div><p class="text-center text-sm font-bold mt-3 text-mute">${st.msg}</p>`}
 else if(s.k==="s3"){const st=MQ.st;body=`<p class="text-center font-bold mb-3">Susun huruf berikut menjadi urutan yang benar.</p><div dir="rtl" class="flex justify-center gap-3 mb-4">${st.slots.map((c,i)=>`<button data-mq="slot" data-i="${i}" class="${card} ar text-4xl w-20 h-20 grid place-items-center ${c?"":"border-dashed"}">${c||""}</button>`).join("")}</div><div dir="rtl" class="flex justify-center gap-3">${st.tiles.map((c,i)=>`<button data-mq="tile" data-i="${i}" class="${card} ar text-4xl w-20 h-20 grid place-items-center ${st.slots.includes(c)?"opacity-30":""}">${c}</button>`).join("")}</div><p class="text-center text-sm font-bold mt-3 text-mute">${st.msg}</p>`}
 return head+body};
document.addEventListener("click",e=>{const t=e.target.closest("[data-mq]");if(!t)return;const a=t.dataset.mq,steps=muqSteps(MQ.u),s=steps[MQ.i];
 if(a==="open")return muqStart(+t.dataset.n);
 if(a==="back"){MQ.done=false;return go("muq")}
 const adv=()=>{MQ.i++;MQ.st=null;if(MQ.i>=steps.length){muqFinish(MQ.u,MQ.wrong);MQ.done=true}else if(steps[MQ.i].k!=="pel")muqActStart();render()};
 if(a==="next"){adv();return}
 if(a==="pick"&&s&&s.k==="d1"){const u=MQ_UNITS[MQ.u-1];if(t.dataset.c===u.letters[0]){MQ.st.msg="Benar!";return adv()}MQ.wrong++;MQ.st.msg="Belum tepat, coba lagi ya";return render()}
 if(a==="cell"&&s&&s.k==="c2"){const x=MQ.st.cells[+t.dataset.i];if(x.on)return;const u=MQ_UNITS[MQ.u-1];if(x.c===u.letters[0]){x.on=1;MQ.st.found++;MQ.st.msg="";if(MQ.st.found>=3){MQ.st.msg="Hebat!";return adv()}return render()}MQ.wrong++;MQ.st.msg="Itu bukan huruf "+u.letters[0]+", coba lagi";return render()}
 if(a==="tile"&&s&&s.k==="s3"){const st=MQ.st,c=st.tiles[+t.dataset.i];if(st.slots.includes(c))return;const k=st.slots.indexOf(null);if(k<0)return;st.slots[k]=c;st.msg="";if(st.slots.every(Boolean)){if(st.slots.join("")===MQ_UNITS[MQ.u-1].letters.join("")){st.msg="Benar!";return adv()}MQ.wrong++;st.msg="Urutannya belum tepat";st.slots=[null,null,null]}return render()}
 if(a==="slot"&&s&&s.k==="s3"){const st=MQ.st,k=+t.dataset.i;if(st.slots[k]){st.slots[k]=null;st.msg="";render()}return}
});
