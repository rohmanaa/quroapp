/* Layar Ulangi: ringkasan, soal (Arab -> pilih bacaan Latin), lalu hasil. Logika di stores/review.js */
V.review=()=>{
  const head=`<h1 class="text-3xl font-black leading-none">Ulangi</h1><p class="text-mute text-xs font-bold mt-1 mb-4">Latih lagi bacaan yang pernah salah</p>`;
  if(RV&&RV.i<RV.qs.length){const q=RV.qs[RV.i],n=RV.qs.length,d=RV.pick>=0,ok=d&&q.opts[RV.pick]===q.ans;
    return `<div class="flex items-center gap-3 mb-4"><button data-act="rvx" class="ib" aria-label="Keluar">${ic("x")}</button><div class="flex-1">${pb((RV.i+(d?1:0))/n*100)}</div><b class="text-mute text-sm">${RV.i+1}/${n}</b></div>
<section class="${card} text-center"><p class="text-sm font-bold text-mute mb-1">Bacaan ini dibaca…</p><div class="py-2">${wzAr(q.ar,"text-[52px]")}</div><button data-act="rvhear" class="btn btn-w !py-2 !px-4 text-sm mt-1" style="border:2px solid var(--line)">${ic("vol","w-4 h-4")}Dengar</button></section>
<div class="opt-g">${q.opts.map((o,i)=>{const isA=o===q.ans,me=i===RV.pick;let c="";if(d){if(isA)c="ok fx-ok";else if(me)c="no fx-no"}
      return `<button data-act="rvopt" data-i="${i}" ${d?"disabled":""} class="wz-o ${c}"><span dir="ltr" class="flex-1 text-center">${o}</span></button>`}).join("")}</div>
${d?`<div class="pm-fb ${ok?"ok":"no"}"><b>${ok?"Benar! Alhamdulillah":"Bacaannya: "+q.ans}</b><button data-act="rvnext" class="btn w-full mt-3">${RV.i+1>=n?"Lihat hasil":"Lanjut"}</button></div>`:""}`}
  const due=msDue().length,done=Object.values(MS).filter(x=>msValid(x)&&x.c>=RV_OK).length;
  if(RV)return head+`<section class="${card} text-center"><div class="flex justify-center">${rxImg(RV.right===RV.qs.length?"berhasil":"pengingat","w-28")}</div><h2 class="text-xl font-black mt-2">${RV.right} dari ${RV.qs.length} benar</h2><p class="text-sm font-bold text-mute mt-1">Bacaan yang benar ${RV_OK} kali berturut-turut keluar dari daftar.</p></section>
${due?`<button data-act="rvstart" class="btn w-full mt-4">Ulangi lagi (${due})</button>`:""}<button data-act="rvx" class="w-full mt-3 py-3 font-black text-brand">Selesai</button>`;
  return head+`<section class="${card} text-center"><div class="flex justify-center">${rxImg(due?"pengingat":"benar","w-28")}</div>
${due?`<h2 class="text-5xl font-black text-brand mt-2">${due}</h2><p class="font-extrabold">bacaan perlu diulang</p><p class="text-sm font-bold text-mute mt-1">Satu sesi maksimal ${RV_SESI} soal.</p>`:`<h2 class="text-xl font-black mt-2">Belum ada yang perlu diulang</h2><p class="text-sm font-bold text-mute mt-1">Kalau ada jawaban yang salah saat belajar, bacaannya muncul di sini.</p>`}
${done?`<p class="text-sm font-black text-brand mt-3">${done} bacaan sudah dikuasai</p>`:""}</section>
${due?`<button data-act="rvstart" class="btn w-full mt-4">Mulai ulangi</button>`:`<button data-go="books" class="btn w-full mt-4">Belajar di peta Iqro</button>`}`};
