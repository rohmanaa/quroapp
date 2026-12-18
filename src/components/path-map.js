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
/* dekor dunia bertema: top [x%,y,aset,lebar] (tetap di atas y=140 supaya tidak menabrak gelembung MULAI), bot [x%,y dari dasar,aset,lebar], lm = landmark (lebar <=104), sm = serakan kecil */
const PMH={4:{"awan":0.487,"bukit":0.327,"daun-a":0.984,"daun-b":1.017,"daun-c":0.931,"gunung":0.425,"jembatan-kolam":0.57,"kuil":1.035,"pohon":0.943,"semak-a":0.435,"semak-c":0.594,"torii":0.859},5:{"awan":0.473,"batu-a":0.533,"batu-c":0.521,"batu-kecil":0.524,"dataran":0.477,"genangan-a":0.429,"gunung-api":1.142,"kolam-lava":0.373,"kristal":0.913,"mesa":0.671,"pagar-b":0.557,"pegunungan":0.318,"semak-a":0.606,"semak-b":0.604},6:{"air-terjun":0.805,"awan-a":0.529,"awan-b":0.544,"balok":0.591,"bukit-kecil":0.708,"gunung":0.444,"iglu":0.66,"kepingan":1.1,"kolam":0.555,"kristal-a":0.95,"kristal-b":1.069,"pinus-a":1.427,"pinus-b":1.409}};
const PM_W=300;   /* lebar acuan (px) untuk uji tabrakan dekor; HP 320px+ aman */
const PMSP=(()=>{const a=[];for(let x=-70;x<=70;x+=10)for(let y=-70;y<=70;y+=10)a.push([x,y]);return a.sort((p,q)=>p[0]*p[0]+p[1]*p[1]-q[0]*q[0]-q[1]*q[1])})();
const PMW={
  4:{top:[[20,118,"kuil",92],[84,108,"pohon",96],[52,150,"gunung",100],[40,56,"bukit",130],[15,26,"awan",60],[80,30,"awan",52]],
    bot:[[12,-110,"pohon",104],[88,-90,"torii",80],[50,-30,"semak-a",84],[30,-70,"daun-c",28]],
    lm:[["torii",84],["jembatan-kolam",104],["kuil",92],["pohon",104]],sm:[["daun-a",26],["daun-b",24],["semak-c",50],["daun-c",28]]},
  5:{top:[[82,100,"gunung-api",110],[34,140,"pegunungan",150],[30,40,"awan",60],[60,28,"awan",56],[12,84,"awan",44]],
    bot:[[14,-110,"batu-c",100],[86,-100,"kristal",56],[50,-28,"semak-a",80],[28,-34,"genangan-a",40]],
    lm:[["kristal",58],["mesa",72],["kolam-lava",100],["dataran",104],["pagar-b",70]],sm:[["batu-kecil",38],["semak-b",46],["batu-a",42],["genangan-a",38]]},
  6:{top:[[18,140,"iglu",90],[60,128,"gunung",130],[90,118,"pinus-a",54],[28,40,"awan-a",64],[78,34,"awan-b",44],[12,84,"awan-b",40]],
    bot:[[14,-110,"pinus-a",60],[25,-94,"pinus-b",42],[86,-104,"kristal-a",58],[50,-28,"bukit-kecil",76]],
    lm:[["iglu",92],["pinus-a",62],["air-terjun",96],["kristal-a",58],["balok",96],["kolam",100]],sm:[["pinus-b",38],["kristal-b",30],["bukit-kecil",52],["kepingan",22]]}
};
function pathMap(j){
  const n=JL[j].n,cur=pmCur(j),ch=chList(j),t=PMT[j]||PMT[1],items=[];
  for(let p=1;p<=n;p++){items.push({p});if(ch.includes(p))items.push({m:p})}   /* level + peti hadiah tiap CH_EVERY level */
  const N=items.length,RH=120,TOP=PMW[j]?210:150,BOT=150,HB=TOP+N*RH+BOT,H=HB+20;
  /* titik tengah tiap simpul: bergantian kiri-kanan (24-76% lebar), y makin kecil ke atas */
  const pts=items.map((_,i)=>[Math.min(76,Math.max(24,50+26*Math.sin(i*.86+.4))),TOP+i*RH+RH/2]);
  const qx=pts[N-1][0]>50?36:64;   /* ikon Kuis Jilid: sisi berlawanan level terakhir */
  /* jalan: spline Catmull-Rom, dirapatkan jadi titik bulat (lapis luar = tepi, lapis dalam = isi) */
  const cr=(a,b,c,d,u)=>.5*(2*b+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u),dots=[],rdp=[];
  for(let i=1;i<N;i++){const p0=pts[Math.max(i-2,0)],p1=pts[i-1],p2=pts[i],p3=pts[Math.min(i+1,N-1)],
    len=Math.hypot((p2[0]-p1[0])*3.8,p2[1]-p1[1])*1.15,k=Math.max(8,Math.ceil(len/7));
    for(let q=i===1?0:1;q<=k;q++){const u=q/k,X=cr(p0[0],p1[0],p2[0],p3[0],u),Y=cr(p0[1],p1[1],p2[1],p3[1],u);rdp.push([X,Y]);dots.push(`<i style="left:${X.toFixed(2)}%;top:${Y.toFixed(1)}px"></i>`)}}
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
  }else if(PMW[j]){
    /* dunia bertema (Iqro 4-6): penempatan TANPA tumpukan. Tiap aset diuji tabrakan (lebar acuan PM_W px; di layar lebih lebar jarak hanya makin longgar)
       terhadap simpul, gelembung MULAI, maskot, jalan, ikon kuis, tepi peta, dan aset yang sudah terpasang; bila tidak muat digeser, bila tetap tidak muat dilewati. */
    const W=PMW[j],R=PMH[j],PW=PM_W,im=(n,w)=>pmImg("jilid"+j+"/"+n,w),blk=[],put=[];
    pts.forEach(([x,y],i)=>{const X=x*PW/100,it=items[i];
      if(it.m)blk.push({l:X-36,r:X+36,t:y-78,b:y+40});
      else{blk.push({l:X-46,r:X+46,t:y-(it.p===cur?86:60),b:y+52});
        if(it.p===cur){const mx=(x>50?x-27:x+27)*PW/100;blk.push({l:mx-36,r:mx+36,t:y-40,b:y+40})}}});
    rdp.forEach(([x,y],k)=>{if(k%3===0){const X=x*PW/100;blk.push({l:X-25,r:X+25,t:y-25,b:y+25})}});
    {const X=qx*PW/100,Y=HB-BOT+8;blk.push({l:X-46,r:X+46,t:Y-60,b:Y+56})}
    const hit=(a,b,g)=>a.l<b.r+g&&a.r+g>b.l&&a.t<b.b+g&&a.b+g>b.t;
    const place=(n,w,cands)=>{const h=Math.round(w*R[n]);
      for(const[cx,cy]of cands){const b={l:cx-w/2,r:cx+w/2,t:cy-h/2,b:cy+h/2};
        if(b.l<10||b.r>PW-10||b.t<10||b.b>H-10||blk.some(o=>hit(b,o,4))||put.some(o=>hit(b,o,8)))continue;
        put.push(b);deco+=dc((cx/PW*100).toFixed(2),cy.toFixed(0),im(n,w));return 1}return 0};
    const near=(x,y)=>PMSP.map(([dx,dy])=>[x*PW/100+dx,y+dy]);                /* sekitar posisi yang diinginkan */
    const edge=(pref,w,y,dys)=>{const c=[];for(const dy of dys)for(const sd of[pref,-pref])for(let k=0;k<14;k++)c.push([sd<0?w/2+10+k*8:PW-w/2-10-k*8,y+dy]);return c};  /* menempel tepi, sisi pilihan dulu */
    deco="";
    W.top.forEach(([x,y,n,w])=>place(n,w,near(x,y)));
    pts.forEach(([x,y],i)=>{if(i%5===2&&i>0&&i<N-2){const[n,w]=W.lm[Math.floor(i/5)%W.lm.length];place(n,w,edge(x>50?-1:1,w,y,[0,-14,14,-28,28,-42,42,-56,56,-70,70,-84,84]))}});
    W.bot.forEach(([x,dy,n,w])=>place(n,w,near(x,H+dy)));
    pts.forEach(([x,y],i)=>{if(i%5!==2&&i<N-1){const[n,w]=W.sm[i%W.sm.length];place(n,w,edge(x>50?-1:1,w,y,[0,-12,12,-24,24,-36,36]))}});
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
  const qk=iqQZ["j"+j],qsr=Math.min(3,(qk||{}).s||0),qlk=lockOn&&!jqOpen(j);
  const quiz=`<button data-act="qzjilid" class="pmq ${qlk?"lk":qk?"dn":"op"}" style="left:${qx}%;top:${HB-BOT+8}px" aria-label="Kuis Jilid ${j}${qk?", "+qsr+" bintang":""}${qlk?", terkunci":""}">${qlk?`<span class="pmlk">${pmImg("lock",18)}</span>`:""}${ic("trophy","w-8 h-8")}<span class="pmst pmq-l">${qk?[1,2,3].map(q=>pmImg(q<=qsr?"star-on":"star-off",15)).join(""):"KUIS"}</span></button>`;
  return `<div class="pm pw pmv${j===3?" pmgx":j===4?" pmmp":j===5?" pmvk":j===6?" pmic":""}" style="--pe:${t.pe};--pf:${t.pf};--ga:${t.a};--gb:${t.b}${t.nb?`;--nb:${t.nb};--nbd:${t.nbd};--nn:${t.nn};--nr:${t.nr};--bb:${t.bb};--sh:${t.sh}`:""};height:${H}px"><div class="pmr"><div class="pmro">${rd}</div><div class="pmrf">${rd}</div></div>${deco}${nodes}${quiz}</div>`;
}
/* gulir ke level saat ini (dipanggil router, pemilih jilid, dan tombol melayang "Lanjut"); sm=true => halus */
function pmScroll(sm){const el=document.querySelector(".pmn.cur");if(el&&el.scrollIntoView)el.scrollIntoView({block:"center",behavior:sm?"smooth":"auto"});setTimeout(pmGoUpd,sm?500:80)}
/* tombol melayang "Lanjut": sembunyi saat level saat ini sudah terlihat; panah naik/turun sesuai arah level */
function pmGoUpd(){const b=document.getElementById("pmgo"),el=document.querySelector(".pmn.cur");if(!b)return;if(!el){b.classList.add("pmgo-off");return}
  const r=el.getBoundingClientRect(),vis=r.top>80&&r.bottom<innerHeight-110;b.classList.toggle("pmgo-off",vis);b.dataset.dir=r.top<=80?"up":"down"}
if(!window.__pmGo){window.__pmGo=1;addEventListener("scroll",pmGoUpd,{passive:true});addEventListener("resize",pmGoUpd)}
