V.home=()=>{
  const n=streakN(),fl=aiPick(n,0).fl;
  const fire=fl?`<img src="src/assets/ikon/api-${fl}.webp" alt="" class="w-14 h-14 object-contain shrink-0" draggable="false">`:`<span class="w-14 h-14 rounded-2xl grid place-items-center bg-soft shrink-0" style="color:#FFB72B">${ic("flame","w-7 h-7")}</span>`;
  const pct=Math.round(pn/JL[jl].n*100);
  return `
<div class="flex justify-end mb-3"><button data-go="daily" class="px-3 py-1.5 rounded-full font-black text-sm flex items-center gap-1.5" style="background:#FFC933;color:#7A4500" aria-label="Misi dan koin">${coin("w-5 h-5")}${coins}</button></div>
<section class="hero rounded-[32px] p-5 pr-36">
  <p class="text-sm font-bold opacity-90">Assalamu’alaikum,</p>
  <h1 class="text-3xl font-black leading-tight">Ahlan, ${esc(U.name)}!</h1>
  <p class="inline-flex items-center gap-1.5 text-sm font-bold mt-3 px-3 py-1.5 rounded-full bg-white/20">${ic("book","w-4 h-4")}Iqro ${jl} · Halaman ${pn}</p>
  <div class="h-2 w-full bg-white/25 rounded-full overflow-hidden mt-2" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span class="block h-full bg-white rounded-full" style="width:${pct}%"></span></div>
  <button data-act="wzcont" class="btn btn-w mt-4 !py-2.5">Lanjut belajar ${ic("ar","w-4 h-4")}</button>
  <div class="absolute right-2 bottom-1">${mas("w-32",shopMascot())}</div>
</section>
<section class="grid grid-cols-2 gap-3 mt-4">
  <div class="${card} !p-3 flex flex-col justify-between">
    <div class="flex items-center gap-1.5 text-brand">${ic("target","w-4 h-4")}<b class="text-sm">Target hari ini</b></div>
    <p class="font-black text-xl mt-1">${todayMin()} <small class="text-mute text-xs">/ ${goal} menit</small></p>
    <div class="mt-2">${pb(goalPct())}</div>
  </div>
  <div class="${card} !p-3 flex items-center gap-3">
    ${fire}
    <div class="min-w-0">
      <b class="block text-xl font-black leading-tight">${n} hari <small class="text-mute text-xs font-bold">Streak</small></b>
      <small class="block text-xs font-bold ${n>0?"text-brand":"text-mute"} leading-snug">${n>0?esc(streakTxt(n)):"Mulai belajar hari ini"}</small>
      ${fzOwned()?`<span class="inline-flex items-center gap-0.5 mt-1 text-[10px] font-black" style="color:#3AA8E8">${ic("snow","w-3 h-3")}Pembeku <span>${fzOwned()}</span></span>`:""}
    </div>
  </div>
</section>
${absen()}
<h2 class="font-bold text-lg mt-5 mb-3">Jelajahi</h2>
<section class="grid grid-cols-4 gap-2">
  <button data-go="materi" class="${card} !p-2.5 text-center"><span class="w-12 h-12 mx-auto rounded-2xl grid place-items-center bg-soft text-brand"><span class="ar text-[30px] leading-none pt-1">ق</span></span><b class="block text-xs mt-2">Materi</b></button>
  <button data-go="daily" class="${card} !p-2.5 text-center"><span class="block w-12 mx-auto">${fe("wrapped-gift","w-12 h-12")}</span><b class="block text-xs mt-1">Misi</b>${claimed?"":`<small class="text-brand text-[10px] font-black">+5 koin</small>`}</button>
  <button data-go="badges" class="${card} !p-2.5 text-center"><img src="src/assets/reaksi/pencapaian.webp" alt="" class="w-12 h-12 mx-auto object-contain" draggable="false"><b class="block text-xs mt-1">Pencapaian</b></button>
  <button data-go="shop" class="${card} !p-2.5 text-center"><img src="src/assets/mascot/senang.webp" alt="" class="w-12 h-12 mx-auto object-contain" draggable="false"><b class="block text-xs mt-1">Toko</b></button>
</section>
${gamesHome()}`};
