/* Game native: game Hijaiyah dirender langsung di layar aplikasi (tanpa iframe, tanpa layar loading).
   Tiap game didaftarkan lewat GN.reg(kunci, {slug,title,hint,init,view,act,after?,next?}) di src/games/hijaiyah-games.js.
   Hanya satu game aktif (S_). Tombol aksi memakai data-act "gn_*". Koin +10 sekali per game per hari (logika sama dengan game-host). */
const GN=(function(){
const REG={};
let X={k:null,g:null,s:null};
const topbar=t=>`<div class="gbar"><h1>${t}</h1><button data-act="gn_x" class="ib" aria-label="Keluar dari game">${ic("x")}</button></div>`;
const card="bg-card border-2 border-line rounded-[28px] p-4 shadow-[0_4px_0_var(--line)]";
const chip="text-[10px] font-black px-2 py-0.5 rounded-full";
const shf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const arb=(c,i,act,x="")=>`<button data-act="${act}" data-i="${i}" class="tile ar rounded-[22px] h-24 w-full text-[60px] leading-[1.5] grid place-items-center ${x}" style="--h:${typeof CM!=="undefined"&&CM[c]!=null?CM[c]:0}">${c}</button>`;
function ctx(t){return {t,win,toast,draw,reset,chip,card,arb,shf}}
function draw(){render()}
function enter(k){const g=REG[k];if(!g)return;X={k,g,s:g.init()}}
function reset(){X.s=X.g.init();draw()}
function win(o){const s=X.s;if(!s||s.ok)return;s.ok=1;draw();o=o||{};
 let got=0;if(GDd!==dk()){GDd=dk();GD={}}
 if(!GD[X.g.slug]){GD[X.g.slug]=1;gdSave();coins+=10;got=1;$("#hcoin").innerHTML=coinPill()}
 const again=!!o.again,g=X.g;
 modal({center:1,t:esc(o.t||"Yey Alhamdulillah, benar!"),p:(got?"+10 koin masuk! ":"")+esc(o.p||"Barakallah, kamu hebat!"),stars:3,b:esc(o.b||"Lanjut"),cb:again?()=>{if(g.next&&X.g===g){g.next(ctx(null))}}:null})}
function view(k){if(X.k!==k)enter(k);const g=X.g,s=X.s;if(!g)return "";
 return `${topbar(g.title)}<p class="text-mute text-sm font-bold mb-4">${g.hint}</p><section class="${card}">${g.view(s)}</section>${s.ok?`<div class="mt-3"><button data-act="gn_re" class="btn btn-w w-full">Ulangi</button></div>`:""}`}
function after(){if(X.g&&X.g.after)X.g.after(X.s,ctx(null))}
document.addEventListener("click",e=>{const t=e.target.closest("[data-act^=gn_]");if(!t||S!=="game"||!X.g)return;
 const a=t.dataset.act,i=+t.dataset.i,s=X.s;
 if(a==="gn_re")return reset();
 if(a==="gn_x")return go("review");
 if(s.ok&&a!=="gn_lv")return;
 if(X.g.act(a,i,s,ctx(t))!==false)draw()});
return {reg:(k,g)=>{REG[k]=g},enter,view,after,chip,card,arb,shf,win}})();
