/* Peta belajar per jilid ("dunia"): level 1 di BAWAH, jalur berkelok naik ke atas. Status mengikuti kunci level (lock.js):
   terkunci / terbuka / saat ini (MULAI) / lulus (bintang). Jilid 1 = dunia hutan-rerumputan; jilid lain memakai warna jilidnya (CVH). */
const pmQ=(j,p)=>(iqQZ["p"+j+"-"+p]||{}).s||0;
const pmCur=j=>{const n=JL[j].n;for(let p=1;p<=n;p++)if(pgOpen(j,p)&&!qOk("p"+j+"-"+p))return p;return n};
/* ===== Tema dunia: 1 alam, 2 gurun, 3 bawah laut, 4 langit, 5 hutan, 6 pegunungan =====
   Tiap dunia: a (atas), b (bawah), pe/pf (tepi/isi jalur), bt (dasar SVG 100x40), d (4 hiasan SVG kecil). */
const _s=(w,h,b)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`;
const _pine=(c1,c2,cap)=>_s(40,62,`<rect x="18" y="46" width="5" height="14" fill="#6B4A2F"/><path d="M20 2L34 24H6z" fill="${c1}"/><path d="M20 14L37 38H3z" fill="${c2}"/><path d="M20 26L39 52H1z" fill="${c1}"/>${cap?'<path d="M20 2L26 12H14z" fill="#fff"/>':""}`);
const _mush=()=>_s(28,28,'<rect x="11" y="14" width="7" height="12" rx="3" fill="#FFF1D6"/><path d="M2 16a12 12 0 0 1 24 0z" fill="#E8564A"/><circle cx="9" cy="11" r="2" fill="#fff"/><circle cx="17" cy="9" r="2.2" fill="#fff"/>');
const _rock=c=>_s(44,28,`<path d="M3 26L10 8L24 3L38 12L42 26z" fill="${c}"/><path d="M10 8L24 3V26H3z" fill="#fff" opacity=".28"/>`);
const _cloud=o=>_s(64,34,`<g fill="#fff" opacity="${o}"><circle cx="20" cy="22" r="12"/><circle cx="34" cy="16" r="15"/><circle cx="48" cy="23" r="11"/><rect x="12" y="22" width="44" height="12" rx="6"/></g>`);
const _im=(n,w)=>`<img src="${IMG}${n}.webp" width="${w}" alt="" draggable="false" decoding="async">`;
const PMW={
1:{a:"#94DD70",b:"#82D060",pe:"#4C9A3A",pf:"#FBEBC4",img:1,
 bt:'<path d="M0 14Q12 4 25 12T50 12T75 12T100 10V40H0z" fill="#59C7F2"/><path d="M0 24Q14 16 28 23T56 23T84 22T100 21V40H0z" fill="#2FA8E6"/>',
 d:[(s)=>s%2?_im("bush-a",96):_im("bush-b",78),
  ()=>_im("bush-flower",92),
  (s)=>s%2?_im("rocks",78):_im("rock-small",34),
  (s)=>s%3===0?_im("flower",26):_im("tuft-"+(s%3===1?"a":"b"),32)]},
2:{a:"#FCE7B0",b:"#F0B565",pe:"#D9A75E",pf:"#FFF3D6",
 bt:'<path d="M0 22Q20 8 40 20T80 18T100 14V40H0z" fill="#E9B866"/><path d="M0 30Q25 20 50 28T100 24V40H0z" fill="#D99A4A"/>',
 d:[()=>_s(34,56,'<rect x="12" y="4" width="10" height="50" rx="5" fill="#4E9F4A"/><path d="M12 30H6a4 4 0 0 1-4-4V18M22 36h6a4 4 0 0 0 4-4V24" stroke="#4E9F4A" stroke-width="7" fill="none" stroke-linecap="round"/>'),
  ()=>_s(36,32,'<ellipse cx="18" cy="20" rx="14" ry="11" fill="#5DAA52"/><path d="M12 12v16M18 10v18M24 12v16" stroke="#3E8A3E" stroke-width="1.5"/><circle cx="18" cy="8" r="4" fill="#FF7EB6"/>'),
  ()=>_rock("#B8956A"),
  ()=>_s(40,26,'<path d="M4 24L14 8M14 24L22 4M22 24L34 10M30 24L38 14M8 24L4 14" stroke="#9C7040" stroke-width="3" stroke-linecap="round"/>')]},
3:{a:"#8FE4F3",b:"#1F7CC1",pe:"#D8B77A",pf:"#FFF0C9",
 bt:'<path d="M0 20Q25 10 50 18T100 14V40H0z" fill="#F2D79A"/><path d="M0 30Q30 22 60 30T100 27V40H0z" fill="#E3BE78"/><circle cx="20" cy="30" r="1.6" fill="#fff" opacity=".7"/><circle cx="64" cy="34" r="1.4" fill="#fff" opacity=".7"/>',
 d:[(s)=>_s(40,48,`<path d="M20 46V24M20 34L9 22M20 28L31 14M9 22V12M31 14V6" stroke="${s%2?"#FF7A8A":"#FF9F43"}" stroke-width="6" stroke-linecap="round" fill="none"/>`),
  ()=>_s(24,56,'<path d="M10 54C2 44 18 40 10 30S18 14 10 4M18 54C12 46 24 42 18 34" stroke="#2E9E5B" stroke-width="5" fill="none" stroke-linecap="round"/>'),
  ()=>_s(40,30,'<path d="M4 26a16 16 0 0 1 32 0z" fill="#FFC1A1"/><path d="M20 26V12M12 26L8 15M28 26L32 15" stroke="#FF9F7A" stroke-width="2"/>'),
  (s)=>_s(42,24,`<ellipse cx="18" cy="12" rx="14" ry="9" fill="${s%2?"#FFB72B":"#FF7A8A"}"/><path d="M30 12L40 4V20z" fill="#FF9F1C"/><circle cx="10" cy="10" r="2" fill="#1E3A2B"/>`)]},
4:{a:"#4C9DE6",b:"#CFEBFF",pe:"#BFE0F5",pf:"#FFFFFF",
 bt:'<path d="M0 20Q10 6 22 16Q32 2 46 14Q60 0 74 14Q88 4 100 16V40H0z" fill="#fff"/><path d="M0 30Q20 22 40 30T100 28V40H0z" fill="#E6F4FF"/>',
 d:[()=>_cloud(1),()=>_cloud(.7),()=>_s(30,30,'<path d="M15 2l4 9 10 1-7.500 6.500 2.500 10L15 23l-9 5.500 2.500-10L1 12l10-1z" fill="#FFD54A"/>'),
  ()=>_s(30,52,'<ellipse cx="15" cy="16" rx="12" ry="14" fill="#FF6B6B"/><path d="M15 30v20" stroke="#fff" stroke-width="1.5"/><rect x="11" y="44" width="8" height="6" rx="2" fill="#8B5E3C"/>')]},
5:{a:"#9BD58A",b:"#2F8450",pe:"#A88955",pf:"#EBD8A8",
 bt:'<path d="M0 16Q25 6 50 14T100 10V40H0z" fill="#3C8C55"/><path d="M0 28Q30 20 60 28T100 24V40H0z" fill="#2B6E43"/>',
 d:[()=>_pine("#2F7D4A","#2A7044"),()=>_pine("#3E9A5C","#34874E"),()=>_s(50,30,'<ellipse cx="25" cy="20" rx="24" ry="10" fill="#23603A"/><circle cx="16" cy="14" r="10" fill="#2F7D4A"/><circle cx="32" cy="12" r="11" fill="#23603A"/>'),_mush]},
6:{a:"#E5EEF8",b:"#8EA2BD",pe:"#A9B7C9",pf:"#F3F6FA",
 bt:'<path d="M0 18Q25 6 50 16T100 12V40H0z" fill="#F4F8FC"/><path d="M0 30Q30 22 60 30T100 26V40H0z" fill="#DCE6F1"/>',
 d:[()=>_s(70,56,'<path d="M2 54L28 8L40 28L48 18L68 54z" fill="#8C9DB5"/><path d="M28 8L20 22L28 18L34 24L40 28z" fill="#fff"/>'),
  ()=>_s(44,36,'<path d="M2 34L18 6L28 22L34 14L42 34z" fill="#9FB0C8"/><path d="M18 6L12 16L18 13L23 17L28 22z" fill="#fff"/>'),
  ()=>_rock("#8C9DB5"),()=>_pine("#2F7D4A","#2A7044",1)]}
};
/* tekstur rumput peta (src/assets/img/iqro-map/textures) */
const IMG="src/assets/img/iqro-map/";
/* ===== Peta gambar per jilid (jalan sudah digambar di gambar). Titik level dihitung sepanjang garis tengah jalan.
   PETA_IMG: gambar peta; PETA_AR: tinggi/lebar gambar; PETA_PTS: garis tengah jalan (% lebar/tinggi, dari bawah ke atas). ===== */
const PETA_IMG={1:"src/assets/img/iqro-map/jilid1/peta-jilid1.webp",2:"src/assets/img/iqro-map/jilid2/peta-jilid2.webp"};
const PETA_AR={1:1868/842,2:1870/841};
const PETA_PTS={1:"45.13,99.46 44.89,98.87 43.89,98.43 42.90,97.98 41.90,97.53 40.91,97.08 39.91,96.63 38.92,96.18 37.92,95.73 36.92,95.28 35.93,94.83 35.51,94.28 35.51,93.64 35.51,93.01 35.51,92.37 35.51,91.74 35.51,91.10 35.51,90.47 35.51,89.83 35.51,89.20 36.15,88.68 37.15,88.23 38.14,87.79 39.14,87.34 40.13,86.89 41.13,86.44 42.13,85.99 43.12,85.54 44.12,85.09 45.11,84.64 46.11,84.19 47.24,83.90 48.55,83.78 49.79,83.61 51.02,83.40 52.28,83.24 53.54,83.08 54.58,82.68 55.67,82.33 56.78,82.01 57.99,81.80 59.26,81.64 60.63,81.61 61.87,81.42 63.18,81.32 64.59,81.32 65.66,80.95 66.66,80.50 67.65,80.05 68.65,79.60 69.65,79.15 70.64,78.70 71.64,78.26 72.63,77.81 73.63,77.36 74.62,76.91 75.62,76.46 76.48,75.99 76.48,75.35 76.48,74.72 76.48,74.08 76.48,73.45 76.48,72.81 76.48,72.18 76.48,71.54 75.78,71.04 74.78,70.59 73.78,70.14 72.79,69.69 71.79,69.24 70.80,68.80 69.80,68.35 68.80,67.90 67.81,67.45 66.81,67.00 65.82,66.55 64.61,66.33 63.35,66.17 62.06,66.04 60.78,65.90 59.47,65.79 58.16,65.69 56.85,65.58 55.54,65.47 54.23,65.36 52.90,65.28 51.56,65.20 50.20,65.15 48.89,65.04 47.53,64.99 46.18,64.94 44.87,64.83 43.53,64.75 42.29,64.56 40.98,64.45 39.63,64.40 38.27,64.35 36.96,64.24 35.65,64.13 34.47,63.88 33.48,63.43 32.48,62.98 31.48,62.53 30.49,62.08 29.49,61.63 28.50,61.19 27.50,60.74 26.50,60.29 25.77,59.79 25.77,59.15 25.77,58.52 25.77,57.88 25.77,57.25 25.77,56.61 26.30,56.08 27.30,55.63 28.29,55.18 29.29,54.73 30.28,54.28 31.28,53.83 32.28,53.39 33.27,52.94 34.27,52.49 35.36,52.14 36.67,52.03 37.93,51.87 39.19,51.71 40.45,51.55 41.81,51.50 43.12,51.39 44.36,51.21 45.59,51.02 46.80,50.80 47.87,50.43 48.98,50.11 50.19,49.89 51.50,49.79 52.76,49.63 54.03,49.47 55.43,49.46 56.84,49.46 58.25,49.46 59.40,49.19 60.40,48.74 61.39,48.29 62.39,47.84 63.39,47.39 64.38,46.94 65.38,46.49 66.37,46.05 67.10,45.55 67.10,44.91 67.10,44.28 67.10,43.64 67.10,43.01 67.10,42.37 66.49,41.85 65.49,41.40 64.49,40.95 63.50,40.51 62.50,40.06 61.51,39.61 60.51,39.16 59.51,38.71 58.41,38.37 57.19,38.17 55.93,38.01 54.63,37.90 53.35,37.75 52.05,37.63 50.74,37.53 49.43,37.42 48.12,37.31 46.86,37.15 45.65,36.94 44.34,36.83 43.03,36.72 41.72,36.62 40.31,36.62 38.90,36.62 37.50,36.62 36.19,36.51 34.88,36.40 33.61,36.24 32.51,35.91 31.45,35.53 30.32,35.22 29.04,35.09 27.90,34.79 26.91,34.34 25.91,33.90 24.92,33.45 23.92,33.00 22.92,32.55 21.93,32.10 21.73,31.50 21.73,30.87 21.73,30.23 21.73,29.60 22.07,29.02 23.06,28.58 24.06,28.13 25.06,27.68 26.05,27.23 27.05,26.78 28.05,26.34 29.28,26.15 30.52,25.96 31.73,25.75 33.00,25.59 34.31,25.48 35.57,25.32 36.88,25.21 38.19,25.11 39.50,25.00 40.81,24.89 42.12,24.79 43.48,24.73 44.79,24.63 46.14,24.57 47.50,24.52 48.86,24.46 50.22,24.41 51.58,24.36 52.94,24.30 54.30,24.25 55.71,24.25 57.07,24.20 58.43,24.14 59.74,24.04 61.10,23.98 62.41,23.88 63.76,23.82 65.04,23.68 66.34,23.55 67.42,23.20 68.41,22.75 69.41,22.30 70.31,21.83 70.31,21.20",2:"29.25,92.14 29.45,91.57 30.08,91.07 30.32,90.51 30.32,89.90 30.93,89.40 31.89,88.97 32.85,88.54 33.81,88.11 34.77,87.68 35.73,87.25 36.69,86.82 37.65,86.38 38.61,85.95 39.57,85.52 40.52,85.09 41.48,84.66 42.51,84.30 43.47,83.87 44.43,83.44 45.47,83.10 46.52,82.77 47.64,82.51 48.85,82.35 50.06,82.19 51.32,82.09 52.63,82.03 53.88,81.93 55.05,81.71 56.18,81.47 57.17,81.08 58.13,80.65 59.14,80.27 60.19,79.94 61.31,79.68 62.42,79.41 63.38,78.98 64.34,78.55 65.30,78.12 66.26,77.69 67.22,77.26 68.17,76.83 69.13,76.40 70.09,75.96 71.05,75.53 72.01,75.10 72.77,74.63 72.77,74.02 72.77,73.41 72.77,72.80 72.77,72.19 72.77,71.58 72.77,70.97 72.77,70.36 72.72,69.76 71.76,69.33 70.80,68.90 69.84,68.47 68.88,68.04 67.92,67.61 66.97,67.18 66.01,66.74 65.05,66.31 64.09,65.88 63.13,65.45 62.17,65.02 61.21,64.59 60.18,64.23 59.03,64.01 57.77,63.90 56.57,63.74 55.41,63.53 54.30,63.26 53.04,63.16 51.78,63.05 50.57,62.89 49.36,62.73 48.12,62.60 46.80,62.57 45.68,62.31 44.58,62.03 43.37,61.87 42.14,61.73 40.81,61.71 39.45,61.71 38.09,61.71 36.74,61.71 35.38,61.71 34.12,61.60 32.89,61.47 31.72,61.27 30.60,61.02 29.59,60.63 28.63,60.20 27.67,59.77 26.72,59.34 25.76,58.91 24.80,58.48 23.84,58.05 22.88,57.62 22.12,57.15 22.12,56.54 22.12,55.93 22.12,55.32 22.12,54.71 22.12,54.10 22.77,53.61 23.73,53.18 24.69,52.75 25.65,52.32 26.61,51.89 27.56,51.45 28.52,51.02 29.48,50.59 30.58,50.31 31.75,50.11 32.96,49.95 34.17,49.79 35.42,49.68 36.68,49.57 37.99,49.52 39.10,49.25 40.24,49.02 41.46,48.88 42.72,48.77 44.08,48.77 45.43,48.77 46.79,48.77 48.15,48.77 49.50,48.77 50.76,48.67 51.97,48.50 53.18,48.34 54.39,48.18 55.55,47.97 56.64,47.68 57.60,47.25 58.56,46.82 59.52,46.39 60.47,45.96 61.43,45.53 62.39,45.09 63.35,44.66 63.85,44.15 63.85,43.54 63.85,42.93 63.85,42.32 63.85,41.71 63.39,41.18 62.43,40.75 61.47,40.32 60.52,39.89 59.56,39.46 58.60,39.03 57.64,38.60 56.68,38.16 55.72,37.73 54.52,37.57 53.31,37.40 52.12,37.22 50.97,37.01 49.71,36.90 48.61,36.62 47.54,36.31 46.33,36.15 45.02,36.10 43.67,36.10 42.31,36.10 40.95,36.10 39.60,36.10 38.25,36.08 37.03,35.94 35.78,35.83 34.52,35.72 33.23,35.64 32.15,35.35 31.04,35.08 29.91,34.84 28.67,34.71 27.37,34.65 26.01,34.65 24.82,34.48 23.86,34.04 22.90,33.61 21.94,33.18 20.98,32.75 20.02,32.32 19.06,31.89 18.31,31.42 18.31,30.81 18.31,30.20 18.31,29.59 18.31,28.98 18.94,28.49 19.90,28.05 20.86,27.62 21.82,27.19 22.78,26.76 23.74,26.33 24.73,25.94 25.89,25.72 27.07,25.53 28.10,25.17 29.22,24.92 30.53,24.87 31.88,24.87 33.24,24.87 34.50,24.76 35.80,24.70 37.11,24.65 38.45,24.63 39.68,24.49 40.98,24.44 42.34,24.44 43.69,24.44 45.05,24.44 46.36,24.39 47.66,24.33 49.02,24.33 50.38,24.33 51.73,24.33 53.09,24.33 54.45,24.33 55.80,24.33 57.16,24.33 58.51,24.33 59.87,24.33 61.23,24.33 62.53,24.28 63.84,24.22 65.10,24.12 66.28,23.93 67.56,23.85 68.59,23.49 69.54,23.06 70.50,22.62 71.46,22.19 72.42,21.76 73.25,21.31 73.25,20.70"};
function pathMapImg(j){
  const n=JL[j].n,cur=pmCur(j),ch=chList(j),items=[];
  for(let p=1;p<=n;p++){items.push({p});if(ch.includes(p))items.push({m:p})}
  const road=PETA_PTS[j].split(" ").map(s=>s.split(",").map(Number)),AR=PETA_AR[j];
  const cum=[0];for(let i=1;i<road.length;i++){const dx=road[i][0]-road[i-1][0],dy=(road[i][1]-road[i-1][1])*AR;cum.push(cum[i-1]+Math.hypot(dx,dy))}
  const total=cum[cum.length-1];
  const at=f=>{const d=f*total;let i=1;while(i<cum.length-1&&cum[i]<d)i++;const span=(cum[i]-cum[i-1])||1,u=(d-cum[i-1])/span;return [road[i-1][0]+(road[i][0]-road[i-1][0])*u,road[i-1][1]+(road[i][1]-road[i-1][1])*u]};
  const N=items.length,F0=.035,F1=.965,RW=390,RHH=RW*AR,BW=48,BH=BW*220/260*.9;
  /* posisi dasar: bergantian kiri-kanan jalan, lalu geser tipis supaya gelembung tidak saling menimpa (lebar acuan 390px) */
  const pos=items.map((_,i)=>{const [px,py]=at(F0+(F1-F0)*i/(N-1));return [Math.min(RW*.88,Math.max(RW*.12,(px+(i%2?18:-18))*RW/100)),py*RHH/100]});
  for(let it=0;it<80;it++){let mv=0;
    for(let a=0;a<N;a++)for(let b=a+1;b<N;b++){const dx=pos[b][0]-pos[a][0],dy=pos[b][1]-pos[a][1],ox=BW*.95-Math.abs(dx),oy=BH-Math.abs(dy);
      if(ox>0&&oy>0){mv=1;if(ox<oy){const g=dx>=0?1:-1;pos[a][0]-=g*ox/2;pos[b][0]+=g*ox/2}else{const g=dy>=0?1:-1;pos[a][1]-=g*oy/2;pos[b][1]+=g*oy/2}}}
    pos.forEach(q=>{q[0]=Math.min(RW-BW/2,Math.max(BW/2,q[0]))});if(!mv)break}
  const nodes=items.map((it,i)=>{const x=pos[i][0]/RW*100,y=pos[i][1]/RHH*100,X=x.toFixed(2)+"%",Y=y.toFixed(2)+"%";
    if(it.m){const st=chState(j,it.m);return `<button data-act="pmchest" data-m="${it.m}" class="pmc ${st}" style="left:${X};top:${Y}" aria-label="Peti hadiah setelah level ${it.m}">${st==="op"?ic("check","w-7 h-7"):fe("wrapped-gift","w-9 h-9")}${st==="rd"?'<span class="pmb">BUKA</span>':""}</button>`}
    const p=it.p,op=pgOpen(j,p),s=pmQ(j,p),dn=qOk("p"+j+"-"+p),c=p===cur&&op&&!dn,k=!op?"lk":dn?"dn":c?"cur":"op";
    /* sprite gelembung: hijau (selesai), abu (terbuka), abu+gembok (terkunci). Bintang: kuning menimpa abu (terbuka), abu menimpa kuning (selesai <3 bintang) */
    const bub=k==="dn"?"bubble-dn":k==="lk"?"bubble-lk":"bubble-op",SX=[28,52,76];
    const ov=k==="lk"?"":[0,1,2].map(q=>k==="dn"?(q<s?"":"star-off"):(q<s?"star-on":"")).map((n,q)=>n?`<img class="pmss" src="${IMG}ui/${n}.webp" alt="" style="left:${SX[q]}%">`:"").join("");
    return `<button data-act="pmnode" data-p="${p}" class="pmn pmsp ${k}" style="left:${X};top:${Y}" aria-label="Halaman ${p}${s?", "+s+" bintang":""}"><img class="pmbub" src="${IMG}ui/${bub}.webp" alt="" draggable="false">${ov}<b class="pmnum">${p}</b>${c?'<span class="pmb">MULAI</span>':""}</button>${c?`<div class="pmm" style="left:${x>50?x-32:x+17}%;top:calc(${Y} - 36px)">${mas("w-16","semangat")}</div>`:""}`}).join("");
  return `<div class="pm pw pmj1" style="position:relative;height:auto;aspect-ratio:${1/AR};margin:6px 0 24px"><img src="${PETA_IMG[j]}" alt="" draggable="false" decoding="async" style="position:absolute;inset:0;width:100%;height:100%">${nodes}</div>`;
}
function pathMap(j){
  if(PETA_PTS[j])return pathMapImg(j);
  const n=JL[j].n,h=CVH[j-1],cur=pmCur(j),RH=104,TOP=44,BOT=120,t=PMW[j]||PMW[1],ch=chList(j),items=[];
  for(let p=1;p<=n;p++){items.push({p});if(ch.includes(p))items.push({m:p})}   /* level + peti hadiah tiap CH_EVERY level */
  const N=items.length,H=TOP+N*RH+BOT;
  /* level p (1..n): y makin kecil ke atas */
  /* kelokan alami: dua gelombang beda periode + sedikit acak (seed per jilid), simpul sedikit bergeser; jalan = spline Catmull-Rom */
  let r2=j*104729+7;const rn=()=>(r2=(r2*1103515245+12345)&2147483647)/2147483647,sp=j*3.7;
  const pts=Array.from({length:N},(_,i)=>{const x=50+Math.sin(i*1.05+sp)*19+Math.sin(i*.43+sp*1.9)*9+(rn()-.5)*7;
    return [Math.min(78,Math.max(22,x)),TOP+(N-1-i)*RH+RH/2+(rn()-.5)*12]});
  /* jalan = CSS murni: titik-titik bulat rapat sepanjang kurva (lapis luar = bingkai, lapis dalam = isi). Atur di CSS: --rw lebar, --rb tebal bingkai, --pe/--pf warna */
  const dots=[];
  for(let i=1;i<N;i++){const p0=pts[Math.max(i-2,0)],p1=pts[i-1],p2=pts[i],p3=pts[Math.min(i+1,N-1)],len=Math.hypot((p2[0]-p1[0])*3.6,p2[1]-p1[1])*1.15,k=Math.max(4,Math.ceil(len/14));
    const cr=(a,b,c,d,t)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
    for(let q=i===1?0:1;q<=k;q++){const u=q/k;dots.push(`<i style="left:${cr(p0[0],p1[0],p2[0],p3[0],u).toFixed(2)}%;top:${cr(p0[1],p1[1],p2[1],p3[1],u).toFixed(1)}px"></i>`)}}
  const rd=dots.join("");
  let r=j*7919+13;const rnd=()=>(r=(r*1103515245+12345)&2147483647)/2147483647;
  const deco=pts.map(([x,y],i)=>{let o="";for(let q=0;q<2;q++){const left=(x>50)===(q===0),px=left?3+rnd()*18:79+rnd()*17,py=y+(rnd()-.5)*70,k=Math.floor(rnd()*4);o+=`<span class="pmdec" style="left:${px}%;top:${py}px;transform:translate(-50%,-50%)">${t.d[k](i+q)}</span>`}return o}).join("");
  /* dunia 1: pohon besar di tepi (tiap 6 simpul) + papan buku di dekat level 1 */
  const xtra=t.img?pts.map(([x,y],i)=>i%6===3?`<span class="pmdec" style="left:${x>50?1:99}%;top:${y}px;transform:translate(-50%,-50%)">${_im("tree",128)}</span>`:"").join("")+`<span class="pmdec" style="left:17%;top:${H-62}px;transform:translate(-50%,-50%)">${_im("sign",88)}</span>`:"";
  const nodes=pts.map(([x,y],i)=>{const it=items[i];
    if(it.m){const st=chState(j,it.m);return `<button data-act="pmchest" data-m="${it.m}" class="pmc ${st}" style="left:${x}%;top:${y}px" aria-label="Peti hadiah setelah level ${it.m}">${st==="op"?ic("check","w-7 h-7"):fe("wrapped-gift","w-9 h-9")}${st==="rd"?'<span class="pmb">BUKA</span>':""}</button>`}
    const p=it.p,op=pgOpen(j,p),s=pmQ(j,p),dn=qOk("p"+j+"-"+p),c=p===cur&&op&&!dn,k=!op?"lk":dn?"dn":c?"cur":"op";
    const stars=`<span class="pmst" aria-hidden="true">${[1,2,3].map(n=>_im(n<=s?"star-on":"star-off",14)).join("")}</span>`;
    return `<button data-act="pmnode" data-p="${p}" class="pmn ${k}" style="left:${x}%;top:${y}px" aria-label="Halaman ${p}${s?", "+s+" bintang":""}">${op?`<b class="pmnum">${p}</b>`:`<b class="pmnum">${p}</b><span class="pmlk">${_im("lock",16)}</span>`}${stars}${c?'<span class="pmb">MULAI</span>':""}</button>${c?`<div class="pmm" style="left:${x>50?x-32:x+17}%;top:${y-36}px">${mas("w-16","semangat")}</div>`:""}`}).join("");
    return `<div class="pm pw" style="--h:${h};--pe:${t.pe};--pf:${t.pf};--rw:${t.img?38:22}px;height:${H}px;--grass:url(${IMG}textures/grass-seamless.webp);background:linear-gradient(180deg,${t.a},${t.b})"><div class="pmr"><div class="pmro">${rd}</div><div class="pmrf">${rd}</div></div>${deco}${xtra}${nodes}</div>`;
}
