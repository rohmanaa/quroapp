/* Ikon aplikasi berubah sesuai keadaan pemain (11 gambar di src/assets/ikon/status-*.webp; sumber 1254 px di tools/ikon-sumber/status/).
   iksPilih(s) murni (bisa diuji): s = {first, hour, absen, back, rank}. Urutan prioritas (atas menang):
     kembali    main lagi setelah >= 2 hari tidak main (berlaku hari itu)
     absen5     >= 5 hari tidak main   | absen4 4 hari | absen3 3 hari | absen2 2 hari | absen1 1 hari
     pertama    hari pertama memakai aplikasi
     tidur      jam 21.00 sampai 03.59
     peringkat3 peringkat1 peringkat 1 | peringkat3 peringkat 2-3 | peringkat10 peringkat 4-10
     logo       biasa (ditambah lencana api bila ada streak, lihat app-icon.js)
   Ikon di layar HP TIDAK bisa diganti oleh PWA; hanya aplikasi native (Android/iOS) yang bisa. Di sini disiapkan:
     iksNow()    nama ikon sekarang           iksJadwal() daftar pergantian 7 hari ke depan [{at, name}] untuk dijadwalkan native
   Pengait native (opsional): window.Capacitor.Plugins.QuroIcon.set({name}) dipanggil bila ada.
   Peringkat diisi dari server lewat iksSetRank(n); data leaderboard di aplikasi saat ini masih contoh. */
const IKS_NAMA=["pertama","tidur","absen1","absen2","absen3","absen4","absen5","peringkat10","peringkat3","peringkat1","kembali"];
function iksPilih(s){
  if(s.back)return"kembali";
  const a=s.absen|0;if(a>=1)return"absen"+Math.min(a,5);
  if(s.first)return"pertama";
  if(s.hour>=21||s.hour<4)return"tidur";
  if(s.rank===1)return"peringkat1";
  if(s.rank>=2&&s.rank<=3)return"peringkat3";
  if(s.rank>=1&&s.rank<=10)return"peringkat10";
  return"logo"}
const iksDK=t=>{const d=new Date(t);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const iksGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const iksSet=(k,v)=>{try{localStorage.setItem(k,String(v))}catch(e){}};
/* panggil tiap aplikasi dibuka */
function iksOpen(now=Date.now()){
  const seen=+iksGet("iqro_seen")||0,gap=seen?Math.floor((now-seen)/864e5):0;
  if(!iksGet("iqro_first"))iksSet("iqro_first",iksDK(now));
  if(gap>=2)iksSet("iqro_back",iksDK(now));
  iksSet("iqro_seen",now)}
function iksSetRank(n){iksSet("iqro_rank",n>0?n:"")}
function iksState(at,now=Date.now()){
  const seen=+iksGet("iqro_seen")||now;
  return{first:iksDK(at)===iksGet("iqro_first"),back:iksDK(at)===iksGet("iqro_back"),hour:new Date(at).getHours(),
    absen:Math.max(0,Math.floor((at-seen)/864e5)),rank:+iksGet("iqro_rank")||0}}
const iksNow=(now=Date.now())=>iksPilih(iksState(now,now));
function iksJadwal(now=Date.now(),hari=7){
  const seen=+iksGet("iqro_seen")||now,t=[now];
  for(let k=1;k<=hari;k++)t.push(seen+k*864e5);
  for(let k=0;k<=hari;k++)for(const h of[4,21]){const d=new Date(now);d.setDate(d.getDate()+k);d.setHours(h,0,0,0);t.push(+d)}
  const out=[];let last="";
  t.filter(x=>x>=now&&x<=now+hari*864e5).sort((a,b)=>a-b).forEach(at=>{const name=iksPilih(iksState(at,now));if(name!==last){out.push({at,name});last=name}});
  return out}
if(typeof window!=="undefined"){window.quroIkonJadwal=iksJadwal}
