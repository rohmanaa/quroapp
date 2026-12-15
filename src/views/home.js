/* Beranda: tata letak mengikuti referensi (hero, target, streak, absen, aktivitas terakhir, Jelajahi). Header (logo, koin, lonceng) ada di shell index.html. */
V.home=()=>{
  const n=streakN(),fl=aiPick(n,0).fl;
  const pj=jp(jl),last=Math.max(1,maxOpen(jl)),sisa=Math.max(0,goal-todayMin());
  const ts=+localStorage.getItem("iqro_lastts")||0,mnt=ts?Math.max(0,Math.floor((Date.now()-ts)/60000)):-1;
  const ago=mnt<0?"":mnt<1?"baru saja":mnt<60?mnt+" menit yang lalu":mnt<1440?Math.floor(mnt/60)+" jam yang lalu":Math.floor(mnt/1440)+" hari yang lalu";
  const actTxt=maxOpen(jl)>0?(ago?"Selesai "+ago:"Terakhir dibuka"):"Belum ada aktivitas";
  const fire=`<img src="src/assets/api-flame/flame-${fl}.png" alt="" class="hm-fl" draggable="false">`;
  const HUE=[132,205,34];
  return `
<section class="hero hm-hero">
  <div class="hm-hl">
    <p class="hm-hi">Assalamu’alaikum,</p>
    <h1 class="hm-nm">Ahlan, ${esc(U.name)}!</h1>
    <div class="hm-prog">
      <span class="hm-bk">${ic("book","w-7 h-7")}</span>
      <div class="hm-pt"><b>Iqro ${jl}</b><small>Halaman ${pn}</small></div>
      <i class="hm-dv"></i>
      <b class="hm-pc">${pj}%</b>
      <div class="hm-bar" role="progressbar" aria-valuenow="${pj}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pj}%"></span></div>
    </div>
    <button data-act="wzcont" class="btn btn-w hm-cta">Lanjut belajar ${ic("ar","w-4 h-4")}</button>
  </div>
  <div class="hm-mas">${mas("w-full","senang")}</div>
</section>
<section class="grid grid-cols-2 gap-3 mt-4">
  <div class="${card} hm-tg">
    <div class="hm-tgh">${ic("target","w-4 h-4 shrink-0")}<span>Target hari ini</span></div>
    <p class="hm-tgn">${todayMin()} <small>/ ${goal} menit</small></p>
    <small class="hm-tgs">${ic("clock","w-3.5 h-3.5")}Sisa ${sisa} menit</small>
    ${hmGift("hm-tgg")}
    <div class="hm-gb"><i role="progressbar" aria-valuenow="${goalPct()}" aria-valuemin="0" aria-valuemax="100"><span style="width:${goalPct()}%"></span></i></div>
  </div>
  <div class="${card} hm-sk">
    ${fire}
    <div class="min-w-0">
      <b class="hm-skn">${n} hari</b>
      <small class="block text-xs font-bold text-mute">Streak</small>
      <small class="block text-xs font-bold ${n>0?"text-brand":"text-mute"} leading-snug mt-0.5">${n>0?esc(streakTxt(n)):"Mulai belajar hari ini"}</small>
      ${fzOwned()?`<span class="inline-flex items-center gap-0.5 mt-1 text-[10px] font-black" style="color:#3AA8E8">${ic("snow","w-3 h-3")}Pembeku <span>${fzOwned()}</span></span>`:""}
    </div>
  </div>
</section>
${absen()}
<h2 class="hm-h mt-6 mb-3">Aktivitas terakhir</h2>
<button data-go="books" class="${card} hm-act" aria-label="Buka Iqro">
  <span class="hm-actic">${ic("book","w-6 h-6")}</span>
  <span class="flex-1 min-w-0"><b class="block text-sm truncate">Iqro ${jl} – Halaman ${last}</b><small class="block text-mute text-xs font-bold">${actTxt}</small></span>
  <span class="hm-actg">${ic("cr","w-5 h-5")}</span>
</button>
<div class="flex items-center justify-between mt-6 mb-3"><h2 class="hm-h">Jelajahi</h2><button data-go="games" class="text-brand text-sm font-black">Lihat semua</button></div>
<section class="hm-tiles">${[0,1,3].map((i,k)=>`<button data-go="game" data-gm="${i}" class="hm-tile" style="--h:${HUE[k]}" aria-label="${MG[i][1]}">${fe(MG[i][3],"")}</button>`).join("")}</section>
<h2 class="font-black text-sm text-mute mt-5 mb-2">Lainnya</h2>
<section class="grid grid-cols-3 gap-2">
  <button data-go="daily" class="${card} !p-2.5 flex flex-col items-center"><span class="h-12 flex items-center justify-center">${fe("wrapped-gift","w-10 h-10")}</span><b class="text-xs font-black mt-1">Misi</b></button>
  <button data-go="shop" class="${card} !p-2.5 flex flex-col items-center"><span class="h-12 flex items-center justify-center">${mas("w-12 !h-auto","senang")}</span><b class="text-xs font-black mt-1">Toko</b></button>
  <button data-go="badges" class="${card} !p-2.5 flex flex-col items-center"><span class="h-12 flex items-center justify-center"><img src="src/assets/reaksi/pencapaian.webp" alt="" class="h-12 w-auto object-contain" draggable="false"></span><b class="text-xs font-black mt-1">Pencapaian</b></button>
</section>`};
