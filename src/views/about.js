V.about=()=>{const lk=(u,t)=>`<a href="${u}" target="_blank" rel="noopener noreferrer" class="text-brand font-black underline">${t}</a>`,
sec=(h,b)=>`<section class="${card} mt-3"><h2 class="font-black text-sm mb-1">${h}</h2><div class="text-sm text-mute font-semibold leading-relaxed">${b}</div></section>`;
return `<div class="flex items-center gap-3 mb-4"><div><h1 class="text-3xl font-black">Tentang QURO</h1><p class="text-mute text-xs font-bold">Sumber materi dan kredit.</p></div></div>
<section class="hero rounded-[28px] p-5 text-center"><b class="text-3xl font-black block">QURO</b><p class="text-sm font-bold opacity-90 mt-1">Belajar membaca Al-Qur’an dengan metode Iqro. Materi Iqro di QURO bebas biaya.</p></section>
${sec("Metode Iqro","Metode Iqro’ adalah karya KH. As’ad Humam. QURO adalah alat bantu belajar dan tidak menggantikan bimbingan guru ngaji.")}
${sec("Materi latihan","Iqro Jilid 1–6 di QURO bersumber dari transkripsi buku Iqro karya KH. As’ad Humam oleh proyek ${lk(\"https://github.com/dyazincahya/iqro-json\",\"iqro-json\")} (hasil OCR, sebagian mungkin belum 100% sama dengan buku asli). Tetap belajar dari buku Iqro bersama guru ngajimu.")}
${sec("Pustaka dan font","Font Amiri dan Nunito (SIL Open Font License), Tailwind CSS (MIT), dan qrcodejs (MIT).")}`};
