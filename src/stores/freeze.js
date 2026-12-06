/* Pembeku streak: melindungi streak belajar yang akan putus karena melewatkan hari.
   - Didapat dari peti hadiah (chest.js). Jumlah yang dimiliki = pembeku dari peti yang sudah dibuka - hari yang sudah dilindungi,
     jadi aman digabung antar HP (peti: gabungan, hari terlindungi: gabungan).
   - Dipakai OTOMATIS saat aplikasi pertama dibuka pada hari itu: bila kemarin (dan hari sebelumnya) terlewat setelah ada hari belajar,
     dan jumlah pembeku cukup menutup SEMUA hari yang terlewat. Kalau tidak cukup, tidak dipakai (agar tidak terbuang sia-sia).
   - Satu hari dihitung belajar bila waktu belajar >= 60 dtk (sama seperti streak) ATAU dilindungi pembeku.
   Penyimpanan: iqro_freeze = {used:{"YYYY-MM-DD":1}, chk:"YYYY-MM-DD" (hari terakhir pemeriksaan otomatis)}. */
const fzLoad=()=>{try{const v=JSON.parse(localStorage.getItem("iqro_freeze")),o={used:{},chk:""};if(v&&typeof v==="object"&&!Array.isArray(v)){if(v.used&&typeof v.used==="object")Object.keys(v.used).forEach(k=>{if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&v.used[k])o.used[k]=1});if(/^\d{4}-\d{2}-\d{2}$/.test(v.chk))o.chk=v.chk}return o}catch(e){return{used:{},chk:""}}};
let FZ=fzLoad();
const fzSave=()=>{try{localStorage.setItem("iqro_freeze",JSON.stringify(FZ))}catch(e){}};
const fzEarned=()=>{let n=0;for(const id in CH){const m=/^c(\d)-(\d+)$/.exec(id);if(m&&chIsFz(+m[1],+m[2]))n++}return n};
const fzOwned=()=>Math.max(0,fzEarned()-Object.keys(FZ.used).length);
const dayOk=d=>secOf(d)>=60||!!FZ.used[dk(d)];
/* periksa sekali sehari; kembalikan jumlah hari yang dilindungi (atau 0) */
function fzApply(){const t=dk();if(FZ.chk===t)return 0;FZ.chk=t;
 const d=new Date();d.setDate(d.getDate()-1);const miss=[];let found=false;
 for(let i=0;i<30;i++){if(dayOk(d)){found=true;break}miss.push(dk(d));d.setDate(d.getDate()-1)}
 let used=0;if(found&&miss.length&&miss.length<=fzOwned()){miss.forEach(k=>FZ.used[k]=1);used=miss.length}
 fzSave();return used}
function fzNotice(){const k=fzApply();if(!k)return 0;
 modal({center:1,stars:3,t:"Streakmu aman!",p:"Pembeku streak dipakai untuk "+k+" hari yang terlewat. Streakmu tetap "+streakN()+" hari. Sisa pembeku: "+fzOwned()+".",b:"Alhamdulillah"});if(S==="home"||S==="progress")render();return k}
/* saat dibuka dan saat kembali ke aplikasi (lewat tengah malam) */
setTimeout(fzNotice,1500);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(fzNotice,300)});
