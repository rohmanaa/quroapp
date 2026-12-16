/* Peta belajar per jilid ("dunia"): level 1 di BAWAH, jalur berkelok naik. Status mengikuti kunci level (lock.js):
   terkunci / terbuka / saat ini (MULAI) / lulus (bintang). Jalan = CSS murni (titik-titik rapat sepanjang kurva halus).
   Tampilan diatur di components.css (blok "Peta Iqro"). Dekor: aset sheet di src/assets/img/iqro-map/. */
const pmQ=(j,p)=>(iqQZ["p"+j+"-"+p]||{}).s||0;
const pmCur=j=>{const n=JL[j].n;for(let p=1;p<=n;p++)if(pgOpen(j,p)&&!qOk("p"+j+"-"+p))return p;return n};
const PM_IMG="src/assets/img/iqro-map/";
/* tema tiap jilid: a/b = tanah atas/bawah, pe = tepi jalan, pf = isi jalan */
const PMT={1:{a:"#A6E57A",b:"#7ACB55",pe:"#3C9B3D",pf:"#FBEFCB"},2:{a:"#FBE6B0",b:"#F1C375",pe:"#C8964A",pf:"#FFF3D6"},
 3:{a:"#BDEFF5",b:"#79C7E6",pe:"#D9B56A",pf:"#FFF0C9"},4:{a:"#CFE8FF",b:"#9CCBF3",pe:"#8DBBE0",pf:"#FFFFFF"},
 5:{a:"#A9DB8F",b:"#4E9E68",pe:"#8F7448",pf:"#EBD8A8"},6:{a:"#EEF3F9",b:"#B5C4D8",pe:"#93A3BA",pf:"#FFFFFF"}};
const pmImg=(n,w)=>`<img src="${PM_IMG}${n}.webp" width="${w}" alt="" draggable="false" decoding="async">`;
function pathMap(j){
  const n=JL[j].n,cur=pmCur(j),ch=chList(j),t=PMT[j]||PMT[1],items=[];
  for(let p=1;p<=n;p++){items.push({p});if(ch.includes(p))items.push({m:p})}   /* level + peti hadiah tiap CH_EVERY level */
  const N=items.length,RH=120,TOP=150,BOT=150,H=TOP+N*RH+BOT;
  /* titik tengah tiap simpul: bergantian kiri-kanan (24-76% lebar), y makin kecil ke atas */
  const pts=items.map((_,i)=>[Math.min(76,Math.max(24,50+26*Math.sin(i*.86+.4))),TOP+(N-1-i)*RH+RH/2]);
  /* jalan: spline Catmull-Rom, dirapatkan jadi titik bulat (lapis luar = tepi, lapis dalam = isi) */
  const cr=(a,b,c,d,u)=>.5*(2*b+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u),dots=[];
  for(let i=1;i<N;i++){const p0=pts[Math.max(i-2,0)],p1=pts[i-1],p2=pts[i],p3=pts[Math.min(i+1,N-1)],
    len=Math.hypot((p2[0]-p1[0])*3.8,p2[1]-p1[1])*1.15,k=Math.max(8,Math.ceil(len/7));
    for(let q=i===1?0:1;q<=k;q++){const u=q/k;dots.push(`<i style="left:${cr(p0[0],p1[0],p2[0],p3[0],u).toFixed(2)}%;top:${cr(p0[1],p1[1],p2[1],p3[1],u).toFixed(1)}px"></i>`)}}
  const rd=dots.join("");
  /* dekor: pohon/semak di tepi atas & bawah, papan buku dekat level 1; di sisi jalan hanya rumput, bunga, batu kecil, semak */
  let r=j*7919+13;const rnd=()=>(r=(r*1103515245+12345)&2147483647)/2147483647;
  const dc=(x,y,h)=>`<span class="pmdec" style="left:${x}%;top:${y}px">${h}</span>`;
  const small=[()=>pmImg("tuft-a",30),()=>pmImg("tuft-b",30),()=>pmImg("flower",24),()=>pmImg("rock-small",30),()=>pmImg("bush-b",70),()=>pmImg("rocks",72),()=>pmImg("bush-a",84),()=>pmImg("bush-flower",84)];
  let deco=dc(6,56,pmImg("tree",120))+dc(94,44,pmImg("bush-a",90))+dc(7,H-BOT+34,pmImg("tree",112))+dc(93,H-74,pmImg("bush-b",82))+dc(23,H-60,pmImg("sign",88));
  pts.forEach(([x,y],i)=>{if(i%5===2)deco+=dc(x>50?3:97,y,pmImg("tree",100));
    const left=x>50,px=left?7+rnd()*9:84+rnd()*9;deco+=dc(px.toFixed(1),(y+(rnd()-.5)*50).toFixed(0),small[Math.floor(rnd()*small.length)]())});
  const nodes=pts.map(([x,y],i)=>{const it=items[i],X=x.toFixed(2)+"%",Y=y.toFixed(1)+"px";
    if(it.m){const st=chState(j,it.m);return `<button data-act="pmchest" data-m="${it.m}" class="pmc ${st}" style="left:${X};top:${Y}" aria-label="Peti hadiah setelah level ${it.m}">${st==="op"?ic("check","w-7 h-7"):`<img src="src/assets/img/ui/gift.webp" alt="" class="w-10 h-10 object-contain" draggable="false">`}${st==="rd"?'<span class="pmb">BUKA</span>':""}</button>`}
    const p=it.p,op=pgOpen(j,p),s=pmQ(j,p),dn=qOk("p"+j+"-"+p),c=p===cur&&op&&!dn,k=!op?"lk":dn?"dn":c?"cur":"op";
    const stars=`<span class="pmst" aria-hidden="true">${[1,2,3].map(q=>pmImg(q<=s?"star-on":"star-off",15)).join("")}</span>`;
    return `<button data-act="pmnode" data-p="${p}" class="pmn ${k}" style="left:${X};top:${Y}" aria-label="Halaman ${p}${s?", "+s+" bintang":""}${k==="lk"?", terkunci":""}">${k==="lk"?`<span class="pmlk">${pmImg("lock",18)}</span>`:""}<b class="pmnum">${p}</b>${stars}${c?'<span class="pmb">MULAI</span>':""}</button>${c?`<div class="pmm" style="left:${x>50?(x-27).toFixed(1):(x+27).toFixed(1)}%;top:${y.toFixed(1)}px">${mas("w-16","semangat")}</div>`:""}`}).join("");
  /* ikon Kuis Jilid: terpisah dari jalan & angka level, di ujung atas peta (sisi berlawanan level terakhir) */
  const qk=iqQZ["j"+j],qsr=Math.min(3,(qk||{}).s||0),qlk=lockOn&&!jqOpen(j),qx=(pts[N-1][0]>50?36:64);
  const quiz=`<button data-act="qzjilid" class="pmq ${qlk?"lk":qk?"dn":"op"}" style="left:${qx}%;top:76px" aria-label="Kuis Jilid ${j}${qk?", "+qsr+" bintang":""}${qlk?", terkunci":""}">${qlk?`<span class="pmlk">${pmImg("lock",18)}</span>`:""}${ic("trophy","w-8 h-8")}<span class="pmst pmq-l">${qk?[1,2,3].map(q=>pmImg(q<=qsr?"star-on":"star-off",15)).join(""):"KUIS"}</span></button>`;
  return `<div class="pm pw pmv" style="--pe:${t.pe};--pf:${t.pf};--ga:${t.a};--gb:${t.b};height:${H}px"><div class="pmr"><div class="pmro">${rd}</div><div class="pmrf">${rd}</div></div>${deco}${nodes}${quiz}</div>`;
}
/* gulir ke level saat ini (dipanggil router, pemilih jilid, dan tombol melayang "Lanjut"); sm=true => halus */
function pmScroll(sm){const el=document.querySelector(".pmn.cur");if(el&&el.scrollIntoView)el.scrollIntoView({block:"center",behavior:sm?"smooth":"auto"});setTimeout(pmGoUpd,sm?500:80)}
/* tombol melayang "Lanjut": sembunyi saat level saat ini sudah terlihat; panah naik/turun sesuai arah level */
function pmGoUpd(){const b=document.getElementById("pmgo"),el=document.querySelector(".pmn.cur");if(!b)return;if(!el){b.classList.add("pmgo-off");return}
  const r=el.getBoundingClientRect(),vis=r.top>80&&r.bottom<innerHeight-110;b.classList.toggle("pmgo-off",vis);b.dataset.dir=r.top<=80?"up":"down"}
if(!window.__pmGo){window.__pmGo=1;addEventListener("scroll",pmGoUpd,{passive:true});addEventListener("resize",pmGoUpd)}
