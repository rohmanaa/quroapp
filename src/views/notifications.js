/* Kabar dari keadaan pemain sekarang (bukan data contoh) */
V.notifications=()=>{const n=streakN(),sisa=Math.max(0,goal-todayMin()),due=msDue().length;
  const L_=[!claimed&&["daily","star","Hadiah harian tersedia","Ambil hadiah +5 koin hari ini."],
    n>0&&["progress","flame","Streak "+n+" hari",secOf()>=60?"Hari ini sudah aman.":"Belajar hari ini supaya tidak putus."],
    sisa>0&&["books","bulb","Target hari ini","Tinggal "+sisa+" menit lagi."],
    due>0&&["review","target","Bacaan perlu diulang",due+" bacaan menunggu di menu Ulangi."]].filter(Boolean);
  return `<div class="mb-4"><h1 class="text-3xl font-black">Notifikasi</h1><p class="text-mute text-xs font-bold">Yang bisa kamu lakukan sekarang.</p></div>
<div class="flex flex-col gap-3">${L_.length?L_.map(([g,i,t,d])=>`<button data-go="${g}" class="${card} !p-4 flex items-start gap-3 text-left w-full"><span class="w-11 h-11 rounded-2xl bg-soft text-brand grid place-items-center shrink-0">${ic(i)}</span><span class="flex-1"><b class="block">${t}</b><span class="block text-mute text-xs font-semibold mt-1">${d}</span></span></button>`).join(""):`<section class="${card} text-center">${rk("notif","w-28 mx-auto")}<p class="font-black mt-2">Semua sudah beres hari ini.</p></section>`}</div>`};
