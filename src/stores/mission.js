/* Misi harian: selesai karena benar-benar dikerjakan, lalu koinnya diklaim sekali.
   iqro_mis = {d:"YYYY-MM-DD", done:{kunci:1}, paid:{kunci:1}}; hari berganti = mulai dari kosong. */
const MIS=[["baca","book","Baca satu halaman",10,"books"],["dengar","hp","Dengarkan contoh bacaan",10,"huruf"],["ulang","target","Selesaikan satu sesi Ulangi",10,"review"],["bagi","user","Bagikan QURO ke teman",20,"share"]];
const misGet=()=>{const v=lsj("iqro_mis",x=>isO(x)&&typeof x.d==="string"&&isO(x.done)&&isO(x.paid),null);return v&&v.d===dk()?v:{d:dk(),done:{},paid:{}}};
const misSave=m=>{try{localStorage.setItem("iqro_mis",JSON.stringify(m))}catch(e){}};
function misDone(k){const m=misGet();if(m.done[k])return;m.done[k]=1;misSave(m)}
function misClaim(k){const x=MIS.find(y=>y[0]===k),m=misGet();if(!x||!m.done[k]||m.paid[k])return;m.paid[k]=1;misSave(m);coins+=x[3];render();toast("+"+x[3]+" koin. Alhamdulillah!","berhasil")}
/* membaca 30 detik di halaman Iqro juga dihitung */
let misRead=0;
setInterval(()=>{if(S!=="reader"||document.visibilityState!=="visible")return;misRead+=5;if(misRead>=30)misDone("baca")},5000);
document.addEventListener("click",e=>{const t=e.target.closest("[data-act=misclaim],[data-act=sh],[data-act=share],[data-sa]");if(!t)return;
  if(t.dataset.act==="misclaim")return misClaim(t.dataset.k);
  if(t.dataset.sa!=="close")misDone("bagi")},true);
