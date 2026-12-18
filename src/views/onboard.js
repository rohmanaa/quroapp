/* Alur pertanyaan sebelum pelajaran pertama (logika di stores/onboard.js) */
V.onboard=()=>{const s=obStep(),T=OB.test;
  const back=`<button data-act="obback" class="ob-back" aria-label="Kembali">${ic("al","w-7 h-7")}</button>`;
  const bar=p=>{const f=OBP;OBP=p;return `<div class="ob-top">${back}<div class="ob-bar"><i style="width:${p}%;--from:${f}%"></i></div></div>`};
  const btn=(t="Lanjutkan",on=true,act="obnext",extra="")=>`<div class="ob-foot"><button data-act="${act}" class="ob-btn" ${on?"":"disabled"}>${t}</button>${extra}</div>`;
  const hello=(t,m)=>`<div class="ob"><div class="ob-top">${back}</div><div class="ob-mid"><div class="ob-bub down">${t}</div>${mas("w-36",m)}</div>${btn()}</div>`;
  const ask=(text,body,foot,p)=>`<div class="ob">${bar(p)}<div class="ob-q">${mas("w-24","semangat")}<div class="ob-bub left">${text}</div></div><div class="ob-body">${body}</div>${foot}</div>`;
  const opt=(k,v,on,html)=>`<button data-act="obpick" data-k="${k}" data-v="${v}" aria-pressed="${on}" class="ob-opt ${on?"on":""}">${html}</button>`;
  const prog=OB.i/(OB_STEPS.length-1)*100;
  if(T){const q=T.qs[T.i];return ask("Bacaan ini dibaca…",`<div class="ob-ar">${wzAr(q.ar,"text-[56px]")}</div>${q.opts.map((o,i)=>`<button data-act="obans" data-i="${i}" class="ob-opt center" dir="ltr">${o}</button>`).join("")}`,`<div class="ob-foot"><button data-act="obans" data-i="-1" class="ob-link">Aku belum tahu</button></div>`,prog)}
  if(s==="hi")return hello("Assalamu’alaikum! Aku Quro!","melambai");
  if(s==="count")return hello("Cuma <b>4 pertanyaan singkat</b> sebelum pelajaran pertamamu!","senang");
  if(s==="src")return ask("Dari mana kamu tahu tentang QURO?",OB_SRC.map(v=>opt("src",v,OB.src===v,v)).join(""),btn("Lanjutkan",!!OB.src),prog);
  if(s==="level")return ask("Seberapa bisa kamu membaca huruf Arab?",OB_LEVEL.map((l,i)=>opt("level",i,OB.level===i,`<span class="ob-sig">${[1,2,3,4].map(n=>`<i style="height:${n*25}%" class="${n<=i?"f":""}"></i>`).join("")}</span><span>${l}</span>`)).join(""),btn("Lanjutkan",OB.level>=0),prog);
  if(s==="why")return ask("Kenapa kamu ingin belajar?",OB_WHY.map(([k,i,l])=>{const on=OB.why.includes(k);return opt("why",k,on,`<span class="ob-ic">${ic(i,"w-6 h-6")}</span><span class="flex-1">${l}</span><span class="ob-ck">${on?ic("check","w-4 h-4"):""}</span>`)}).join(""),btn("Lanjutkan",OB.why.length>0),prog);
  if(s==="why2")return ask("MasyaAllah, niat yang bagus untuk belajar!","",btn(),prog);
  if(s==="goal")return ask("Apa target belajar harianmu?",OB_GOAL.map(([v,l])=>opt("goal",v,OB.goal===v,`<b class="flex-1">${v} mnt / hari</b><span class="ob-sub">${l}</span>`)).join(""),btn("Aku berkomitmen",OB.goal>0),prog);
  /* perkiraan jujur: satu halaman ± 3 menit */
  if(s==="week")return ask(`Itu artinya sekitar <b class="text-brand">${Math.round(OB.goal*7/3)} halaman Iqro</b> di minggu pertamamu!`,"",btn(),prog);
  if(s==="install")return ask("Pasang QURO di layar utama supaya gampang dibuka setiap hari.",`<div class="ob-phone">${Array.from({length:6},(_,i)=>i?"<i></i>":'<img src="icons/icon-192.png" alt="">').join("")}</div>${OBI?"":`<p class="ob-note">Android: menu ⋮ lalu “Instal aplikasi”. iPhone: tombol Bagikan lalu “Tambah ke Layar Utama”.</p>`}`,btn(OBI?"Pasang":"Lanjutkan",true,"obinstall",`<button data-act="obnext" class="ob-link">Mungkin nanti</button>`),prog);
  if(s==="achieve")return ask("Ini yang akan kamu latih bersamaku!",[["book","Mengenal dan membaca huruf","Dari fathah sampai tasydid, mengikuti Iqro jilid 1–6"],["vol","Mendengar lalu menirukan","Setiap bacaan bisa diputar suaranya"],["flame","Kebiasaan belajar","Target harian, streak, dan hadiah"]].map(([i,t,d])=>`<div class="ob-row"><span class="ob-ic">${ic(i,"w-7 h-7")}</span><div><b>${t}</b><p>${d}</p></div></div>`).join(""),btn(),prog);
  if(s==="start"){const card=(v,i,t,d,tag)=>opt("start",v,OB.start===v,`${tag?'<em class="ob-tag2">Rekomendasi</em>':""}<span class="ob-ic big">${ic(i,"w-10 h-10")}</span><span><b class="block">${t}</b><span class="ob-sub">${d}</span></span>`);
    return ask("Sekarang, ayo temukan titik mulaimu!",card("new","book","Baru pertama kali belajar?","Mulai dari awal!",OB.level<3)+card("test","target","Sudah bisa membaca sedikit?","Jawab beberapa soal untuk mencari titik mulaimu.",OB.level>=3),`<div class="ob-foot"><button data-act="obbegin" class="ob-btn" ${OB.start?"":"disabled"}>Lanjutkan</button></div>`,prog)}
  return `<div class="ob"><div class="ob-mid"><img src="src/assets/img/ui/mascot-baca.webp" alt="" class="w-44" draggable="false"><p class="ob-load">Memuat…</p><p class="ob-tag">${OB.jilid>1?`Kamu mulai dari Iqro ${OB.jilid}. Semangat!`:"Sedikit demi sedikit, setiap hari, lama-lama lancar."}</p></div></div>`};
