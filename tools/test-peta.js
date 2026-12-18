/* Uji peta Iqro 4-6: tidak boleh ada aset dekor yang menumpuk (sesama aset, simpul, jalan, maskot, ikon kuis) atau keluar peta.
   Dijalankan di Node tanpa browser: node tools/test-peta.js  (cek lebar layar 300-480px dan 5 posisi level saat ini). */
const fs=require("fs"),vm=require("vm");
const ctx={console,Math,window:{},addEventListener(){},document:{addEventListener(){},querySelector(){},getElementById(){}}};vm.createContext(ctx);
const run=(c)=>vm.runInContext(c,ctx);
run(fs.readFileSync("src/data/iqro.js","utf8"));run("[1,2,3,4,5,6].forEach(j=>{JL[j]={ok:1,n:30}})");
run(`const CH_EVERY=5;const chList=j=>{const n=JL[j]?JL[j].n:0,a=[];for(let m=CH_EVERY;m<n;m+=CH_EVERY)a.push(m);return a};
var __cur=1;const iqQZ={},pgOpen=(j,p)=>p<=__cur,qOk=k=>parseInt(k.split("-")[1])<__cur,chState=()=>"lk",lockOn=true,jqOpen=()=>false,mas=()=>"",ic=()=>"";`);
run(fs.readFileSync("src/components/path-map.js","utf8"));

// ---- uji: ambil dekor + rintangan dari HTML hasil pathMap, cek tabrakan di beberapa lebar layar
const fsx=require("fs"),PMH=JSON.parse(fs.readFileSync("src/components/path-map.js","utf8").match(/const PMH=(\{.*?\});\n/)[1].replace(/([{,])(\d):/g,'$1"$2":'));
function build(j,curP){run("__cur="+curP);return run("pathMap("+j+")")}
function parse(html,j){
  const H=+html.match(/height:(\d+)px"><div class="pmr"/)[1];
  const dec=[...html.matchAll(/<span class="pmdec" style="left:([\d.]+)%;top:(-?\d+)px"><img src="[^"]*jilid\d\/([a-z\-]+)\.webp" width="(\d+)"/g)].map(m=>({x:+m[1],y:+m[2],n:m[3],w:+m[4],h:Math.round(+m[4]*PMH[j][m[3]])}));
  const nodes=[...html.matchAll(/class="pm[nc] ([a-z]+)" style="left:([\d.]+)%;top:([\d.]+)px"/g)].map(m=>({k:m[1],x:+m[2],y:+m[3]}));
  const road=[...html.matchAll(/<i style="left:([\d.]+)%;top:([\d.]+)px"><\/i>/g)].slice(0,html.split('<div class="pmro">')[1].split('</div>')[0].split('<i ').length-1).map(m=>({x:+m[1],y:+m[2]}));
  const mas=[...html.matchAll(/class="pmm" style="left:([\d.]+)%;top:([\d.]+)px"/g)].map(m=>({x:+m[1],y:+m[2]}));
  const q=html.match(/class="pmq [a-z]+" style="left:(\d+)%;top:(\d+)px"/);
  return {H,dec,nodes,road,mas,q:{x:+q[1],y:+q[2]}};
}

const hit=(a,b,g)=>a.l<b.r+g&&a.r+g>b.l&&a.t<b.b+g&&a.b+g>b.t;
let bad=0;
for(const j of [4,5,6])for(const cur of [1,8,15,23,30]){
  const P=parse(build(j,cur),j),sumW={};
  for(const W of [300,320,340,360,390,430,480]){
    const rect=(d)=>({l:d.x*W/100-d.w/2,r:d.x*W/100+d.w/2,t:d.y-d.h/2,b:d.y+d.h/2,n:d.n});
    const D=P.dec.map(rect);
    for(let a=0;a<D.length;a++){
      for(let b=a+1;b<D.length;b++)if(hit(D[a],D[b],0)){bad++;console.log(`TUMPUK j${j} cur${cur} W${W}: ${D[a].n} x ${D[b].n}`)}
      const d=D[a];
      for(const n of P.nodes){const X=n.x*W/100;const r={l:X-40,r:X+40,t:n.y-35,b:n.y+35};if(hit(d,r,0)){bad++;console.log(`NODE j${j} cur${cur} W${W}: ${d.n}`)}}
      for(const r of P.road){const X=r.x*W/100;if(hit(d,{l:X-17,r:X+17,t:r.y-17,b:r.y+17},0)){bad++;console.log(`JALAN j${j} cur${cur} W${W}: ${d.n}`);break}}
      for(const m of P.mas){const X=m.x*W/100;if(hit(d,{l:X-30,r:X+30,t:m.y-30,b:m.y+30},0)){bad++;console.log(`MASKOT j${j} cur${cur} W${W}: ${d.n}`)}}
      const qx=P.q.x*W/100;if(hit(d,{l:qx-35,r:qx+35,t:P.q.y-35,b:P.q.y+35},0)){bad++;console.log(`KUIS j${j} cur${cur} W${W}: ${d.n}`)}
      if(d.l<0||d.r>W||d.t<0||d.b>P.H){bad++;console.log(`KELUAR j${j} cur${cur} W${W}: ${d.n}`)}
    }
  }
  console.log(`j${j} cur${cur}: ${P.dec.length} aset terpasang, tinggi peta ${P.H}px`);
}
console.log(bad?`GAGAL: ${bad} tumpukan`:"LOLOS: tidak ada tumpukan di semua lebar 300-480px");
process.exit(bad?1:0);
