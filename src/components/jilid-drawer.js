/* Pemilih jilid = drawer turun dari atas (referensi "Pilih Jilid Iqro"), dibuka dari pil jilid di tab Iqro.
   Dirender oleh V.books saat iqPick = true. Pilih jilid = peta pindah ke jilid itu. */
let iqPick=false;
function jpickHTML(){return `<div class="jd-bg" data-act="jpick-x" aria-hidden="true"></div>
<section class="jd" role="dialog" aria-modal="true" aria-label="Pilih Jilid Iqro">
 <div class="jd-h"><span style="width:2.5rem"></span><h2 class="font-black text-lg">Pilih Jilid Iqro</h2><button data-act="jpick-x" class="ib" aria-label="Tutup">${ic("x")}</button></div>
 <button data-act="jpick-muq" class="jd-mq" aria-label="Buka Muqaddimah, pengenalan sebelum Iqro 1" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;border-radius:28px;padding:12px 14px;margin-bottom:14px;color:#fff;background:linear-gradient(135deg,#6BD36F,#2FA84A);box-shadow:0 4px 0 #23893a">
  <span style="flex:none;width:64px;height:64px;display:grid;place-items:center">${mas("w-16","senang")}</span>
  <span style="flex:1;min-width:0"><small style="display:block;font-weight:900;font-size:11px;letter-spacing:.08em;opacity:.9">MULAI DI SINI</small><b style="display:block;font-size:20px;font-weight:900;line-height:1.2">Muqaddimah</b><small style="display:block;font-size:12px;font-weight:700;opacity:.95">Kenali huruf dan bunyinya sebelum Iqro 1</small><span style="display:block;height:8px;border-radius:99px;background:rgba(255,255,255,.35);overflow:hidden;margin-top:8px"><i style="display:block;height:100%;width:${muqCount()/MQ_UNITS.length*100}%;background:#FFC933;border-radius:99px"></i></span></span>
  <span style="flex:none;width:40px;height:40px;border-radius:50%;background:#fff;color:#2FA84A;display:grid;place-items:center">${ic("play","w-5 h-5")}</span>
 </button>
 <div class="jd-g">${[1,2,3,4,5,6].map(j=>{const on=j===jl,ok=!!(JL[j]&&JL[j].ok);return `<button data-act="jpick-sel" data-w="${j}" ${ok&&jOpen(j)?"":"disabled"} class="jd-c ${on?"on":""}" style="background:${PMT[j].a};color:${j===3?"#fff":"#3A2A10"};${ok&&jOpen(j)?"":"opacity:.5"}"><img src="src/assets/iqro-badge/jilid-${j}.png" alt="" draggable="false"><b class="font-black">Iqro ${j}</b><small class="text-xs font-bold" style="opacity:.85">${JNAME[j]}</small><small class="text-xs font-black">${jOpen(j)?jp(j)+"%":"Terkunci"}</small></button>`}).join("")}</div>
</section>`}
