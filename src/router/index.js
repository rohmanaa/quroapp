/* Scroll horizontal (card atas tab Iqro, deretan tab/chip): diingat per layar dan dipulihkan saat kembali; digambar ulang di layar yang sama = tidak loncat ke awal */
const hsEl=()=>document.querySelectorAll("#app .hs,#app .overflow-x-auto"),hsGet=()=>[...hsEl()].map(e=>e.scrollLeft),hsSet=a=>{const l=hsEl();if(a&&a.length===l.length)l.forEach((e,i)=>{if(a[i])e.scrollLeft=a[i]})},HS={};let lastS=null;
/* skeleton mengikuti layar: saat ada gambar yang belum siap, teks dan gambar di layar asli diberi kelas shimmer (tata letak, kartu, dan warnanya tetap dari DOM asli);
   layar muncul halus saat semua gambar siap (batas 2,5 dtk). Tanpa kloning, jadi id dan tombol tidak tergandakan. */
let SKT=0;
function skelMark(app){const tx=[];app.querySelectorAll("*").forEach(el=>{if(el.closest("svg")||el.tagName==="svg"||el.tagName==="IMG")return;if([...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())){el.classList.add("sk-tx");tx.push(el)}});
 const im=[...app.querySelectorAll("img")];im.forEach(i=>{i.classList.add("sk-img");if(i.complete&&i.naturalWidth>0)i.classList.add("sk-img-ok")});return{tx,im}}
function skelClear(app){app.querySelectorAll(".sk-tx,.sk-img,.sk-img-ok").forEach(el=>el.classList.remove("sk-tx","sk-img","sk-img-ok"))}
function skelPage(){const app=$("#app"),tk=++SKT;
 const pend=[...app.querySelectorAll("img")].filter(im=>!(im.complete&&im.naturalWidth>0));
 if(!pend.length){skelClear(app);app.classList.remove("skel-on");return}
 skelMark(app);
 app.classList.add("skel-on");
 let left=pend.length;
 const reveal=()=>{if(tk!==SKT)return;SKT++;skelClear(app);app.classList.remove("skel-on");app.classList.remove("skel-out");void app.offsetWidth;app.classList.add("skel-out")};
 pend.forEach(im=>{const one=()=>{im.removeEventListener("load",one);im.removeEventListener("error",one);if(--left<=0)reveal()};im.addEventListener("load",one);im.addEventListener("error",one)});
 setTimeout(()=>{if(tk===SKT&&app.classList.contains("skel-on"))reveal()},2500);
}
function render(){const keep=lastS===S?hsGet():null;document.body.classList.toggle("ob-on",S==="welcome"||S==="onboard");const g=S==="games"||S==="game";document.body.classList.toggle("gm",g);document.body.classList.toggle("bg-home",S==="home");document.body.classList.toggle("iq-tab",S==="books");if(g)$("#app").classList.remove("tr-slide","tr-slideb","tr-fade","tr-zoom","tr-up");$("#app").innerHTML=V[S]();skelPage();if((S==="welcome"||S==="onboard")&&lastS!==S)obEnter(navDir<0?-1:1);bar();$("#hcoin").innerHTML=coinPill();if(S==="reader"){fitRows();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(S==="reader")fitRows()})}if(keep)hsSet(keep);if(S==="books"&&lastS!==S&&typeof pmScroll==="function")pmScroll();lastS=S}
/* Posisi scroll tiap layar: disimpan saat pergi, dipulihkan saat kembali (tombol kembali / HP back) */
const SC={};
/* registri layar (views): tiap layar mendaftar sebagai V.<nama>=()=>html di src/views/<nama>.js */
const V={};
function go(s){if(!V[s]){const fk=featOf(s);if(fk)return featGate(fk,()=>go(s))}if(s==="reader"&&needBook(jl))return bookGate(()=>go(s));const isBack=navDir<0;if(play)stopSeq();if(fsOn&&s!=="reader")toggleFs();if(B[s]&&!B[S])BK=S;fromGames=(S==="games"&&s==="game")||(S==="game"&&s==="game"&&fromGames);let dir=navDir;navDir=1;if(dir>0&&!B[S]&&!B[s]){const ti=k=>TABS.findIndex(t=>t[0]===k);if(ti(s)<ti(S))dir=-1}const same=s===S;if(!same){SC[S]=window.scrollY||0;HS[S]=hsGet()}S=s;try{sessionStorage.setItem("quro_scr",JSON.stringify({s:S,j:jl,p:pn,g:typeof GM==="number"?GM:0,t:tabF}))}catch(e){}render();scrollTo(0,isBack&&!same?(SC[s]||0):0);if(isBack&&!same)hsSet(HS[s]);if(!same&&s!=="games"&&s!=="game")anim(dir)}
let exitAt=0,exiting=0;
try{history.replaceState({q:1},"");history.pushState({q:2},"")}catch(e){}
addEventListener("popstate",()=>{if(exiting)return;try{history.pushState({q:2},"")}catch(e){}
 if(document.getElementById("pkw")){closePick();return}
 if(!$("#m").classList.contains("hidden")){$("#m").classList.add("hidden");mok=null;mcb=null;return}
 if(S==="onboard"){obBack();return}
 if((S==="games"||S==="game")&&typeof gmBack==="function"&&gmBack())return;
 if(S!=="login"&&S!=="reg"&&S!=="welcome"&&B[S]){navDir=-1;go(S==="game"&&fromGames?"games":(BK&&!B[BK]?BK:B[S]));return}
 const n=Date.now();if(n-exitAt<2000){exitAt=0;modal({rk:"logout",t:"Keluar dari aplikasi?",p:"Kamu tetap masuk, jadi bisa lanjut belajar kapan saja.",b:"Batal",y:"Ya, keluar",ok:()=>{exiting=1;try{window.close()}catch(e){}history.go(-2)}});return}
 exitAt=n;toast("Tekan sekali lagi untuk keluar aplikasi")});
