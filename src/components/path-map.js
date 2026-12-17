/* Peta belajar per jilid ("dunia"): level 1 di ATAS, jalur berkelok turun ke bawah (halaman terakhir di bawah); di ujung peta ada tombol lanjut ke jilid berikutnya. Status mengikuti kunci level (lock.js):
   terkunci / terbuka / saat ini (MULAI) / lulus (bintang). Jalan = CSS murni (titik-titik rapat sepanjang kurva halus).
   Tampilan diatur di components.css (blok "Peta Iqro"). Dekor: aset sheet di src/assets/img/iqro-map/. */
const pmQ=(j,p)=>(iqQZ["p"+j+"-"+p]||{}).s||0;
const pmCur=j=>{const n=JL[j].n;for(let p=1;p<=n;p++)if(pgOpen(j,p)&&!qOk("p"+j+"-"+p))return p;return n};
const PM_IMG="src/assets/img/iqro-map/";
/* tema tiap jilid: a/b = tanah atas/bawah, pe = tepi jalan, pf = isi jalan */
const PMT={1:{a:"#A6E57A",b:"#7ACB55",pe:"#3C9B3D",pf:"#FBEFCB"},2:{a:"#9BE0FB",b:"#3CA5E8",pe:"#12414A",pf:"#FCEFCB",nb:"#5BC8FB",nbd:"#0F3F4A",nn:"#0B3A4A",nr:"#E6F6FF",bb:"#1E88D8",sh:"rgba(0,70,140,.12)"},
 3:{a:"#3A2399",b:"#1C1360",pe:"#120B3F",pf:"#FFF0CB",nb:"#27A5F5",nbd:"#140D45",nn:"#0C1033",nr:"#FFFFFF",bb:"#5B35D5",sh:"rgba(150,120,255,.14)"},4:{a:"#FFB04A",b:"#FD9A2E",pe:"#7A3A12",pf:"#FCEBC8",nb:"#FBEBCB",nbd:"#4A1F0A",nn:"#3A1706",nr:"#FFF6E2",bb:"#E8590C",sh:"rgba(190,80,0,.12)"},
 5:{a:"#FD7C26",b:"#FA6E1C",pe:"#6A2A14",pf:"#FDEACA",nb:"#FBEBCB",nbd:"#4A1F0A",nn:"#3A1706",nr:"#FFF6E2",bb:"#D63A1C",sh:"rgba(120,30,0,.14)"},6:{a:"#D6F1FC",b:"#9ED8F2",pe:"#6F4A2B",pf:"#FDEBC4",nb:"#FBEBCB",nbd:"#4A1F0A",nn:"#3A1706",nr:"#FFF6E2",bb:"#1E88D8",sh:"rgba(0,90,160,.12)"}};
const pmImg=(n,w)=>`<img src="${PM_IMG}${n}.webp" width="${w}" alt="" draggable="false" decoding="async">`;
function pathMap(j){
  const n=JL[j].n,cur=pmCur(j),ch=chList(j),t=PMT[j]||PMT[1],items=[];
  for(let p=1;p<=n;p++){items.push({p});if(ch.includes(p))items.push({m:p})}   /* level + peti hadiah tiap CH_EVERY level */
  const N=items.length,RH=120,TOP=150,BOT=150,HB=TOP+N*RH+BOT,H=HB+20;
  /* titik tengah tiap simpul: bergantian kiri-kanan (24-76% lebar), y makin kecil ke atas */
  const pts=items.map((_,i)=>[Math.min(76,Math.max(24,50+26*Math.sin(i*.86+.4))),TOP+i*RH+RH/2]);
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
  const oc=j===2;
  /* pulau pasir kecil dengan hiasan di atasnya (dunia laut) */
  const isl=(sw,fn,fw)=>`<span style="position:relative;display:block;width:${sw}px">${pmImg("jilid2/pasir",sw)}<span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-64%)">${pmImg("jilid2/"+fn,fw)}</span></span>`;
  let deco;
  if(oc){
    const qx2=pts[N-1][0]>50?12:91,small=[()=>pmImg("jilid2/ombak-a",56),()=>pmImg("jilid2/ombak-b",52),()=>pmImg("jilid2/ombak-c",52),()=>pmImg("jilid2/karang",72),()=>isl(78,"bintang-laut",28),()=>isl(78,"kerang",28),()=>isl(90,"semak-terang",58),()=>pmImg("jilid2/perahu",68)];
    deco=dc(qx2,70,pmImg("jilid2/mercusuar",86))+dc(30,34,pmImg("jilid2/awan",70))+dc(74,20,pmImg("jilid2/awan",56))
      +dc(11,H-BOT+36,isl(124,"palem",92))+dc(36,H-40,pmImg("jilid2/perahu",78))+dc(82,H-78,pmImg("jilid2/papan",84))+dc(90,H-BOT+30,pmImg("jilid2/karang",74));
    pts.forEach(([x,y],i)=>{if(i%5===2)deco+=dc(x>50?6:94,y,isl(120,"palem",86));
      const left=x>50,px=left?7+rnd()*9:84+rnd()*9;deco+=dc(px.toFixed(1),(y+(rnd()-.5)*50).toFixed(0),small[Math.floor(rnd()*small.length)]())});
  }else if(j===3){
    /* dunia galaksi: pulau melayang (observatorium, roket, satelit), planet, asteroid, komet, galaksi, awan ungu, kilau bintang */
    const g=(n,w)=>pmImg("jilid3/"+n,w),fl=(n,w)=>`<span style="display:block;transform:scaleX(-1)">${g(n,w)}</span>`,lite=w=>`<span style="display:block;filter:brightness(1.35) saturate(.85)">${g("awan-a",w)}</span>`;
    const sd=pts[N-1][0]>50,qx2=sd?15:85,ox=sd?86:14,isl=["satelit","observatorium","roket"];
    const small=[()=>g("planet-biru",40),()=>g("bulan",38),()=>g("asteroid-b",34),()=>g("kilau-a",24),()=>g("kilau-b",16),()=>g("kilau-a",20),()=>g("saturnus",58),()=>g("komet",58),()=>fl("asteroid-b",26),()=>g("kilau-b",14)];
    deco=dc(5,14,g("awan-a",104))+dc(ox,56,g("saturnus",64))+dc(qx2,88,g("observatorium",100))
      +dc(8,H-6,g("awan-a",132))+dc(92,H-4,lite(150))+dc(21,H-BOT+42,g("roket",116))+dc(85,H-BOT+52,g("galaksi",96));
    pts.forEach(([x,y],i)=>{if(i%5===2&&i>3&&i<N-4)deco+=dc(x>50?14:86,y,g(isl[Math.floor(i/5)%3],100));
      const left=x>50,px=left?7+rnd()*9:84+rnd()*9;deco+=dc(px.toFixed(1),(y+(rnd()-.5)*50).toFixed(0),small[Math.floor(rnd()*small.length)]())});
  }else if(j===4){
    /* dunia maple (musim gugur Jepang): gunung, bukit, kuil, pohon maple, gerbang torii, jembatan + kolam, semak, daun gugur */
    const m=(n,w)=>pmImg("jilid4/"+n,w),lm=[()=>m("torii",84),()=>m("jembatan-kolam",132),()=>m("kuil",92),()=>m("pohon",112)];
    const small=[()=>m("daun-a",28),()=>m("daun-b",26),()=>m("semak-c",52),()=>m("daun-c",30),()=>m("semak-b",54),()=>m("daun-b",24),()=>m("semak-a",84),()=>m("daun-a",24)];
    deco=dc(27,118,m("bukit",160))+dc(64,112,m("gunung",118))+dc(44,30,m("awan",72))+dc(86,22,m("awan",52))
      +dc(20,84,m("kuil",98))+dc(90,72,m("pohon",116))
      +dc(10,H-BOT+40,m("pohon",110))+dc(88,H-BOT+62,m("torii",84))+dc(50,H-30,m("semak-a",90))+dc(30,H-70,m("daun-c",30))+dc(72,H-46,m("daun-a",26));
    pts.forEach(([x,y],i)=>{if(i%5===2&&i>0&&i<N-2)deco+=dc(x>50?14:86,y,lm[Math.floor(i/5)%lm.length]());
      const left=x>50,px=left?7+rnd()*9:84+rnd()*9;deco+=dc(px.toFixed(1),(y+(rnd()-.5)*50).toFixed(0),small[Math.floor(rnd()*small.length)]())});
  }else if(j===5){
    /* dunia vulkanik: gunung berapi, pegunungan, dataran lava, kristal, batu, pagar tali; papan judul jilid di kiri atas */
    const v=(n,w)=>pmImg("jilid5/"+n,w),
      sign=`<span style="position:relative;display:block;width:150px">${v("papan",150)}<b style="position:absolute;left:0;right:0;top:69%;transform:translateY(-50%);text-align:center;color:#fff;font-size:21px;font-weight:900;line-height:1">Iqro ${j}</b></span>`;
    const lmk=[w=>v("dataran",150),w=>v("kristal",54),w=>v("kolam-lava",124),w=>v("mesa",72),w=>v("pagar-b",70)],lmw=[1,0,1,0,0];
    const small=[()=>v("batu-kecil",40),()=>v("semak-b",48),()=>v("genangan-a",40),()=>v("batu-a",44),()=>v("kristal",30),()=>v("semak-a",72),()=>v("batu-b",44),()=>v("genangan-b",38),()=>v("pagar-a",60)];
    deco=dc(40,128,v("pegunungan",172))+dc(86,84,v("gunung-api",122))+dc(28,62,sign)+dc(62,30,v("awan",62))+dc(8,150,v("awan",44))
      +dc(14,H-BOT+50,v("batu-c",110))+dc(84,H-BOT+40,v("kristal",56))+dc(50,H-24,v("semak-a",84))+dc(78,H-70,v("batu-a",50))+dc(26,H-34,v("genangan-a",44));
    pts.forEach(([x,y],i)=>{const k=Math.floor(i/5)%lmk.length;
      if(i%5===2&&i>0&&i<N-2)deco+=dc(lmw[k]?(x>50?22:78):(x>50?13:87),y,lmk[k]());
      if(i%9===5&&i<N-3)deco+=dc(x>50?6:94,y+44,v("tebing",190));
      const left=x>50,px=left?7+rnd()*9:84+rnd()*9;deco+=dc(px.toFixed(1),(y+(rnd()-.5)*50).toFixed(0),small[Math.floor(rnd()*small.length)]())});
  }else if(j===6){
    /* dunia es: pegunungan salju, iglu, pinus bersalju, kristal es, dataran es, air terjun; papan judul jilid di kiri atas */
    const v=(n,w)=>pmImg("jilid6/"+n,w),
      sign=`<span style="position:relative;display:block;width:150px">${v("papan",150)}<b style="position:absolute;left:38%;right:3%;top:65%;transform:translateY(-50%);text-align:center;color:#fff;font-size:20px;font-weight:900;line-height:1">Iqro ${j}</b></span>`;
    const lmk=[()=>v("dataran-a",150),()=>v("iglu",92),()=>v("air-terjun",110),()=>v("pinus-a",62),()=>v("balok",110),()=>v("kristal-a",58),()=>v("kolam",112)],lmw=[1,0,1,0,1,0,1];
    const small=[()=>v("pinus-b",40),()=>v("kristal-b",32),()=>v("bukit-kecil",56),()=>v("kepingan",24),()=>v("kubus",28),()=>v("pagar-a",58),()=>v("pinus-b",36),()=>v("bukit-salju",70)];
    deco=dc(42,124,v("gunung",172))+dc(28,62,sign)+dc(74,30,v("awan-a",64))+dc(92,58,v("awan-b",40))+dc(84,92,v("iglu",100))+dc(66,104,v("pinus-a",62))
      +dc(14,H-BOT+46,v("pinus-a",64))+dc(25,H-BOT+62,v("pinus-b",44))+dc(84,H-BOT+40,v("kristal-a",62))+dc(50,H-26,v("bukit-kecil",80))+dc(80,H-72,v("kubus",34))+dc(28,H-76,v("kepingan",26));
    pts.forEach(([x,y],i)=>{const k=Math.floor(i/5)%lmk.length;
      if(i%5===2&&i>0&&i<N-2)deco+=dc(lmw[k]?(x>50?22:78):(x>50?13:87),y,lmk[k]());
      if(i%9===5&&i<N-3)deco+=dc(x>50?6:94,y+44,v("dataran-b",120));
      const left=x>50,px=left?7+rnd()*9:84+rnd()*9;deco+=dc(px.toFixed(1),(y+(rnd()-.5)*50).toFixed(0),small[Math.floor(rnd()*small.length)]())});
  }else{
  deco=dc(6,56,pmImg("tree",120))+dc(94,44,pmImg("bush-a",90))+dc(7,H-BOT+34,pmImg("tree",112))+dc(93,H-74,pmImg("bush-b",82))+dc(23,H-60,pmImg("sign",88));
  pts.forEach(([x,y],i)=>{if(i%5===2)deco+=dc(x>50?3:97,y,pmImg("tree",100));
    const left=x>50,px=left?7+rnd()*9:84+rnd()*9;deco+=dc(px.toFixed(1),(y+(rnd()-.5)*50).toFixed(0),small[Math.floor(rnd()*small.length)]())});
  }
  const nodes=pts.map(([x,y],i)=>{const it=items[i],X=x.toFixed(2)+"%",Y=y.toFixed(1)+"px";
    if(it.m){const st=chState(j,it.m);return `<button data-act="pmchest" data-m="${it.m}" class="pmc ${st}" style="left:${X};top:${Y}" aria-label="Peti hadiah setelah level ${it.m}">${st==="op"?ic("check","w-7 h-7"):`<img src="src/assets/img/ui/gift.webp" alt="" class="w-10 h-10 object-contain" draggable="false">`}${st==="rd"?'<span class="pmb">BUKA</span>':""}</button>`}
    const p=it.p,op=pgOpen(j,p),s=pmQ(j,p),dn=qOk("p"+j+"-"+p),c=p===cur&&op&&!dn,k=!op?"lk":dn?"dn":c?"cur":"op";
    const stars=`<span class="pmst" aria-hidden="true">${[1,2,3].map(q=>pmImg(q<=s?"star-on":"star-off",15)).join("")}</span>`;
    return `<button data-act="pmnode" data-p="${p}" class="pmn ${k}" style="left:${X};top:${Y}" aria-label="Halaman ${p}${s?", "+s+" bintang":""}${k==="lk"?", terkunci":""}">${k==="lk"?`<span class="pmlk">${pmImg("lock",18)}</span>`:""}<b class="pmnum">${p}</b>${stars}${c?'<span class="pmb">MULAI</span>':""}</button>${c?`<div class="pmm" style="left:${x>50?(x-27).toFixed(1):(x+27).toFixed(1)}%;top:${y.toFixed(1)}px">${mas("w-16","semangat")}</div>`:""}`}).join("");
  /* ikon Kuis Jilid: terpisah dari jalan & angka level, di ujung atas peta (sisi berlawanan level terakhir) */
  const qk=iqQZ["j"+j],qsr=Math.min(3,(qk||{}).s||0),qlk=lockOn&&!jqOpen(j),qx=(pts[N-1][0]>50?36:64);
  const quiz=`<button data-act="qzjilid" class="pmq ${qlk?"lk":qk?"dn":"op"}" style="left:${qx}%;top:${HB-BOT+8}px" aria-label="Kuis Jilid ${j}${qk?", "+qsr+" bintang":""}${qlk?", terkunci":""}">${qlk?`<span class="pmlk">${pmImg("lock",18)}</span>`:""}${ic("trophy","w-8 h-8")}<span class="pmst pmq-l">${qk?[1,2,3].map(q=>pmImg(q<=qsr?"star-on":"star-off",15)).join(""):"KUIS"}</span></button>`;
  return `<div class="pm pw pmv${j===3?" pmgx":j===4?" pmmp":j===5?" pmvk":j===6?" pmic":""}" style="--pe:${t.pe};--pf:${t.pf};--ga:${t.a};--gb:${t.b}${t.nb?`;--nb:${t.nb};--nbd:${t.nbd};--nn:${t.nn};--nr:${t.nr};--bb:${t.bb};--sh:${t.sh}`:""};height:${H}px"><div class="pmr"><div class="pmro">${rd}</div><div class="pmrf">${rd}</div></div>${deco}${nodes}${quiz}</div>`;
}
/* gulir ke level saat ini (dipanggil router, pemilih jilid, dan tombol melayang "Lanjut"); sm=true => halus */
function pmScroll(sm){const el=document.querySelector(".pmn.cur");if(el&&el.scrollIntoView)el.scrollIntoView({block:"center",behavior:sm?"smooth":"auto"});setTimeout(pmGoUpd,sm?500:80)}
/* tombol melayang "Lanjut": sembunyi saat level saat ini sudah terlihat; panah naik/turun sesuai arah level */
function pmGoUpd(){const b=document.getElementById("pmgo"),el=document.querySelector(".pmn.cur");if(!b)return;if(!el){b.classList.add("pmgo-off");return}
  const r=el.getBoundingClientRect(),vis=r.top>80&&r.bottom<innerHeight-110;b.classList.toggle("pmgo-off",vis);b.dataset.dir=r.top<=80?"up":"down"}
if(!window.__pmGo){window.__pmGo=1;addEventListener("scroll",pmGoUpd,{passive:true});addEventListener("resize",pmGoUpd)}
