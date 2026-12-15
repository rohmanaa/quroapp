/* Beranda: tata letak presisi. Header (logo, koin, lonceng) ada di shell index.html. */
V.home=()=>{
  const n=streakN(),fl=aiPick(n,0).fl;
  const pj=jp(jl),last=Math.max(1,maxOpen(jl)),sisa=Math.max(0,goal-todayMin());
  const fire=`<img src="src/assets/api-flame/flame-${fl}.png" alt="" class="w-14 h-14 object-contain shrink-0" draggable="false">`;
  return `
<section class="hero rounded-[32px] p-5 flex items-stretch gap-2 overflow-hidden">
  <div class="flex-1 min-w-0 flex flex-col">
    <p class="text-sm font-bold opacity-90">Assalamu’alaikum,</p>
    <h1 class="text-2xl font-black leading-tight truncate">Ahlan, ${esc(U.name)}!</h1>
    <div class="mt-3 bg-white text-brand rounded-2xl p-3">
      <div class="flex items-center justify-between gap-2">
        <div class="min-w-0">
          <b class="block text-sm font-black leading-tight truncate">Iqro ${jl} · Halaman ${pn}</b>
        </div>
        <b class="text-lg font-black shrink-0">${pj}%</b>
      </div>
      <div class="h-2 w-full bg-soft rounded-full overflow-hidden mt-2" role="progressbar" aria-valuenow="${pj}" aria-valuemin="0" aria-valuemax="100"><span class="block h-full bg-brand rounded-full" style="width:${pj}%"></span></div>
    </div>
    <button data-act="wzcont" class="btn btn-w mt-3 !py-2.5 w-full">Lanjut belajar ${ic("ar","w-4 h-4")}</button>
  </div>
  <div class="w-28 shrink-0 self-end pointer-events-none">${mas("w-28 !h-auto","senang")}</div>
</section>
<section class="grid grid-cols-2 gap-3 mt-4">
  <div class="${card} !p-3.5 flex flex-col">
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0">
        <div class="flex items-center gap-1.5 text-brand whitespace-nowrap">${ic("target","w-4 h-4 shrink-0")}<b class="text-sm">Target hari ini</b></div>
        <p class="font-black text-2xl mt-1 whitespace-nowrap">${todayMin()} <small class="text-mute text-sm font-bold">/ ${goal} menit</small></p>
      </div>
      ${fe("wrapped-gift","w-10 h-10 shrink-0")}
    </div>
    <small class="inline-flex items-center gap-1 text-mute text-xs font-bold mt-1">${ic("clock","w-3.5 h-3.5")}Sisa ${sisa} menit</small>
    <div class="mt-auto pt-3">${pb(goalPct())}</div>
  </div>
  <div class="${card} !p-3.5 flex items-center gap-3">
    ${fire}
    <div class="min-w-0">
      <b class="block text-2xl font-black leading-tight whitespace-nowrap">${n} hari</b>
      <small class="block text-xs font-bold text-mute">Streak</small>
      <small class="block text-xs font-bold ${n>0?"text-brand":"text-mute"} leading-snug mt-0.5">${n>0?esc(streakTxt(n)):"Mulai belajar hari ini"}</small>
      ${fzOwned()?`<span class="inline-flex items-center gap-0.5 mt-1 text-[10px] font-black" style="color:#3AA8E8">${ic("snow","w-3 h-3")}Pembeku <span>${fzOwned()}</span></span>`:""}
    </div>
  </div>
</section>
${absen()}
<section class="${card} mt-4 !p-3.5 flex items-center gap-3">
  <span class="w-11 h-11 rounded-2xl bg-soft text-brand grid place-items-center shrink-0">${ic("book","w-6 h-6")}</span>
  <div class="flex-1 min-w-0">
    <b class="block text-sm truncate">Iqro ${jl} – Halaman ${last}</b>
    <small class="block text-mute text-xs font-bold">${maxOpen(jl)>0?"Terakhir dibuka":"Belum ada aktivitas"}</small>
  </div>
  <button data-go="books" class="w-10 h-10 rounded-full bg-soft text-brand grid place-items-center shrink-0" aria-label="Buka Iqro">${ic("ar","w-5 h-5")}</button>
</section>
<div class="flex items-center justify-between mt-6 mb-3"><h2 class="font-black text-lg">Jelajahi</h2><button data-go="games" class="text-brand text-sm font-black">Lihat semua</button></div>
<section class="grid grid-cols-3 gap-3">${[0,1,3].map(i=>`<button data-go="game" data-gm="${i}" class="tile rounded-[24px] p-3 flex flex-col items-center text-center" style="--h:${MG[i][4]}"><span class="block w-full aspect-square">${fe(MG[i][3],"w-full h-full")}</span><b class="block text-xs font-black mt-1 leading-tight min-h-[2.25rem] flex items-center">${MG[i][1]}</b></button>`).join("")}</section>
<h2 class="font-black text-sm text-mute mt-5 mb-2">Lainnya</h2>
<section class="grid grid-cols-3 gap-2">
  <button data-go="daily" class="${card} !p-2.5 flex flex-col items-center"><span class="h-12 flex items-center justify-center">${fe("wrapped-gift","w-10 h-10")}</span><b class="text-xs font-black mt-1">Misi</b></button>
  <button data-go="shop" class="${card} !p-2.5 flex flex-col items-center"><span class="h-12 flex items-center justify-center">${mas("w-12 !h-auto","senang")}</span><b class="text-xs font-black mt-1">Toko</b></button>
  <button data-go="badges" class="${card} !p-2.5 flex flex-col items-center"><span class="h-12 flex items-center justify-center"><img src="src/assets/reaksi/pencapaian.webp" alt="" class="h-12 w-auto object-contain" draggable="false"></span><b class="text-xs font-black mt-1">Pencapaian</b></button>
</section>`};
