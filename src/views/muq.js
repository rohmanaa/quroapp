/* Layar Muqaddimah: daftar unit (V.muq). Status pemutar (MQ) dan fungsi bantunya dipakai juga oleh src/views/muqu.js (dimuat sesudah berkas ini). */
const MQ={u:1,i:0,wrong:0,st:null,done:false};
function muqStart(n){MQ.u=n;MQ.i=0;MQ.wrong=0;MQ.st=null;MQ.done=false;go("muqu")}
function muqActStart(){const s=muqSteps(MQ.u)[MQ.i];if(!s)return;
 if(s.k==="d1")MQ.st={opts:GK_shf(MQ_UNITS[MQ.u-1].letters),t:MQ_UNITS[MQ.u-1].letters[0],ok:0,msg:""};
 if(s.k==="c2"){const t=MQ_UNITS[MQ.u-1].letters[0],oth=MQ_UNITS[MQ.u-1].letters.filter(x=>x!==t);const cells=[t,t,t,...oth,...oth,...oth];MQ.st={cells:GK_shf(cells).map((c,i)=>({c,i,on:0})),found:0,msg:""}}
 if(s.k==="s3"){MQ.st={tiles:GK_shf(MQ_UNITS[MQ.u-1].letters),slots:[null,null,null],msg:""}}
}
function GK_shf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
V.muq=()=>{const done=muqCount();return `<h1 class="text-3xl font-black">Muqaddimah</h1><p class="text-mute text-sm mb-3">Persiapan membaca: kenali huruf dan bunyinya sebelum Iqro Jilid 1.</p>
<div class="${card} mb-4 flex items-center gap-3"><div class="flex-1"><b>Progres ${done}/${MQ_UNITS.length}</b><div class="h-2 rounded-full bg-soft mt-2"><div class="h-2 rounded-full bg-brand" style="width:${done/MQ_UNITS.length*100}%"></div></div></div></div>
<div class="flex flex-col gap-3">${MQ_UNITS.map(u=>{const open=muqOpen(u.n),has=u.letters.length>0,st=muqStars(u.n);return `<button ${open&&has?`data-mq="open" data-n="${u.n}"`:"disabled"} class="${card} w-full flex items-center gap-4 text-left ${open&&has?"":"opacity-60"}"><span class="w-11 h-11 rounded-2xl bg-soft text-brand grid place-items-center shrink-0">${ic(u.ic)}</span><div class="flex-1"><small class="text-mute font-bold">Unit ${u.n}</small><b class="block">${u.t}</b><small class="text-mute text-xs">${!has?"Segera hadir":muqDone(u.n)?"★".repeat(st)+" selesai":open?"Mulai":"Selesaikan unit sebelumnya"}</small></div><span class="text-brand">${!open?ic("lock"):ic("cr")}</span></button>`}).join("")}</div>`};
