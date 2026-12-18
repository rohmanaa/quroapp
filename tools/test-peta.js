/* Uji peta Iqro 1-6 (Node, tanpa browser): node tools/test-peta.js
   1) rasio tinggi/lebar aset di tabel PMH harus sama dengan ukuran file webp asli, dan semua aset yang dipakai ada;
   2) tidak boleh ada aset dekor yang menumpuk (sesama aset, simpul, jalan, maskot, ikon kuis) atau keluar peta,
      di lebar layar 300-480px dan 5 posisi level saat ini. Jejak tiap aset dibaca dari atribut data-fp hasil render. */
const fs=require("fs"),vm=require("vm");
const SRC=process.env.PMFILE||"src/components/path-map.js";
const ctx={console,Math,window:{},addEventListener(){},document:{addEventListener(){},querySelector(){},getElementById(){}}};vm.createContext(ctx);
const run=c=>vm.runInContext(c,ctx);
run(fs.readFileSync("src/data/iqro.js","utf8"));run("[1,2,3,4,5,6].forEach(j=>{JL[j]={ok:1,n:30}})");
run(`const CH_EVERY=5;const chList=j=>{const n=JL[j]?JL[j].n:0,a=[];for(let m=CH_EVERY;m<n;m+=CH_EVERY)a.push(m);return a};
var __cur=1;const iqQZ={},pgOpen=(j,p)=>p<=__cur,qOk=k=>parseInt(k.split("-")[1])<__cur,chState=()=>"lk",lockOn=true,jqOpen=()=>false,mas=()=>"",ic=()=>"";`);
run(fs.readFileSync(SRC,"utf8"));
const IMG="src/assets/img/iqro-map/";
function webpSize(f){const b=fs.readFileSync(f),t=b.toString("ascii",12,16);
  if(t==="VP8X")return[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
  if(t==="VP8 ")return[b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff];
  if(t==="VP8L"){const v=b.readUInt32LE(21);return[1+(v&0x3fff),1+((v>>14)&0x3fff)]}throw new Error("webp?"+f)}
let bad=0;const fail=m=>{bad++;if(bad<=25)console.log("  GAGAL: "+m)};
/* 1) tabel rasio */
const PMH=run("PMH");
for(const j of[1,2,3,4,5,6]){const d=IMG+(j===1?"":"jilid"+j+"/");
  for(const[n,r]of Object.entries(PMH[j])){const f=d+n+".webp";if(!fs.existsSync(f)){fail(`PMH[${j}].${n}: file tidak ada`);continue}
    const[w,h]=webpSize(f);if(Math.abs(h/w-r)>.002)fail(`PMH[${j}].${n}: rasio ${r} != file ${(h/w).toFixed(3)}`)}}
/* 2) tabrakan */
const hit=(a,b,g)=>a.l<b.r+g&&a.r+g>b.l&&a.t<b.b+g&&a.b+g>b.t;
function parse(html){
  const H=+html.match(/height:(\d+)px"><svg class="pmr"/)[1];
  const dec=html.split('<span class="pmdec"').slice(1).map(c=>{const m=c.match(/^ data-fp="([^"]+)" style="left:([\d.]+)%;top:(-?\d+)px">[\s\S]*?<img src="([^"]+)"/);const[l,t,r,b]=m[1].split(",").map(Number);
    return{x:+m[2],y:+m[3],l,t,r,b,src:m[4]}});
  const nodes=[...html.matchAll(/class="pm[nc] ([a-z]+)" style="left:([\d.]+)%;top:([\d.]+)px"/g)].map(m=>({k:m[1],x:+m[2],y:+m[3]}));
  /* jalan = 1 path SVG (M x y, lalu C x1 y1 x2 y2 x y berulang); dicuplik tiap ~6px untuk uji tabrakan */
  const nums=html.match(/<path class="pmro" d="([^"]+)"/)[1].match(/-?[\d.]+/g).map(Number);
  let px=nums[0],py=nums[1];const road=[{x:px,y:py}];
  for(let k=2;k<nums.length;k+=6){const[x1,y1,x2,y2,x3,y3]=nums.slice(k,k+6);
    for(let t=.05;t<1.0001;t+=.05){const m=1-t;road.push({x:m*m*m*px+3*m*m*t*x1+3*m*t*t*x2+t*t*t*x3,y:m*m*m*py+3*m*m*t*y1+3*m*t*t*y2+t*t*t*y3})}px=x3;py=y3}
  if(html.includes('<i style="left:'))fail("jalan masih memakai titik <i>, harus SVG path");
  const mas=[...html.matchAll(/class="pmm" style="left:([\d.]+)%;top:([\d.]+)px"/g)].map(m=>({x:+m[1],y:+m[2]}));
  const q=html.match(/class="pmq [a-z]+" style="left:(\d+)%;top:(\d+)px"/);
  return{H,dec,nodes,road,mas,q:{x:+q[1],y:+q[2]}}}
for(const j of[1,2,3,4,5,6])for(const cur of[1,8,15,23,30]){
  run("__cur="+cur);const P=parse(run("pathMap("+j+")"));
  for(const e of P.dec)if(!fs.existsSync(e.src.replace(/^src\/assets\/img\/iqro-map\//,IMG)))fail(`j${j}: aset tidak ada ${e.src}`);
  for(const W of[300,320,340,360,390,430,480]){
    const D=P.dec.map(e=>({l:e.x*W/100+e.l,r:e.x*W/100+e.r,t:e.y+e.t,b:e.y+e.b,n:e.src.split("/").pop()}));
    D.forEach((d,a)=>{
      for(let b=a+1;b<D.length;b++)if(hit(d,D[b],0))fail(`TUMPUK j${j} level${cur} W${W}: ${d.n} x ${D[b].n}`);
      for(const n of P.nodes){const X=n.x*W/100;if(hit(d,{l:X-40,r:X+40,t:n.y-35,b:n.y+35},0))fail(`SIMPUL j${j} level${cur} W${W}: ${d.n}`)}
      for(const r of P.road){const X=r.x*W/100;if(hit(d,{l:X-17,r:X+17,t:r.y-17,b:r.y+17},0)){fail(`JALAN j${j} level${cur} W${W}: ${d.n}`);break}}
      for(const m of P.mas){const X=m.x*W/100;if(hit(d,{l:X-30,r:X+30,t:m.y-30,b:m.y+30},0))fail(`MASKOT j${j} level${cur} W${W}: ${d.n}`)}
      const qx=P.q.x*W/100;if(hit(d,{l:qx-35,r:qx+35,t:P.q.y-35,b:P.q.y+35},0))fail(`KUIS j${j} level${cur} W${W}: ${d.n}`);
      if(d.l<0||d.r>W||d.t<0||d.b>P.H)fail(`KELUAR j${j} level${cur} W${W}: ${d.n}`)})}
  if(cur===1)console.log(`j${j}: ${P.dec.length} aset terpasang, tinggi peta ${P.H}px`)}
console.log(bad?`GAGAL: ${bad} masalah`:"LOLOS: peta Iqro 1-6 tanpa tumpukan di lebar 300-480px; rasio aset cocok dengan file");
process.exit(bad?1:0);
