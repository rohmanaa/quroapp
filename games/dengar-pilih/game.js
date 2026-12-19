/* Dengar & Pilih: dengarkan bunyinya, lalu pilih hurufnya. */
GK.run({
 slug:"dengar-pilih",title:"Dengar & Pilih",hint:"Ketuk speaker, dengarkan, lalu pilih hurufnya.",
 init:()=>{const L=GK.lessonCells&&GK.lessonCells();
  /* Bacaan dari halaman pelajaran (bila dikirim induk): satu bacaan benar + dua pengecoh dari halaman yang sama */
  if(L){const u=[...new Map(L.filter(c=>c&&c.ar).map(c=>[c.ar,c.ar])).values()];
   if(u.length>=3){const t=u[Math.floor(Math.random()*u.length)];const d=GK.shf(u.filter(x=>x!==t)).slice(0,2);return{ok:0,bad:{},t,o:GK.shf([t,...d])}}}
  return{ok:0,bad:{},o:GK.shf(["ا","ث","ن"])}},
 view:s=>`<div class="text-center mb-4"><button data-act="g_say" class="w-28 h-28 rounded-full bg-brand text-on grid place-items-center mx-auto shadow-[0_6px_0_var(--bd)] mas" aria-label="Dengar">${ic("vol","w-14 h-14")}</button><p class="text-mute font-bold text-sm mt-3">Ketuk untuk mendengar</p></div><div class="grid grid-cols-3 gap-3">${s.o.map((c,i)=>GK.arb(c,i,"g_ln",s.bad[c]?"opacity-40":"")).join("")}</div>`,
 act(a,i,s,c){
  if(a==="g_say"){c.say(s.t||"ألف");return false}
  if(a==="g_ln"){const h=s.o[i];if(s.t?h===s.t:h==="ا")c.win();else{s.bad[h]=1;c.toast("Belum tepat, coba lagi ya")}}}
});
