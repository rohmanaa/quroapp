/* Layar belajar: home, books, huruf, harakat, bookdetail, reader */
const hmGift=(c="w-6 h-6")=>`<img src="src/assets/img/ui/gift.webp" class="${c} object-contain" alt="" draggable="false">`;

const absen=()=>`<section class="${card} hm-ab mt-4"><div class="hm-abh"><h3 class="font-black text-lg">Absen 7 hari</h3><span class="hm-bonus">${hmGift("w-5 h-5")}Bonus 7 hari</span></div>
<div class="hm-days">${[1,2,3,4,5,6,7].map(n=>{const dn=n<=ci,nx=n===ci+1&&!claimed;const t=nx?"button":"div";return `<${t} ${nx?'data-act="claim" aria-label="Ambil hadiah hari ini"':""} class="hm-d ${dn?"dn":n===7?"bn":""} ${nx?"nx":""}" title="${n===7?"Bonus hari ke-7":"Hari ke-"+n}"><i>${dn?ic("check","w-4 h-4"):n===7?hmGift(""):`<span class="rg"></span>`}</i><span>H${n}</span></${t}>`}).join("")}</div>${claimed?"":`<p class="hm-abt">Ketuk H${ci+1} untuk ambil +5 koin</p>`}</section>`;
