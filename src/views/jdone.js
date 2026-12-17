/* Layar selesai jilid (referensi "Jilid 4 Selesai!"): dibuka saat Kuis Jilid lulus */
V.jdone=()=>{const j=QZ&&QZ.jl||jl,o=JL[j],nx=JL[j+1]&&JL[j+1].ok?j+1:0;
 return `<div class="rounded-[32px] p-6 text-center" style="background:linear-gradient(180deg,#FFF6D6,#FFE7A8)"><img src="src/assets/iqro-badge/jilid-${j}.png" alt="" class="w-36 h-36 mx-auto object-contain" draggable="false"><h1 class="text-2xl font-black mt-2">Jilid ${j} Selesai!</h1><p class="text-sm font-bold text-mute mt-2">Kamu telah menyelesaikan ${o.n} level di Dunia ${JNAME[j]}.</p></div>
<button data-act="jdone" data-next="${nx}" class="btn w-full mt-5">${nx?"Lanjut ke Iqro "+nx:"Kembali ke peta"} ${nx?ic("cr","w-5 h-5"):""}</button>`};
