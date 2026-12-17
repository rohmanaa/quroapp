/* Layar selesai jilid (referensi "Jilid 4 Selesai!"): dibuka saat Kuis Jilid lulus. Hadiah koin + lencana baru, lalu jilid berikutnya terbuka. */
V.jdone=()=>{const j=QZ&&QZ.jl||jl,o=JL[j],nx=JL[j+1]&&JL[j+1].ok?j+1:0,t=PMT[j]||PMT[1],tn=nx?PMT[nx]:null,bonus=QZ&&QZ.bonus||0,gain=(QZ&&QZ.gain||0)*2,fresh=QZ&&QZ.fresh||[];
 const dk=nx===3?"#fff":"#3A2A10";
 return `<div class="lc-hero" style="background:linear-gradient(180deg,#FFF6D6,${t.a})">${fxConf()}<img src="src/assets/iqro-badge/jilid-${j}.png" alt="" class="w-36 h-36 mx-auto object-contain fx-bump" draggable="false"><h1 class="text-2xl font-black mt-2">Jilid ${j} Selesai!</h1><p class="text-sm font-bold mt-1" style="color:#5B4A2A">Kamu telah menyelesaikan ${o.n} level di Dunia ${JNAME[j]}.</p>
<div class="lc-r">${bonus+gain?`<span>${coin("w-5 h-5")}+${bonus+gain}</span>`:""}<span style="color:#E8590C">${ic("flame","w-5 h-5")}${streakN()} hari</span></div>
${fresh.length?`<div class="jx-bd">${ic("trophy","w-5 h-5")}Lencana baru: ${fresh.join(", ")}</div>`:""}</div>
${nx?`<section class="jx-un" style="background:${tn.a};color:${dk}"><img src="src/assets/iqro-badge/jilid-${nx}.png" alt="" draggable="false"><div><small>JILID BARU TERBUKA</small><b>Iqro ${nx} · Dunia ${JNAME[nx]}</b></div></section>`:`<section class="jx-un" style="background:#FFF1CC"><div><small>ALHAMDULILLAH</small><b>Semua jilid Iqro sudah kamu selesaikan!</b></div></section>`}
<button data-act="jdone" data-next="${nx}" class="btn w-full mt-5 inline-flex items-center justify-center gap-2">${nx?"Lanjut ke Iqro "+nx:"Kembali ke peta"} ${nx?ic("cr","w-5 h-5"):""}</button>
${nx?`<button data-act="jdone" data-next="0" class="w-full mt-2 py-3 font-black text-brand">Kembali ke Peta</button>`:""}`};
