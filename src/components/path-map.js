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
const pmImg=(n,w,h,lz)=>`<img src="${PM_IMG}${n}.webp" width="${w}"${h?` height="${h}"`:""}${lz?' loading="lazy"':""} alt="" draggable="false" decoding="async">`;
/* dekor dunia: top [x%,y,aset,lebar,(lebar hiasan untuk "nama@pulau")]; "-nama" = dibalik; dir = folder aset (default jilidN/)
   top [x%,y,aset,lebar] (tetap di atas y=140 supaya tidak menabrak gelembung MULAI), bot [x%,y dari dasar,aset,lebar], lm = landmark (lebar <=104), sm = serakan kecil */
const PMH={1:{"bush-a":0.46,"bush-b":0.519,"bush-flower":0.62,"flower":0.933,"rock-small":0.757,"rocks":0.647,"sign":0.968,"tree":0.896,"tuft-a":0.625,"tuft-b":0.625},2:{"awan":0.55,"bintang-laut":0.893,"karang":0.525,"kerang":0.714,"mercusuar":0.974,"ombak-a":0.236,"ombak-b":0.26,"ombak-c":0.26,"palem":1.005,"papan":0.861,"pasir":0.412,"perahu":0.95,"semak-gelap":0.533,"semak-terang":0.487},3:{"asteroid-b":0.933,"awan-a":0.45,"bulan":0.978,"galaksi":0.764,"kilau-a":1.036,"kilau-b":1.05,"komet":0.833,"observatorium":1.117,"planet-biru":1.0,"roket":1.129,"satelit":1.108,"saturnus":0.681},4:{"awan":0.487,"bukit":0.327,"daun-a":0.984,"daun-b":1.017,"daun-c":0.931,"gunung":0.425,"jembatan-kolam":0.57,"kuil":1.035,"pohon":0.943,"semak-a":0.435,"semak-c":0.594,"torii":0.859},5:{"awan":0.473,"batu-a":0.533,"batu-c":0.521,"batu-kecil":0.524,"dataran":0.477,"genangan-a":0.429,"gunung-api":1.142,"kolam-lava":0.373,"kristal":0.913,"mesa":0.671,"pagar-b":0.557,"pegunungan":0.318,"semak-a":0.606,"semak-b":0.604},6:{"air-terjun":0.805,"awan-a":0.529,"awan-b":0.544,"balok":0.591,"bukit-kecil":0.708,"gunung":0.444,"iglu":0.66,"kepingan":1.1,"kolam":0.555,"kristal-a":0.95,"kristal-b":1.069,"pinus-a":1.427,"pinus-b":1.409}};
const PM_W=300;   /* lebar acuan (px) untuk uji tabrakan dekor; HP 320px+ aman */
const PMSP=(()=>{const a=[];for(let x=-70;x<=70;x+=10)for(let y=-70;y<=70;y+=10)a.push([x,y]);return a.sort((p,q)=>p[0]*p[0]+p[1]*p[1]-q[0]*q[0]-q[1]*q[1])})();
const PMW={
  1:{dir:"",top:[[14,100,"tree",118],[86,70,"tree",100],[54,40,"bush-b",70]],
    bot:[[10,-112,"tree",112],[88,-92,"bush-b",82],[26,-52,"sign",88],[60,-30,"bush-flower",84]],
    lm:[["tree",100],["bush-a",84],["tree",100],["rocks",72],["bush-flower",84]],sm:[["tuft-a",30],["tuft-b",30],["flower",24],["rock-small",30],["bush-b",70],["rocks",72],["bush-a",84],["bush-flower",84]]},
  2:{top:[[88,100,"mercusuar",86],[30,34,"awan",70],[74,22,"awan",56],[14,112,"palem@pulau",110,80]],
    bot:[[11,-110,"palem@pulau",124,92],[36,-40,"perahu",78],[82,-78,"papan",84],[90,-120,"karang",74]],
    lm:[["palem@pulau",100,74],["perahu",78],["palem@pulau",100,74],["karang",72]],sm:[["ombak-a",56],["ombak-b",52],["ombak-c",52],["karang",64],["bintang-laut@pulau",78,28],["kerang@pulau",78,28],["semak-terang@pulau",90,58],["perahu",64]]},
  3:{top:[[85,100,"observatorium",100],[16,60,"saturnus",64],[24,28,"awan-a",104],[70,34,"awan-a",90]],
    bot:[[21,-108,"roket",116],[85,-98,"galaksi",96],[50,-34,"awan-a",120]],
    lm:[["satelit",100],["observatorium",100],["roket",100]],sm:[["planet-biru",40],["bulan",38],["asteroid-b",34],["kilau-a",24],["kilau-b",16],["kilau-a",20],["saturnus",58],["komet",58],["-asteroid-b",26],["kilau-b",14]]},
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
  const N=items.length,RH=120,TOP=210,BOT=150,HB=TOP+N*RH+BOT,H=HB+20;
  /* titik tengah tiap simpul: bergantian kiri-kanan (24-76% lebar), y makin kecil ke atas */
  const pts=items.map((_,i)=>[Math.min(76,Math.max(24,50+26*Math.sin(i*.86+.4))),TOP+i*RH+RH/2]);
  const qx=pts[N-1][0]>50?36:64;   /* ikon Kuis Jilid: sisi berlawanan level terakhir */
  /* jalan: spline Catmull-Rom -> kurva Bezier SVG (2 <path> saja: tepi + isi; x dalam % lebar, y dalam px). rdp = titik sampel jalan untuk uji tabrakan dekor */
  const cr=(a,b,c,d,u)=>.5*(2*b+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u),rdp=[];let rp="";
  for(let i=1;i<N;i++){const p0=pts[Math.max(i-2,0)],p1=pts[i-1],p2=pts[i],p3=pts[Math.min(i+1,N-1)],
    len=Math.hypot((p2[0]-p1[0])*3.8,p2[1]-p1[1])*1.15,k=Math.max(8,Math.ceil(len/7)),f=(v,m)=>v.toFixed(m);
    if(i===1)rp+=`M${f(p1[0],2)} ${f(p1[1],1)}`;
    rp+=`C${f(p1[0]+(p2[0]-p0[0])/6,2)} ${f(p1[1]+(p2[1]-p0[1])/6,1)} ${f(p2[0]-(p3[0]-p1[0])/6,2)} ${f(p2[1]-(p3[1]-p1[1])/6,1)} ${f(p2[0],2)} ${f(p2[1],1)}`;
    for(let q=i===1?0:1;q<=k;q++){const u=q/k;rdp.push([cr(p0[0],p1[0],p2[0],p3[0],u),cr(p0[1],p1[1],p2[1],p3[1],u)])}}
  const rd=`<svg class="pmr" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="pmro" d="${rp}"/><path class="pmrf" d="${rp}"/></svg>`;
  /* dekor SEMUA dunia (Iqro 1-6): penempatan TANPA tumpukan. Tiap aset diuji tabrakan (lebar acuan PM_W px; di layar lebih lebar jarak hanya makin longgar)
     terhadap simpul, gelembung MULAI, maskot, jalan, ikon kuis, tepi peta, dan aset yang sudah terpasang; bila tidak muat digeser, bila tetap tidak muat dilewati.
     Isi tiap dunia ada di PMW: aset utama di atas dulu, landmark tiap 5 level di sisi seberang simpul, hiasan bawah, lalu serakan kecil di tepi. */
  const W=PMW[j],R=PMH[j],PW=PM_W,dir=W.dir==null?"jilid"+j+"/":W.dir,blk=[],put=[];
  let deco="";
  pts.forEach(([x,y],i)=>{const X=x*PW/100,it=items[i];
    if(it.m)blk.push({l:X-36,r:X+36,t:y-78,b:y+40});
    else{blk.push({l:X-46,r:X+46,t:y-(it.p===cur?86:60),b:y+52});
      if(it.p===cur){const mx=(x>50?x-27:x+27)*PW/100;blk.push({l:mx-36,r:mx+36,t:y-40,b:y+40})}}});
  rdp.forEach(([x,y],k)=>{if(k%3===0){const X=x*PW/100;blk.push({l:X-25,r:X+25,t:y-25,b:y+25})}});
  {const X=qx*PW/100,Y=HB-BOT+8;blk.push({l:X-46,r:X+46,t:Y-60,b:Y+56})}
  const hit=(a,b,g)=>a.l<b.r+g&&a.r+g>b.l&&a.t<b.b+g&&a.b+g>b.t;
  /* spr: html + jejak (l,r,t,b relatif ke titik tengah). "-nama" dibalik; "nama@pulau" = hiasan di atas pulau pasir (jejaknya gabungan keduanya) */
  const spr=([n0,w,fw])=>{let n=n0,fl=0,isl=0;if(n[0]==="-"){fl=1;n=n.slice(1)}if(n.slice(-6)==="@pulau"){isl=1;n=n.slice(0,-6)}
    if(isl){const h=Math.round(w*R.pasir),ih=Math.round(fw*R[n]),hw=Math.max(w,fw)/2;
      return{html:`<span style="position:relative;display:block;width:${w}px">${pmImg(dir+"pasir",w,h,1)}<span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-64%)">${pmImg(dir+n,fw,ih,1)}</span></span>`,l:-hw,r:hw,t:Math.min(-h/2,-.64*ih),b:Math.max(h/2,.36*ih)}}
    const h=Math.round(w*R[n]),im=pmImg(dir+n,w,h,1);
    return{html:fl?`<span style="display:block;transform:scaleX(-1)">${im}</span>`:im,l:-w/2,r:w/2,t:-h/2,b:h/2}};
  const place=(it,gen)=>{const s=spr(it);
    for(const[cx0,cy0]of gen(s)){const cx=Math.round(cx0),cy=Math.round(cy0),b={l:cx+s.l,r:cx+s.r,t:cy+s.t,b:cy+s.b};
      if(b.l<10||b.r>PW-10||b.t<10||b.b>H-10||blk.some(o=>hit(b,o,4))||put.some(o=>hit(b,o,8)))continue;
      put.push(b);deco+=`<span class="pmdec" data-fp="${[s.l,s.t,s.r,s.b].map(v=>v.toFixed(1)).join(",")}" style="left:${(cx/PW*100).toFixed(2)}%;top:${cy}px">${s.html}</span>`;return 1}return 0};
  const near=(x,y)=>()=>PMSP.map(([dx,dy])=>[x*PW/100+dx,y+dy]);                                       /* sekitar posisi yang diinginkan */
  const edge=(pref,y,dys)=>s=>{const c=[];for(const dy of dys)for(const sd of[pref,-pref])for(let k=0;k<14;k++)c.push([sd<0?10-s.l+k*8:PW-10-s.r-k*8,y+dy]);return c};  /* menempel tepi, sisi pilihan dulu */
  W.top.forEach(([x,y,n,w,fw])=>place([n,w,fw],near(x,y)));
  pts.forEach(([x,y],i)=>{if(i%5===2&&i>0&&i<N-2)place(W.lm[Math.floor(i/5)%W.lm.length],edge(x>50?-1:1,y,[0,-14,14,-28,28,-42,42,-56,56,-70,70,-84,84]))});
  W.bot.forEach(([x,dy,n,w,fw])=>place([n,w,fw],near(x,H+dy)));
  pts.forEach(([x,y],i)=>{if(i%5!==2&&i<N-1)place(W.sm[i%W.sm.length],edge(x>50?-1:1,y,[0,-12,12,-24,24,-36,36]))});
  const nodes=pts.map(([x,y],i)=>{const it=items[i],X=x.toFixed(2)+"%",Y=y.toFixed(1)+"px";
    if(it.m){const st=chState(j,it.m);return `<button data-act="pmchest" data-m="${it.m}" class="pmc ${st}" style="left:${X};top:${Y}" aria-label="Peti hadiah setelah level ${it.m}">${st==="op"?ic("check","w-7 h-7"):`<img src="src/assets/img/ui/gift.webp" alt="" class="w-10 h-10 object-contain" draggable="false">`}${st==="rd"?'<span class="pmb">BUKA</span>':""}</button>`}
    const p=it.p,op=pgOpen(j,p),s=pmQ(j,p),dn=qOk("p"+j+"-"+p),c=p===cur&&op&&!dn,k=!op?"lk":dn?"dn":c?"cur":"op";
    const stars=`<span class="pmst" aria-hidden="true">${[1,2,3].map(q=>pmImg(q<=s?"star-on":"star-off",15)).join("")}</span>`;
    return `<button data-act="pmnode" data-p="${p}" class="pmn ${k}" style="left:${X};top:${Y}" aria-label="Halaman ${p}${s?", "+s+" bintang":""}${k==="lk"?", terkunci":""}">${k==="lk"?`<span class="pmlk">${pmImg("lock",18)}</span>`:""}<b class="pmnum">${p}</b>${stars}${c?'<span class="pmb">MULAI</span>':""}</button>${c?`<div class="pmm" style="left:${x>50?(x-27).toFixed(1):(x+27).toFixed(1)}%;top:${y.toFixed(1)}px">${rxImg("bintang","w-14")}</div>`:""}`}).join("");
  /* ikon Kuis Jilid: terpisah dari jalan & angka level, di ujung atas peta (sisi berlawanan level terakhir) */
  const qk=iqQZ["j"+j],qsr=Math.min(3,(qk||{}).s||0),qlk=lockOn&&!jqOpen(j);
  const quiz=`<button data-act="qzjilid" class="pmq ${qlk?"lk":qk?"dn":"op"}" style="left:${qx}%;top:${HB-BOT+8}px" aria-label="Kuis Jilid ${j}${qk?", "+qsr+" bintang":""}${qlk?", terkunci":""}">${qlk?`<span class="pmlk">${pmImg("lock",18)}</span>`:""}${ic("trophy","w-8 h-8")}<span class="pmst pmq-l">${qk?[1,2,3].map(q=>pmImg(q<=qsr?"star-on":"star-off",15)).join(""):"KUIS"}</span></button>`;
  return `<div class="pm pw pmv${j===3?" pmgx":j===4?" pmmp":j===5?" pmvk":j===6?" pmic":""}" style="--pe:${t.pe};--pf:${t.pf};--ga:${t.a};--gb:${t.b}${t.nb?`;--nb:${t.nb};--nbd:${t.nbd};--nn:${t.nn};--nr:${t.nr};--bb:${t.bb};--sh:${t.sh}`:""};height:${H}px">${rd}${deco}${nodes}${quiz}</div>`;
}
/* gulir ke level saat ini (dipanggil router, pemilih jilid, dan tombol melayang "Lanjut"); sm=true => halus */
function pmScroll(sm){const el=document.querySelector(".pmn.cur");if(el&&el.scrollIntoView)el.scrollIntoView({block:"center",behavior:sm&&!matchMedia("(prefers-reduced-motion:reduce)").matches?"smooth":"auto"});setTimeout(pmGoUpd,sm?500:80)}
/* tombol melayang "Lanjut": sembunyi saat level saat ini sudah terlihat; panah naik/turun sesuai arah level */
function pmGoUpd(){const b=document.getElementById("pmgo"),el=document.querySelector(".pmn.cur");if(!b)return;if(!el){b.classList.add("pmgo-off");return}
  const r=el.getBoundingClientRect(),vis=r.top>80&&r.bottom<innerHeight-110;b.classList.toggle("pmgo-off",vis);b.dataset.dir=r.top<=80?"up":"down"}
if(!window.__pmGo){window.__pmGo=1;addEventListener("scroll",pmGoUpd,{passive:true});addEventListener("resize",pmGoUpd)}
