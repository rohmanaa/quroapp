/* Beranda: tata letak mengikuti referensi (hero, target + streak, semangat, absen, aktivitas terakhir, Jelajahi). Header (logo, koin, lonceng) ada di shell index.html. */
V.home=()=>{
  const n=streakN(),fl=aiPick(n,0).fl;
  const pj=jp(jl),dn=Array.from({length:JL[jl].n},(_,i)=>qOk("p"+jl+"-"+(i+1))).filter(Boolean).length,last=Math.max(1,maxOpen(jl)),mn=todayMin(),sisa=Math.max(0,goal-mn);
  const ts=+localStorage.getItem("iqro_lastts")||0,mnt=ts?Math.max(0,Math.floor((Date.now()-ts)/60000)):-1;
  const ago=mnt<0?"":mnt<1?"baru saja":mnt<60?mnt+" menit yang lalu":mnt<1440?Math.floor(mnt/60)+" jam yang lalu":Math.floor(mnt/1440)+" hari yang lalu";
  const actTxt=maxOpen(jl)>0?(ago?"Selesai "+ago:"Terakhir dibuka"):"Belum ada aktivitas";
  const fire=`<img src="src/assets/api-flame/flame-${fl}.png" alt="" class="hm-fl" draggable="false">`;
  const HUE=[132,205,34];
  return `
<section class="hero hm-hero">
  <div class="hm-bush" aria-hidden="true"><img class="b1" src="src/assets/img/ui/semak-besar.webp" alt="" draggable="false"><img class="b2" src="src/assets/img/ui/semak-kecil.webp" alt="" draggable="false"><img class="b3" src="src/assets/img/ui/semak-bunga.webp" alt="" draggable="false"></div>
  <div class="hm-hl">
    <p class="hm-hi">Assalamu’alaikum,</p>
    <h1 class="hm-nm">Ahlan, ${esc(U.name)}!</h1>
    <button data-act="hmgo" class="hm-prog hm-lj" aria-label="Lanjut belajar Iqro ${jl}, ${dn} dari ${JL[jl].n} level">
      <span class="hm-pt"><small>Lanjut Belajar</small><b>Iqro ${jl}</b><small>Dunia ${JNAME[jl]}</small><span class="hm-bar"><i style="width:${pj}%"></i></span><small class="hm-lv">${dn} / ${JL[jl].n} Level</small></span>
      <span class="hm-play">${ic("play","w-7 h-7")}</span>
    </button>
  </div>
  <div class="hm-mas">${rxImg("berhasil","w-full")}</div>
</section>
<button data-act="vsgo" class="vs-card" aria-label="Duel lawan Quro Bot"><span class="vs-ic">${ic("zap","w-6 h-6")}</span><span class="flex-1 text-left"><b>Duel lawan Quro Bot</b><small>5 soal cepat, kumpulkan poin dan koin</small></span><span class="vs-go">${ic("play","w-4 h-4")}</span></button>
${gsvOn(n)?`<section class="gsv" role="region" aria-label="Simpan progres"><span class="gsv-i">${ic("star","w-6 h-6")}</span><div class="gsv-t"><b>Streak ${n} hari! Simpan progresmu</b><p>Buat akun gratis supaya tidak hilang saat ganti HP.</p></div><button data-go="reg" class="gsv-b">Simpan</button><button data-act="gsvx" class="gsv-x" aria-label="Tutup pengingat">${ic("x","w-4 h-4")}</button></section>`:""}
${U.guest&&cloudOn()?`<button data-go="reg" class="${card} !p-3 mt-3 w-full flex items-center gap-3 text-left"><span class="text-brand">${ic("user","w-6 h-6")}</span><span class="flex-1"><b class="block text-sm">Simpan progresmu</b><small class="block text-mute text-xs font-bold">Buat akun gratis</small></span>${ic("cr","w-5 h-5")}</button>`:""}
<div class="hm-duo">
  <button data-go="target" class="${card} hm-tg">
    <span class="hm-tgh">${ic("target","w-4 h-4 shrink-0")}Target hari ini</span>
    <span class="hm-tgm"><span class="hm-tgn">${mn} <small>/ ${goal} menit</small></span>${hmGift("hm-tgg")}</span>
    <small class="hm-tgs">${ic(sisa?"clock":"check","w-3.5 h-3.5 shrink-0")}${sisa?`Sisa ${sisa} menit`:"Tercapai!"}</small>
  </button>
  <button data-go="progress" class="${card} hm-sk">
    ${fire}
    <span class="min-w-0"><b class="hm-skn">${n} hari</b><small class="hm-skl">Streak</small>
    ${fzOwned()?`<span class="hm-fz">${ic("snow","w-3 h-3")}Pembeku <span>${fzOwned()}</span></span>`:""}</span>
  </button>
</div>
<section class="hm-cheer">
  <div class="hm-cm">${rxImg("sukses","w-full")}</div>
  <p>${n>0?esc(streakTxt(n)):"Yuk, mulai belajar hari ini!"}</p>
  <img class="hm-leaf" src="src/assets/img/ui/semak-bunga.webp" alt="" draggable="false">
</section>
${absen()}
<h2 class="hm-h mt-6 mb-3">Aktivitas terakhir</h2>
<button data-go="books" class="${card} hm-act" aria-label="Buka Iqro">
  <span class="hm-actic">${ic("book","w-6 h-6")}</span>
  <span class="flex-1 min-w-0"><b class="block text-sm truncate">Iqro ${jl} – Halaman ${last}</b><small class="block text-mute text-xs font-bold">${actTxt}</small></span>
  <span class="hm-actg">${ic("cr","w-5 h-5")}</span>
</button>
${HIJ_NAV?`<div class="flex items-center justify-between mt-6 mb-3"><h2 class="hm-h">Jelajahi</h2><button data-go="games" class="text-brand text-sm font-black">Lihat semua</button></div>
<section class="hm-tiles">${[0,1,3].map((i,k)=>`<button data-go="game" data-gm="${i}" class="hm-tile" style="--h:${HUE[k]}" aria-label="${MG[i][1]}">${fe(MG[i][3],"")}</button>`).join("")}</section>`:""}
<h2 class="font-black text-sm text-mute mt-5 mb-2">Lainnya</h2>
<section class="grid grid-cols-3 gap-2">
  ${HIJ_NAV?`  <button data-go="materi" class="${card} !p-2.5 flex flex-col items-center"><span class="h-12 flex items-center justify-center text-brand">${ic("book","w-8 h-8")}</span><b class="text-xs font-black mt-1">Materi</b></button>`:""}
  <button data-go="daily" class="${card} !p-2.5 flex flex-col items-center"><span class="h-12 flex items-center justify-center">${hmGift("w-10 h-10")}</span><b class="text-xs font-black mt-1">Misi</b></button>
</section>`};
