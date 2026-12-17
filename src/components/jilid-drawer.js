/* Pemilih jilid = drawer turun dari atas (referensi "Pilih Jilid Iqro"), dibuka dari pil jilid di tab Iqro.
   Dirender oleh V.books saat iqPick = true. Pilih jilid = peta pindah ke jilid itu. */
let iqPick=false;
function jpickHTML(){return `<div class="jd-bg" data-act="jpick-x" aria-hidden="true"></div>
<section class="jd" role="dialog" aria-modal="true" aria-label="Pilih Jilid Iqro">
 <div class="jd-h"><span style="width:2.5rem"></span><h2 class="font-black text-lg">Pilih Jilid Iqro</h2><button data-act="jpick-x" class="ib" aria-label="Tutup">${ic("x")}</button></div>
 <div class="jd-g">${[1,2,3,4,5,6].map(j=>{const on=j===jl,ok=!!(JL[j]&&JL[j].ok);return `<button data-act="jpick-sel" data-w="${j}" ${ok?"":"disabled"} class="jd-c ${on?"on":""}" style="background:${PMT[j].a};color:${j===3?"#fff":"#3A2A10"};${ok?"":"opacity:.5"}"><img src="src/assets/iqro-badge/jilid-${j}.png" alt="" draggable="false"><b class="font-black">Iqro ${j}</b><small class="text-xs font-bold" style="opacity:.85">${JNAME[j]}</small><small class="text-xs font-black">${jp(j)}%</small></button>`}).join("")}</div>
</section>`}
