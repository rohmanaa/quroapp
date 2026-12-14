V.shop=()=>`<h1 class="text-3xl font-black">Toko Reaksi</h1>
<p class="text-mute text-sm mb-3">Beli reaksi dengan koin. Reaksi yang sudah dimiliki bisa dipakai di Komunitas dan Leaderboard.</p>
<div class="flex justify-end mb-3"><span class="px-3 py-1.5 rounded-full font-black text-sm flex items-center gap-1.5" style="background:#FFC933;color:#7A4500">${coin()}${coins}</span></div>
<div class="grid grid-cols-2 gap-3">${SHOP.map(it=>{const h=shopHas(it.id);return `<div class="${card} !p-3 text-center flex flex-col items-center">
<img src="src/assets/reaksi/${it.id}.webp" alt="" class="w-24 h-24" draggable="false" style="height:6rem;object-fit:contain">
<b class="block text-sm mt-2">${it.n}</b>
${h?`<small class="text-brand text-[11px] font-black mt-2">Sudah dimiliki</small>`:`<button data-act="shopbuy" data-id="${it.id}" class="btn w-full mt-2 !py-2 text-sm inline-flex items-center justify-center gap-1.5">${coin("w-4 h-4")}${it.p}</button>`}
</div>`}).join("")}</div>`;
