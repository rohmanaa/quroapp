const fxConf=()=>`<div class="fx-conf">${Array.from({length:18},(_,k)=>`<i style="left:${(k*37)%100}%;background:${["#FFD54A","#3FBF5A","#FF7EB6","#5BC0EB","#FF9F43"][k%5]};--dx:${((k*53)%160)-80}px;--dy:${-60-((k*29)%120)}px;--rt:${(k*97)%360}deg;animation-delay:${(k%6)*.05}s"></i>`).join("")}</div>`;
/* Level Selesai (referensi): hasil belajar satu halaman lewat wizard */
function lvDone(q){const n=q.stars,s3=Math.min(3,n),hasNx=q.pn<JL[q.jl].n&&pgOpen(q.jl,q.pn+1),coinsGot=(q.got||0)+(q.gain||0)*2;
 return `<section class="lc-hero">${n>=3?fxConf():""}<div class="flex justify-center">${mas("w-28",["bingung","semangat","senang","rayakan","rayakan"][n])}</div><h1 class="text-3xl font-black mt-1">${n?"Level Selesai!":"Belum berhasil"}</h1><div class="lc-st" aria-label="${s3} dari 3 bintang">${[1,2,3].map(i=>`<span class="${i<=s3?"on fx-star":""}" style="animation-delay:${i*.15}s">${ic("star","w-14 h-14")}</span>`).join("")}</div>
<p class="text-sm font-bold" style="color:#5B4A2A">${n===4?"Sempurna! Semua baris benar.":q.right+" dari "+q.qs.length+" jawaban benar"} · Iqro ${q.jl} · Level ${q.pn}</p>
<div class="lc-r"><span>${coin("w-5 h-5")}+${coinsGot}</span><span style="color:#E8590C">${ic("flame","w-5 h-5")}${streakN()} hari</span></div>
${q.unlock?`<div class="flex items-center justify-center gap-2 bg-soft text-brand rounded-2xl p-3 mt-3 font-black text-sm">${ic("lock","w-5 h-5")}${q.unlock}</div>`:q.need?`<p class="text-xs font-bold mt-3" style="color:#8A5A00">${q.need}</p>`:""}
${(()=>{const h=n>0?krHuruf(q.jl,q.pn):null;return h&&h.length?`<div class="lc-kn">${ic("book","w-6 h-6")}<p>Kamu sudah mengenal huruf <b dir="rtl" class="ar">${h.join(" ")}</b>!</p></div>`:""})()}
${q.fresh.length?`<div class="jx-bd">${ic("trophy","w-5 h-5")}Lencana baru: ${q.fresh.join(", ")}</div>`:""}</section>
${hasNx?`<button data-act="wznext" class="btn w-full mt-5">Lanjut ke Level ${q.pn+1}</button>`:`<button data-act="qzdone" class="btn w-full mt-5">Kembali ke Peta</button>`}
${hasNx?`<button data-act="qzdone" class="w-full mt-2 py-3 font-black text-brand">Kembali ke Peta</button>`:""}
<div class="lc-sec"><button data-act="qzagain" class="btn btn-w">Ulangi level</button>${n>0?`<button data-act="shareres" data-k="quiz" class="btn btn-w">Bagikan +2 ${coin("w-4 h-4")}</button>`:""}</div>`}
V.quizres=()=>{if(QZ&&QZ.w)return lvDone(QZ);const q=QZ,n=q.stars,m=["Tidak apa-apa, ayo belajar dulu lalu coba lagi","Semangat! Ayo coba lagi","Bagus! Sedikit lagi bintangmu penuh","Yey Alhamdulillah, hampir sempurna!","Yay MasyaAllah! Sempurna!"][n];
 return `<section class="hero rounded-[32px] p-4 pb-5 text-center relative overflow-hidden">${n>=3?fxConf():""}<div class="flex justify-center items-end gap-2 mb-2">${[1,2,3,4].map(i=>`<span style="animation-delay:${i*.15}s" class="st ${i<=n?"fx-star":"off"} ${i%2?"":"-mt-4"}">${ic("star","w-11 h-11")}</span>`).join("")}</div>
<div class="bg-card text-ink rounded-[28px] p-5 pt-3 border-4 border-[#FFE27A] relative"><div class="flex justify-center -mt-14">${mas("w-20",["bingung","semangat","senang","rayakan","rayakan"][n])}</div><h2 class="text-xl font-black mt-1">${m}</h2><div class="text-7xl font-black text-brand leading-tight mt-2 fx-bump">${q.right}<small class="text-3xl text-mute">/${q.qs.length}</small></div><p class="font-extrabold text-brand text-sm">${qzTitle()}</p>
${q.unlock?`<div class="flex items-center justify-center gap-2 bg-soft text-brand rounded-2xl p-3 mt-4 font-black text-sm">${ic("lock","w-5 h-5")}${q.unlock}</div>`:q.need?`<p class="text-xs text-mute font-bold mt-3">${q.need}</p>`:""}
${q.fresh.length?`<div class="text-left bg-soft rounded-2xl p-3 mt-4"><b class="text-sm">Lencana baru!</b><p class="text-xs text-mute font-semibold mt-1">${q.fresh.join(", ")}</p></div>`:""}
${q.gain?`<p class="flex items-center justify-center gap-1.5 text-sm font-black mt-3">${coin()}+${q.gain*2} koin masuk</p>`:""}</div></section>
${n>0?`<button data-act="shareres" data-k="quiz" class="btn w-full mt-5">Bagikan ke Komunitas +2 ${coin("w-5 h-5")}</button>`:""}
${q.w&&q.pn<JL[q.jl].n&&pgOpen(q.jl,q.pn+1)?`<button data-act="wznext" class="btn w-full mt-3">Lanjut ke Halaman ${q.pn+1}</button>`:""}
<button data-act="qzagain" class="btn btn-w w-full mt-3" style="border:2px solid var(--line)">Ulangi kuis</button>
<button data-act="qzdone" class="w-full mt-3 py-3 font-black text-brand">Selesai</button>`};
