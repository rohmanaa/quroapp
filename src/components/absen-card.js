/* Layar belajar: home, books, huruf, harakat, bookdetail, reader */
const hmGift=(c="w-6 h-6")=>`<svg class="${c}" viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="14" width="22" height="14" rx="2.5" fill="#F2503F"/><rect x="3" y="10" width="26" height="6" rx="2.5" fill="#FF6A55"/><rect x="14" y="10" width="4" height="18" fill="#FFC933"/><path d="M16 10C12 10 9 8.5 9 6.5S12 4 14 6zM16 10c4 0 7-1.5 7-3.5S20 4 18 6z" fill="#FFC933"/></svg>`;

const absen=()=>`<section class="${card} hm-ab mt-4"><div class="hm-abh"><h3 class="font-black text-lg">Absen 7 hari</h3><span class="hm-bonus">${hmGift("w-5 h-5")}Bonus 7 hari</span></div>
<div class="hm-days">${[1,2,3,4,5,6,7].map(n=>{const dn=n<=ci,nx=n===ci+1&&!claimed;return `<div class="hm-d ${dn?"dn":n===7?"bn":""} ${nx?"nx":""}" title="${n===7?"Bonus hari ke-7":"Hari ke-"+n}"><i>${dn?ic("check","w-4 h-4"):n===7?hmGift(""):`<span class="rg"></span>`}</i><span>H${n}</span></div>`}).join("")}</div></section>`;
