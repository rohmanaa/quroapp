/* Tes asap QURO: memuat aplikasi sungguhan di jsdom lewat server statis kecil.
   Jalankan: cd tests && npm install && node smoke.js   (juga dijalankan otomatis oleh GitHub Actions)
   Keterbatasan: jsdom tidak punya layout (ukuran/posisi) dan canvas, jadi tampilan tetap perlu dicek di HP. */
const http=require("http"),fs=require("fs"),path=require("path");
const {JSDOM,VirtualConsole}=require("jsdom");
const ROOT=path.join(__dirname,"..");
const MIME={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css",".json":"application/json",".webmanifest":"application/manifest+json",".svg":"image/svg+xml",".png":"image/png",".woff2":"font/woff2"};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split("?")[0]);if(u.endsWith("/"))u+="index.html";const f=path.join(ROOT,u);if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{"content-type":MIME[path.extname(f)]||"application/octet-stream"});fs.createReadStream(f).pipe(r)});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fail=0,pass=0;const ok=(n,c,extra)=>{if(c)pass++;else{fail++;console.log("  GAGAL  "+n+(extra?" -> "+extra:""))}};
const today=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const daysAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return today(d)};


/* ---- Supabase tiruan: /auth/v1 (signup, token, logout) dan /rest/v1 (profiles, progress) ---- */
function startMock(){const st={users:{},byId:{},profiles:{},progress:{},ver:{},interfere:0,writes:0,confirm:false,n:0,log:[]};
 const send=(r,c,b)=>{r.writeHead(c,{"content-type":"application/json","access-control-allow-origin":"*"});r.end(b===undefined?"":JSON.stringify(b))};
 const tok=u=>"tok-"+u.id+"-"+(++st.n),uid=h=>{const m=/^Bearer tok-(.+)-\d+$/.exec(h||"");return m?m[1]:null};
 const resp=u=>({access_token:tok(u),refresh_token:"rt-"+u.id,expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,user:{id:u.id,email:u.email,user_metadata:u.meta}});
 const srv=http.createServer((q,r)=>{let b="";q.on("data",d=>b+=d);q.on("end",()=>{
  if(q.method==="OPTIONS"){r.writeHead(204,{"access-control-allow-origin":"*","access-control-allow-headers":"*","access-control-allow-methods":"*"});return r.end()}
  const u=new URL(q.url,"http://x"),p=u.pathname,j=b?JSON.parse(b):{};st.log.push(q.method+" "+p);
  if(!q.headers.apikey)return send(r,401,{message:"No API key"});
  if(p==="/auth/v1/signup"){if(st.users[j.email])return send(r,422,{error_code:"user_already_exists",msg:"User already registered"});
   const x={id:"u"+(Object.keys(st.users).length+1),email:j.email,password:j.password,meta:j.data||{}};st.users[j.email]=x;st.byId[x.id]=x;
   st.profiles[x.id]={name:(x.meta.name||"Pengguna").slice(0,20),gender:x.meta.g||null};
   return st.confirm?send(r,200,{id:x.id,email:x.email}):send(r,200,resp(x))}
  if(p==="/auth/v1/token"){const g=u.searchParams.get("grant_type");
   if(g==="password"){const x=st.users[j.email];return x&&x.password===j.password?send(r,200,resp(x)):send(r,400,{error_code:"invalid_credentials",msg:"Invalid login credentials"})}
   if(g==="refresh_token"){const x=st.byId[String(j.refresh_token).replace("rt-","")];return x?send(r,200,resp(x)):send(r,400,{error_code:"refresh_token_not_found"})}}
  if(p==="/auth/v1/logout")return send(r,204);
  const me=uid(q.headers.authorization);
  if(p.startsWith("/rest/v1/")){if(!me)return send(r,401,{message:"JWT required"});
   if(p==="/rest/v1/profiles"){const id=(u.searchParams.get("id")||"").replace("eq.","");return send(r,200,id===me&&st.profiles[id]?[st.profiles[id]]:[])}
   if(p==="/rest/v1/progress"){const id=(u.searchParams.get("user_id")||"").replace("eq.","");
    if(q.method==="GET")return send(r,200,id===me&&st.progress[id]?[{data:st.progress[id],updated_at:st.ver[id]}]:[]);
    if(q.method==="POST"){if(j.user_id!==me)return send(r,403,{message:"RLS"});if(st.progress[me])return send(r,409,{code:"23505"});st.progress[me]=j.data;st.ver[me]=j.updated_at;st.writes++;return send(r,201)}
    if(q.method==="PATCH"){if(id!==me)return send(r,200,[]);const want=(u.searchParams.get("updated_at")||"").replace("eq.","");
     if(st.interfere>0){st.interfere--;st.progress[me]=Object.assign({},st.progress[me],{iqro_done:JSON.stringify(Object.assign(JSON.parse(st.progress[me].iqro_done||"{}"),{"9-9":1}))});st.ver[me]="2099-01-01T00:00:00.000+00:00"}
     if(want!==st.ver[me])return send(r,200,[]);st.progress[me]=j.data;st.ver[me]=j.updated_at;st.writes++;return send(r,200,[{updated_at:j.updated_at}])}}}
  send(r,404,{message:"tidak ada"})})});
 return new Promise(res=>srv.listen(0,()=>res({st,base:"http://localhost:"+srv.address().port,close:()=>srv.close()})))}

async function boot(base,store={},opt={}){
 const errs=[],vc=new VirtualConsole();vc.on("jsdomError",e=>{if(!/Not implemented|Could not parse CSS/.test(e.message))errs.push(e.message)});
 const d=await JSDOM.fromURL(base+"/index.html",{runScripts:"dangerously",resources:"usable",pretendToBeVisual:true,virtualConsole:vc,
  beforeParse(w){w.matchMedia=w.matchMedia||(()=>({matches:false,addEventListener(){},addListener(){}}));w.scrollTo=()=>{};
   w.speechSynthesis={cancel(){},speak(){},getVoices(){return[]}};w.SpeechSynthesisUtterance=function(){};
   if(opt.login!==false){w.localStorage.setItem("iqro_acc",JSON.stringify({name:opt.name||"Uji",g:"L",phone:"081234567"}));w.localStorage.setItem("iqro_ses","1")}
   for(const k in store)w.localStorage.setItem(k,store[k]);
   if(opt.saveData)Object.defineProperty(w.navigator,'connection',{value:{saveData:true},configurable:true});
   if(opt.reload){w.sessionStorage.setItem('quro_scr',JSON.stringify(opt.reload));w.performance.getEntriesByType=()=>[{type:'reload'}]}
   if(opt.cloud){w.__QURO_CLOUD=opt.cloud;w.fetch=(u,o)=>{o=o||{};const {signal,...r}=o;return opt.offline?Promise.reject(new Error('offline')):fetch(u,r)}}
   w.addEventListener("error",e=>errs.push(e.message))}});
 await sleep(1400);if(!opt.lazy)await d.window.eval('Promise.all(Object.keys(LAZY).map(loadFeature))');return {w:d.window,errs}}

(async()=>{
 await new Promise(r=>srv.listen(0,r));const base="http://localhost:"+srv.address().port;

 console.log("1. Home");
 let {w,errs}=await boot(base);const app=()=>w.document.getElementById("app");
 ok("masuk ke home",w.eval("S")==="home");
 ok("Absen 7 hari ada di home",/Absen 7 hari/.test(app().innerHTML));
 ok("akses Hijaiyah disembunyikan dari Home (HIJ_NAV=false): tanpa Jelajahi dan tanpa Materi",!/Jelajahi/.test(app().innerHTML)&&!/data-go="materi"/.test(app().innerHTML));
 ok("tanpa galat saat memuat",errs.length===0,errs.slice(0,2).join(" | "));

 console.log("2. Absen 7 hari (tersimpan)");
 ok("pengguna baru mulai dari 0",w.eval("ci")===0&&w.eval("claimed")===false);
 w.eval('go("daily")');await sleep(80);
 w.document.querySelector('[data-act="claim"]').click();await sleep(80);
 ok("klaim -> 1 hari, sudah diambil",w.eval("ci")===1&&w.eval("claimed")===true);
 ok("tersimpan di localStorage",w.localStorage.getItem("iqro_absen")===JSON.stringify({c:1,d:today()}));
 const c0=w.eval("coins");w.document.querySelector('[data-act="claim"]')&&w.document.querySelector('[data-act="claim"]').click();await sleep(50);
 ok("klaim ganda hari yang sama ditolak",w.eval("coins")===c0&&w.eval("ci")===1);
 for(const [nama,seed,wantC,wantCl] of [
   ["klaim kemarin (3) -> lanjut 3, belum diambil",{c:3,d:daysAgo(1)},3,false],
   ["klaim hari ini (4) -> sudah diambil",{c:4,d:today()},4,true],
   ["bolong 2 hari -> ulang dari 0",{c:5,d:daysAgo(2)},0,false],
   ["siklus 7 selesai kemarin -> mulai lagi 0",{c:7,d:daysAgo(1)},0,false]]){
  const t=await boot(base,{iqro_absen:JSON.stringify(seed)});
  ok(nama,t.w.eval("ci")===wantC&&t.w.eval("claimed")===wantCl,"ci="+t.w.eval("ci")+" claimed="+t.w.eval("claimed"));t.w.close()}
 const bad=await boot(base,{iqro_absen:"{rusak"});ok("data absen rusak diabaikan",bad.w.eval("ci")===0);bad.w.close();

 console.log("3. Koin tersimpan & hadiah game harian");
 w.eval("coins=777");w.dispatchEvent(new w.Event("pagehide"));
 ok("koin disimpan saat pagehide",w.localStorage.getItem("iqro_coins")==="777");
 const cn=await boot(base,{iqro_coins:"555"});ok("koin dipulihkan saat dibuka lagi",cn.w.eval("coins")===555);cn.w.close();
 const gd=await boot(base,{iqro_gd:JSON.stringify({d:today(),k:{"susun-huruf":1}})});ok("gerbang game hari ini dipulihkan",gd.w.eval("GD['susun-huruf']")===1);gd.w.close();
 const gy=await boot(base,{iqro_gd:JSON.stringify({d:daysAgo(1),k:{"susun-huruf":1}})});ok("gerbang game kemarin dibuang",gy.w.eval("GD['susun-huruf']")===undefined);gy.w.close();

 console.log("3b. Toko reaksi: beli, simpan, tidak 'dikembalikan' saat sinkron");
 {const sp=await boot(base),A=()=>sp.w.document.getElementById("app").innerHTML;
  sp.w.eval("go('shop')");
  ok("toko: layar tampil dengan 20 reaksi",/Toko Reaksi/.test(A())&&sp.w.eval("SHOP.length")===20&&sp.w.document.querySelectorAll("#app img[src^='src/assets/reaksi/']").length===20);
  ok("toko: awalnya 4 reaksi gratis dimiliki",sp.w.eval("SH.own.join()")==="berhasil,benar,salah,info");
  ok("toko: tidak ada lagi tombol 'Pakai di Home'",!/Pakai di Home/.test(A()));
  sp.w.eval("coins=100;shopBuy('bintang')");
  ok("reaksi gratis: ambil tanpa memotong koin",sp.w.eval("coins")===100&&sp.w.eval("shopHas('bintang')"));
  ok("reaksi gratis: tersimpan di iqro_shop tanpa biaya",JSON.parse(sp.w.localStorage.getItem("iqro_shop")).spent===0&&JSON.parse(sp.w.localStorage.getItem("iqro_shop")).own.includes("bintang"));
  sp.w.eval("coins=5;shopBuy('tidur')");
  ok("reaksi gratis: koin sedikit tetap bisa diambil",sp.w.eval("coins")===5&&sp.w.eval("shopHas('tidur')"));
  sp.w.eval("coins=100;shopBuy('bintang')");
  ok("reaksi gratis: tidak ada biaya saat diulang",sp.w.eval("coins")===100);
  ok("toko: tanpa galat",sp.errs.length===0,sp.errs.slice(0,2).join(" | "));sp.w.close();
  const rl=await boot(base,{iqro_coins:"80",iqro_shop:JSON.stringify({own:["berhasil","bintang","hacker"],spent:20})});
  ok("toko: dipulihkan saat dibuka lagi (id tak dikenal dibuang)",rl.w.eval("SH.own.join()")==="berhasil,benar,salah,info,bintang"&&rl.w.eval("SH.spent")===20);rl.w.close();
  const mi=await boot(base,{iqro_shop:JSON.stringify({own:["senang","excited","tidur","hacker"],use:"excited",spent:50})});
  ok("toko: ID maskot lama dipetakan ke reaksi baru",mi.w.eval("SH.own.join()")==="berhasil,benar,salah,info,bintang,tidur"&&mi.w.eval("SH.spent")===50);mi.w.close();
  const bd=await boot(base,{iqro_shop:"{rusak"});ok("toko: data rusak diabaikan",bd.w.eval("SH.own.join()")==="berhasil,benar,salah,info"&&bd.w.eval("SH.spent")===0);bd.w.close();
  const mw=await boot(base),mg2=(a,b)=>mw.w.eval("CL.merge("+JSON.stringify(a)+","+JSON.stringify(b)+")");
  const own=n=>JSON.stringify({own:["berhasil","bintang"],spent:n});
  let r1=mg2({iqro_coins:"80",iqro_shop:own(20)},{iqro_coins:"100"});
  ok("sinkron: belanja di HP ini tidak dikembalikan oleh data awan lama",r1.iqro_coins==="80"&&JSON.parse(r1.iqro_shop).spent===20,JSON.stringify(r1));
  let r2=mg2({iqro_coins:"100"},{iqro_coins:"70",iqro_shop:own(30)});
  ok("sinkron: belanja di HP lain memotong koin di sini",r2.iqro_coins==="70"&&JSON.parse(r2.iqro_shop).own.includes("bintang"),JSON.stringify(r2));
  let r3=mg2({iqro_coins:"5"},{iqro_coins:"9"});ok("sinkron: tanpa data toko, aturan lama (koin terbesar)",r3.iqro_coins==="9"&&r3.iqro_shop===undefined);
  let r4=mg2({iqro_coins:"60",iqro_shop:JSON.stringify({own:["berhasil","berhasil"],spent:20})},{iqro_coins:"50",iqro_shop:JSON.stringify({own:["berhasil","cinta"],spent:60})});
  const o4=JSON.parse(r4.iqro_shop);ok("sinkron: dua HP sama-sama belanja = barang digabung, koin tidak negatif",o4.own.join()==="berhasil,cinta"&&o4.spent===60&&+r4.iqro_coins===Math.max(60+20,50+60)-60,JSON.stringify(r4));
  mw.w.close();
  {const rx=await boot(base),dq=s=>rx.w.document.querySelector(s);
   rx.w.eval("go('community')");
   const dqa=s=>[...rx.w.document.querySelectorAll(s)];const E=rx.w;
   ok("reaksi: kabar teman memakai satu sistem reaksi (aksi emo/emopick, bukan tombol rx terpisah)",!dq('#app [data-act="rx"][data-k="p:1"]'));
   ok("reaksi emoji: ada tombol suka dan tombol pilih emoji",!!dq('#app [data-act="emo"][data-id="1"]')&&!!dq('#app [data-act="emopick"][data-id="1"]'));
   dq('#app [data-act="emo"][data-id="1"]').click(); await sleep(40);
   ok("reaksi kabar: ketuk satu kali memberi stiker suka",E.eval('RX["p:1"]')==="benar");
   dq('#app [data-act="emo"][data-id="1"]').click(); await sleep(40);
   ok("reaksi kabar: ketuk lagi membatalkan",!E.eval('RX["p:1"]')&&!JSON.parse(E.localStorage.getItem("iqro_react")||"{}")["p:1"]);
   dq('#app [data-act="emopick"][data-id="1"]').click(); await sleep(40);
   ok("reaksi kabar: pemilih memuat stiker yang dimiliki + tombol utama",dqa('#app [data-act="emo"][data-id="1"][data-e]').length===E.eval("SH.own.length")+1);
   const pb3=dqa('#app [data-act="emo"][data-id="1"][data-e]')[2],own3=pb3.dataset.e;pb3.click(); await sleep(40);
   ok("reaksi kabar: pilih stiker dari pemilih (tersimpan)",!!own3&&E.eval('RX["p:1"]')===own3&&E.eval("SH.own").includes(own3)&&JSON.parse(E.localStorage.getItem("iqro_react"))["p:1"]===own3);
   rx.w.eval("rxOpen('p:1')"); /* pemilih reaksi stiker Quro dibuka langsung (tidak lagi dari kartu kabar) */
   ok("reaksi: pilihan hanya reaksi yang dimiliki",!rx.w.document.getElementById("m").classList.contains("hidden")&&rx.w.document.querySelectorAll('#m [data-act="rxset"]').length===4);
   dq('#m [data-act="rxset"]').click();
   ok("reaksi: terpilih, tersimpan, dan tampil di kabar teman (satu sistem)",rx.w.eval("RX['p:1']")==="berhasil"&&JSON.parse(rx.w.localStorage.getItem("iqro_react"))["p:1"]==="berhasil"&&/assets\/reaksi\/berhasil\.webp/.test(rx.w.document.getElementById("app").innerHTML));
   ok("reaksi: tidak bisa memakai reaksi yang belum dimiliki",rx.w.eval("rxSet('p:2','tidur')")===false&&rx.w.eval("RX['p:2']")===undefined);
   rx.w.eval("go('leaderboard')");
   ok("reaksi: leaderboard punya tombol reaksi untuk orang lain, bukan untuk diri sendiri",rx.w.document.querySelectorAll('#app [data-act="rx"]').length>=3&&rx.w.document.querySelectorAll('#app [data-act="rx"]').length<rx.w.eval("lb(0).length"));
   ok("reaksi: tanpa galat",rx.errs.length===0,rx.errs.slice(0,2).join(" | "));rx.w.close();
   const rl=await boot(base,{iqro_react:JSON.stringify({"p:1":"senang","u:Rafi":"hacker","x:3":"senang"}),iqro_shop:JSON.stringify({own:["senang"],spent:20})});
   ok("reaksi: dipulihkan, id tak dikenal dan kunci aneh dibuang",rl.w.eval("Object.keys(RX).join()")==="p:1"&&rl.w.eval("RX['p:1']")==="berhasil");rl.w.close();
   const mg=await boot(base),m3=JSON.parse(JSON.stringify(mg.w.eval('CL.merge({iqro_react:\'{"p:1":"berhasil"}\'},{iqro_react:\'{"p:1":"sedih","u:Rafi":"berhasil"}\'})')));mg.w.close();
   const r5=JSON.parse(m3.iqro_react);ok("sinkron: reaksi digabung, bila bentrok milik HP ini",r5["p:1"]==="berhasil"&&r5["u:Rafi"]==="berhasil",m3.iqro_react)}}
 console.log("4. Game: tiap folder memuat dan menggambar");
 const GP=w.eval("GP"),MGk=w.eval("MG.map(g=>g[0])");
 for(let i=0;i<MGk.length;i++){const slug=GP[MGk[i]];
  w.eval(`go("games");GM=${i};go("game")`);await sleep(900);
  const f=w.document.getElementById("gf"),doc=f&&f.contentWindow&&f.contentWindow.document;
  ok("game "+slug+": iframe memuat folder games/"+slug+"/",!!f&&f.getAttribute("src").includes("games/"+slug+"/"));
  ok("game "+slug+": halaman game menggambar isi",!!doc&&doc.getElementById("app")&&doc.getElementById("app").innerHTML.length>80)}

 console.log("6. Semua halaman Iqro dirender tanpa galat");
 w.eval("lockOn=false");await w.eval("loadBook26()"); const jl=w.eval("JSON.stringify(Object.keys(JL).filter(j=>JL[j].ok).map(j=>[+j,JL[j].n]))");let pages=0,e0=errs.length;
 for(const [j,n] of JSON.parse(jl)){for(let p=1;p<=n;p++){w.eval(`jl=${j};pn=${p};go("reader")`);pages++;
   if(!w.document.querySelector(".pp [data-rf]")&&!w.document.querySelector(".pp"))ok("Iqro "+j+" hal "+p+" tergambar",false)}}
 ok(pages+" halaman Iqro dirender tanpa galat JS",errs.length===e0,errs.slice(e0,e0+2).join(" | "));
 w.eval("lockOn=true");

 console.log("7. Keamanan: nama pengguna tidak menjalankan HTML");
 const xs=await boot(base,{},{name:"<svg onload=a()>"});
 for(const s of ["home","profile","community","friends","backup"]){try{xs.w.eval(`go("${s}")`)}catch(e){}}
 ok("tidak ada elemen <svg onload> dari nama",!xs.w.document.querySelector("svg[onload]")&&!/<svg onload/i.test(xs.w.document.getElementById("app").innerHTML));
 xs.w.close();


 console.log("8. Akun email + sinkronisasi (Supabase tiruan)");
 const mk=await startMock(),CFG={url:mk.base,key:"sb_publishable_tes"};
 const spy=async x=>{await x.w.eval("window.__t=[];(function(){const o=toast;toast=function(t){window.__t.push(String(t));return o(t)}})()");return x};
 const toasts=x=>x.w.eval("window.__t.slice()");
 // 8a. layar login memakai email + kata sandi
 let a=await boot(base,{},{login:false,cloud:CFG});
 ok("tanpa akun: layar pertama adalah sambutan, bukan login",a.w.eval("S")==="welcome");a.w.eval('go("login")');
 ok("layar login: kolom email & kata sandi (bukan nomor HP)",a.w.eval("S")==="login"&&!!a.w.document.getElementById("fe")&&!!a.w.document.getElementById("fw")&&!a.w.document.getElementById("fp"));
 a.w.close();
 const off=await boot(base,{},{login:false,cloud:{url:"",key:""}});off.w.eval('go("login")');
 ok("tanpa konfigurasi: kembali ke mode lama (nomor HP)",!!off.w.document.getElementById("fp")&&!off.w.document.getElementById("fe"));off.w.close();
 // 8b. fungsi gabung
 const M=a=>JSON.parse(JSON.stringify(a));const W=await boot(base,{},{cloud:CFG});
 const mg=(l,c)=>M(W.w.eval(`CL.merge(${JSON.stringify(l)},${JSON.stringify(c)})`));
 let m=mg({iqro_done:'{"1-1":1}',iqro_coins:"50"},{iqro_done:'{"1-2":1}',iqro_coins:"130"});
 ok("gabung: halaman selesai = gabungan, koin = terbesar",m.iqro_done==='{"1-1":1,"1-2":1}'&&m.iqro_coins==="130");
 m=mg({iqro_quiz:'{"p1-1":{"s":1}}',iqro_time:'{"2026-11-01":30}'},{iqro_quiz:'{"p1-1":{"s":3}}',iqro_time:'{"2026-11-01":90}'});
 ok("gabung: bintang & waktu belajar ambil yang terbesar",JSON.parse(m.iqro_quiz)["p1-1"].s===3&&JSON.parse(m.iqro_time)["2026-11-01"]===90);
 m=mg({iqro_absen:'{"c":2,"d":"2026-11-09"}'},{iqro_absen:'{"c":3,"d":"2026-11-10"}'});
 ok("gabung: absen ambil tanggal terbaru",JSON.parse(m.iqro_absen).d==="2026-11-10");
 m=mg({iqro_last:'{"j":1,"p":5}',iqro_set:'{"z":2}'},{iqro_last:'{"j":1,"p":9}',iqro_set:'{"z":0}'});
 ok("gabung: posisi baca & pengaturan milik perangkat ini",JSON.parse(m.iqro_last).p===5&&JSON.parse(m.iqro_set).z===2);
 m=mg({},{iqro_done:'{"1-3":1}'});ok("gabung: data awan masuk ke perangkat kosong",m.iqro_done==='{"1-3":1}');
 W.w.close();
 // 8c. daftar (tamu punya progres -> naik ke awan)
 let u1=await spy(await boot(base,{iqro_done:'{"1-1":1,"1-2":1}',iqro_coins:"200"},{cloud:CFG}));
 u1.w.eval('go("reg");G="P"');
 await u1.w.eval('CL.doRegister("Siti","Siti@Mail.id","katasandi1")');await sleep(600);
 const A=JSON.parse(u1.w.localStorage.getItem("iqro_acc")||"null")||{};
 ok("daftar: masuk ke home sebagai Siti",u1.w.eval("S")==="home"&&u1.w.eval("U&&U.name")==="Siti");
 ok("daftar: akun tersimpan dengan email, tanpa nomor HP",A.email==="siti@mail.id"&&A.cloud===1&&!("phone" in A));
 ok("daftar: sesi tersimpan",!!u1.w.localStorage.getItem("quro_sb")&&!!u1.w.localStorage.getItem("quro_owner"));
 ok("daftar: profil dibuat di server (nama, jenis kelamin)",JSON.stringify(mk.st.profiles.u1)===JSON.stringify({name:"Siti",gender:"P"}));
 const up=mk.st.progress.u1||{};
 ok("daftar: progres tamu naik ke awan",up.iqro_done==='{"1-1":1,"1-2":1}'&&up.iqro_coins==="200");
 // 8d. ubah koin lalu kirim cepat (flush)
 u1.w.eval("coins=345");u1.w.eval("CL.flush()");await sleep(300);
 ok("flush: koin terbaru terkirim",(mk.st.progress.u1||{}).iqro_coins==="345");
 // 8e. masuk di HP lain: data awan turun
 let u2=await spy(await boot(base,{},{login:false,cloud:CFG}));
 await u2.w.eval('CL.doLogin("siti@mail.id","katasandi1")');await sleep(800);
 ok("masuk di HP baru: nama dari profil server",u2.w.eval("U&&U.name")==="Siti");
 ok("masuk di HP baru: progres dari awan turun",u2.w.localStorage.getItem("iqro_done")==='{"1-1":1,"1-2":1}'&&u2.w.localStorage.getItem("iqro_coins")==="345");
 // 8f. salah kata sandi / email terdaftar / offline
 await u2.w.eval('CL.doLogin("siti@mail.id","salah-banget")');
 ok("kata sandi salah: pesan jelas",(await toasts(u2)).some(t=>/belum tepat/.test(t)));
 u2.w.eval('G="L"');await u2.w.eval('CL.doRegister("Dobel","siti@mail.id","katasandi1")');
 ok("daftar email yang sudah ada: ditolak dengan pesan",(await toasts(u2)).some(t=>/sudah terdaftar/.test(t)));
 await u2.w.eval('CL.doRegister("X","bukan-email","katasandi1")');await u2.w.eval('CL.doRegister("X","a@b.id","pendek")');
 const tt=await toasts(u2);ok("validasi: email salah & kata sandi pendek ditolak sebelum kirim",tt.some(t=>/Email belum benar/.test(t))&&tt.some(t=>/minimal 8/.test(t)));
 const nb=mk.st.log.length;u2.w.eval("window.__t=[]");
 const ofl=await spy(await boot(base,{},{login:false,cloud:CFG,offline:true}));
 await ofl.w.eval('CL.doLogin("siti@mail.id","katasandi1")');
 ok("offline: pesan 'tidak bisa terhubung', tidak masuk",(await toasts(ofl)).some(t=>/Tidak bisa terhubung/.test(t))&&ofl.w.eval("U")===null);ofl.w.close();
 // 8g. akun lain di HP yang sama: progres tidak tercampur
 const sh=await spy(await boot(base,{quro_owner:"u1",iqro_done:'{"1-9":1}',iqro_coins:"999"},{login:false,cloud:CFG}));
 sh.w.eval('G="L"');await sh.w.eval('CL.doRegister("Budi","budi@mail.id","katasandi2")');await sleep(700);
 ok("akun beda di HP yang sama: progres akun lama dibuang",sh.w.localStorage.getItem("iqro_done")!=='{"1-9":1}'&&!(mk.st.progress.u2&&mk.st.progress.u2.iqro_done==='{"1-9":1}'),sh.w.localStorage.getItem("iqro_done"));sh.w.close();
 // 8h. keluar: progres terkirim, data HP dibersihkan
 u2.w.eval("coins=400");await u2.w.eval("CL.doLogout()");await sleep(300);
 ok("keluar: progres terakhir terkirim ke awan",(mk.st.progress.u1||{}).iqro_coins==="400");
 ok("keluar: data akun & progres di HP dibersihkan",["iqro_acc","iqro_ses","quro_sb","quro_owner","iqro_done","iqro_coins"].every(k=>u2.w.localStorage.getItem(k)===null));

 // 8h2. tabrakan penulisan: HP lain menyimpan di tengah jalan -> baca ulang, gabung, tidak ada yang hilang
 let cx=await boot(base,{},{login:false,cloud:CFG});cx.w.eval('G="L"');await cx.w.eval('CL.doLogin("siti@mail.id","katasandi1")');await sleep(700);
 mk.st.interfere=1;cx.w.localStorage.setItem("iqro_done",'{"1-1":1,"1-2":1,"1-7":1}');const w0=mk.st.writes;
 const sy=await cx.w.eval("CL.sync({})");const dn=JSON.parse((mk.st.progress.u1||{}).iqro_done||"{}");
 ok("tabrakan: hasil akhir berisi data kedua HP (halaman 9-9 dari HP lain dan 1-7 dari sini)",!!sy.ok&&dn["9-9"]===1&&dn["1-7"]===1&&dn["1-1"]===1,JSON.stringify(dn)+" "+JSON.stringify(sy));
 // flush dari HP yang data awannya sudah usang tidak boleh menimpa
 mk.st.progress.u1=Object.assign({},mk.st.progress.u1,{iqro_done:'{"1-1":1,"1-2":1,"1-7":1,"9-9":1,"3-3":1}'});mk.st.ver.u1="2099-02-02T00:00:00.000+00:00";
 cx.w.localStorage.setItem("iqro_done",'{"1-1":1,"1-2":1,"1-7":1,"9-9":1,"4-4":1}');cx.w.eval("CL.flush()");await sleep(300);
 ok("flush usang: tidak menimpa data HP lain",JSON.parse(mk.st.progress.u1.iqro_done)["3-3"]===1);
 cx.w.close();
 // 8i. konfirmasi email aktif: tidak langsung masuk
 mk.st.confirm=true;const cf=await spy(await boot(base,{},{login:false,cloud:CFG}));cf.w.eval('G="L"');
 await cf.w.eval('CL.doRegister("Ani","ani@mail.id","katasandi3")');await sleep(150);
 ok("konfirmasi email: muncul 'Cek emailmu', belum ada sesi",/Cek emailmu/.test(cf.w.document.getElementById("m").innerHTML)&&!cf.w.localStorage.getItem("quro_sb")&&cf.w.eval("U")===null);cf.w.close();
 // 8j. kunci rahasia tidak ada di kode
 const cfg=fs.readFileSync(path.join(ROOT,"src/services/cloud-config.js"),"utf8").replace(/\/\*[\s\S]*?\*\//g,"");
 ok("konfigurasi hanya berisi kunci publishable (bukan secret/service_role)",/sb_publishable_/.test(cfg)&&!/sb_secret_|service_role|eyJ[A-Za-z0-9_-]{20,}/.test(cfg));
 [u1,u2].forEach(x=>x.w.close());mk.close();

 console.log("9. Kunci level berurutan (kuis halaman + kuis jilid)");
 const L1=await boot(base);const e=x=>L1.w.eval(x);
 e("iqDN={};iqQZ={};lockOn=true");
 ok("pengguna baru: Hal 1 terbuka, Hal 2 terkunci",e("pgOpen(1,1)")===true&&e("pgOpen(1,2)")===false);
 ok("jilid tidak dikunci: Iqro 1-6 semua bisa dipilih",[1,2,3,4,5,6].every(j=>e("jOpen("+j+")")===true));
 ok("sampul Iqro 2 tidak lagi terkunci",!/Terkunci/.test(e("cover(2)")));
 e('iqQZ["p1-1"]={s:2,r:2,n:3}');ok("2 bintang belum lulus (min. 3)",e("pgOpen(1,2)")===false);
 e('iqQZ["p1-1"]={s:3,r:3,n:4}');ok("3 bintang lulus -> Hal 2 terbuka, Hal 3 tetap terkunci",e("pgOpen(1,2)")===true&&e("pgOpen(1,3)")===false);
 e('iqDN={"1-1":1,"1-2":1,"1-3":1};iqQZ={}');
 ok("pengguna lama: halaman yang pernah dibuka tetap terbuka (1-3), berikutnya (4) terkunci",e("pgOpen(1,3)")===true&&e("pgOpen(1,4)")===false);
 e('iqDN={"2-1":1}');ok("pengguna lama: jilid tetap bisa dibuka tanpa kuis",e("jOpen(2)")===true&&e("jOpen(3)")===true);ok("progres jilid: lulus Kuis Jilid 1 membuka Iqro 2",(()=>{e("iqQZ[\"j1\"]={s:3}");const r=e("jOpen(2)");return r===true})());
 e('iqDN={};iqQZ={"j1":{s:2}}');ok("Kuis Jilid 2 bintang tidak mengubah akses jilid",e("jOpen(2)")===true);
 e('iqQZ={"j1":{s:3}}');ok("Kuis Jilid 3 bintang membuka Iqro 2",e("jOpen(2)")===true);
 e('iqDN={};jl=1');ok("Kuis Jilid baru terbuka setelah semua halaman dibuka",e("jqOpen(1)")===false);
 e('iqDN=Object.fromEntries(Array.from({length:JL[1].n},(_,i)=>["1-"+(i+1),1]))');ok("semua halaman dibuka -> Kuis Jilid terbuka",e("jqOpen(1)")===true);
 e("lockOn=false");ok("kunci dimatikan: semua terbuka",e("pgOpen(1,9)&&jOpen(6)&&jqOpen(1)")===true);e("lockOn=true");
 // navigasi: tombol halaman berikutnya, picker, dan jaring pengaman
 e('iqDN={"1-1":1};iqQZ={};jl=1;pn=1;go("reader")');L1.w.document.querySelector('[data-act="next"]')&&L1.w.document.querySelector('[data-act="next"]').click();await sleep(80);
 ok("tombol berikutnya di halaman terkunci: muncul dialog, tetap di Hal 1",e("pn")===1&&/masih terkunci/.test(L1.w.document.getElementById("m").innerHTML));
 L1.w.document.querySelector('#m [data-act="mclose"].btn')&&L1.w.document.querySelector('#m [data-act="mclose"].btn').click();
 e('jl=1;pn=7;go("reader")');ok("lompat paksa ke Hal 7: dikembalikan ke halaman terbuka",e("pn")===1);
 e('jl=3;pn=2;go("reader")');await sleep(700);ok("lompat ke Iqro 3 langsung dibuka",e("jl")===3);
 e('iqDN={"1-1":1};iqQZ={};go("bookdetail");jl=1;go("bookdetail")');
 ok("peta jilid: Hal 2+ terkunci, Hal 1 level MULAI",/data-p="2"[^>]*class="pmn lk"/.test(L1.w.document.getElementById("app").innerHTML)&&/data-p="1"[^>]*class="pmn cur"/.test(L1.w.document.getElementById("app").innerHTML));
 L1.w.document.querySelector('[data-act="pmnode"][data-p="3"]').click();await sleep(60);
 ok("ketuk halaman terkunci di detail: dialog dengan tombol 'Mulai kuis'",/masih terkunci/.test(L1.w.document.getElementById("m").innerHTML)&&/Mulai kuis Hal 1/.test(L1.w.document.getElementById("m").innerHTML));
 L1.w.document.querySelector('#m [data-act="mclose"].btn')&&L1.w.document.querySelector('#m [data-act="mclose"].btn').click();
 // wizard per halaman: peta -> dialog -> langkah per baris -> koin tiap benar -> bintang membuka halaman berikut
 e('iqDN={"1-1":1};iqQZ={};lockOn=true;jl=1;pn=1;coins=0;go("bookdetail")');
 L1.w.document.querySelector('[data-act="pmnode"][data-p="1"]').click();await sleep(60);
 ok("ketuk level: lembar Mulai Level (tujuan belajar), belum masuk latihan",e("S")==="bookdetail"&&/Hari ini kita belajar/.test(L1.w.document.getElementById("m").innerHTML));
 L1.w.document.querySelector('#m [data-act="mok"]').click();await sleep(60);
 ok("tombol Mulai Belajar membuka wizard",e("S")==="wizard");
 ok("wizard terbuka (fase pelajari), tanpa menu bawah",e("S")==="wizard"&&e("QZ.w")===1&&e("QZ.ph")===0&&e("QZ.qs.length")>=1&&L1.w.document.querySelector("nav").style.display==="none");
 {const ty=[];e("window.__sv=QZ");for(let p=1;p<=12;p++){e("wzStart(1,"+p+")");ty.push(...JSON.parse(e("JSON.stringify(QZ.qs.map(q=>q.type))")))}e("QZ=window.__sv;go(\"wizard\")");ok("game di dalam pelajaran: soal cari & cocok muncul ("+[...new Set(ty)].join(",")+")",ty.includes("cari")&&ty.includes("cocok"));}
 const wn=e("QZ.qs.length");let got=0;
 for(let i=0;i<wn;i++){for(let j=0,nc=L1.w.document.querySelectorAll('[data-cell]').length;j<nc;j++){L1.w.document.querySelectorAll('[data-cell]')[j].click();await sleep(5)}L1.w.document.querySelector('[data-act="wzgo"]').click();await sleep(30);
  const idx=e("QZ.qs[QZ.i].opts.indexOf(QZ.qs[QZ.i].ans)");
  if(e("QZ.qs[QZ.i].type")==="susun"){const nt=e("QZ.qs[QZ.i].toks.length");for(let t=0;t<nt;t++){L1.w.document.querySelector('[data-act="wzt"][data-k="'+t+'"]').click();await sleep(5)}L1.w.document.querySelector('[data-act="wzchk"]').click()}
  else if(e("QZ.qs[QZ.i].type")==="cari"){const cs=e("QZ.qs[QZ.i].cells.map((c,k)=>c===QZ.qs[QZ.i].ans?k:-1).filter(k=>k>=0)");for(const k of cs){L1.w.document.querySelector('[data-act="wzfd"][data-k="'+k+'"]').click();await sleep(5)}}
  else if(e("QZ.qs[QZ.i].type")==="cocok"){const np=e("QZ.qs[QZ.i].pr.length");for(let k=0;k<np;k++){L1.w.document.querySelector('[data-act="wzmA"][data-k="'+k+'"]').click();L1.w.document.querySelector('[data-act="wzmL"][data-k="'+k+'"]').click();await sleep(5)}}
  else L1.w.document.querySelector('[data-act="qzopt"][data-i="'+idx+'"]').click();got++;await sleep(20);
  L1.w.document.querySelector('[data-act="qznext"]').click();await sleep(30);if(e("QZ.brk"))L1.w.document.querySelector('[data-act="wzbrk"]').click();await sleep(20)}
 ok("semua benar: +1 koin per langkah",e("coins")>=wn&&got===wn);
 ok("selesai: bintang 4 tersimpan & Hal 2 terbuka",e("iqQZ['p1-1'].s")===4&&e("pgOpen(1,2)")===true&&e("S")==="quizres");
 e('go("home")');ok("Home: kartu Lanjut Belajar (bukan buku digital) + pintasan",/data-act="hmgo"/.test(L1.w.document.getElementById("app").innerHTML)&&/hm-sk/.test(L1.w.document.getElementById("app").innerHTML)&&!/data-go="reader" class="hm-prog"/.test(L1.w.document.getElementById("app").innerHTML));
 ok("Home: kartu Duel lawan Quro Bot",!!L1.w.document.querySelector('[data-act="vsgo"]'));
 {const c0=e("coins");L1.w.document.querySelector('[data-act="vsgo"]').click();await sleep(80);
  ok("Duel: layar terbuka dengan soal dan skor dua pemain",e("S")==="vs"&&e("VS.qs.length")>=3&&L1.w.document.querySelectorAll(".vs-p").length===2&&L1.w.document.querySelectorAll('[data-act="vsopt"]').length>=3);
  const nq=e("VS.qs.length");for(let r=0;r<nq;r++){const ix=e("VS.qs[VS.i].opts.indexOf(VS.qs[VS.i].ans)");L1.w.document.querySelector('[data-act="vsopt"][data-i="'+ix+'"]').click();await sleep(10);
   ok("Duel soal "+(r+1)+": jawaban benar memberi poin",e("VS.mp")>=10&&e("VS.ph")==="r");L1.w.document.querySelector('[data-act="vsnext"]').click();await sleep(10)}
  ok("Duel selesai: hasil dan koin hadiah",e("VS.done")===true&&e("VS.me")>=nq*10&&e("coins")>c0&&/Duel lagi/.test(L1.w.document.getElementById("app").innerHTML));
  L1.w.document.querySelector('[data-act="vsx"]').click();await sleep(30);ok("Duel: keluar kembali ke Home",e("S")==="home"&&e("VS")===null)}
 L1.w.document.querySelector('[data-act="hmgo"]').click();await sleep(80);ok("Lanjut Belajar membuka peta + lembar level dengan huruf dan perkiraan menit",e("S")==="books"&&/Huruf:/.test(L1.w.document.getElementById("m").innerHTML)&&/menit/.test(L1.w.document.getElementById("m").innerHTML));L1.w.document.getElementById("m").classList.add("hidden");
 ok("kurikulum: ringkasan halaman diturunkan dari data buku",e("krMateri(1,1).baris")>0&&e("krMateri(1,1).huruf.length")>0);
 // jawaban salah pertama = dengar lagi & coba lagi (tidak langsung salah, nyawa tetap)
 e('wzStart(1,2)');for(let j=0,nc=L1.w.document.querySelectorAll('[data-cell]').length;j<nc;j++){L1.w.document.querySelectorAll('[data-cell]')[j].click();await sleep(5)}L1.w.document.querySelector('[data-act="wzgo"]').click();await sleep(30);
 ok("soal pertama tingkat Belajar: pilih bacaan Arab yang sama",e("QZ.qs[0].tier")===0&&e("QZ.qs[0].type")==="same"&&/wz-o/.test(L1.w.document.getElementById("app").innerHTML));
 {const bi=e("QZ.qs[0].opts.findIndex(o=>o!==QZ.qs[0].ans)");L1.w.document.querySelector('[data-act="qzopt"][data-i="'+bi+'"]').click();await sleep(20);
  ok("salah pertama: boleh coba lagi (belum dinilai, nyawa tetap 3)",e("QZ.pick")===-1&&e("QZ.tried[0]")===1&&(e("QZ.lives")??3)===3&&/Hampir/.test(L1.w.document.getElementById("app").innerHTML));
  L1.w.document.querySelector('[data-act="qzopt"][data-i="'+bi+'"]').click();await sleep(10);ok("pilihan salah yang sudah dicoba dinonaktifkan",e("QZ.pick")===-1);
  const gi=e("QZ.qs[0].opts.indexOf(QZ.qs[0].ans)");L1.w.document.querySelector('[data-act="qzopt"][data-i="'+gi+'"]').click();await sleep(20);ok("benar di percobaan kedua dihitung benar",e("QZ.pick")===gi&&e("QZ.res[0]")===true)}
 e('QZ=null');
 e('go("bookdetail")');ok("peta: Hal 1 selesai (emas), Hal 2 jadi MULAI",/data-p="1"[^>]*class="pmn dn"/.test(L1.w.document.getElementById("app").innerHTML)&&/data-p="2"[^>]*class="pmn cur"/.test(L1.w.document.getElementById("app").innerHTML));
 e('go("books")');const BK_=L1.w.document.getElementById("app").innerHTML;
 ok("tab Iqro = peta dunia (bukan daftar kartu jilid)",/class="pm pw/.test(BK_)&&/iq-info/.test(BK_)&&/LOMPAT KE SINI/.test(BK_)&&!/Pilih jilid/.test(BK_)&&!/30 huruf hijaiyah/.test(BK_));
 ok("pill jilid membuka pemilih (drawer) lalu pilih jilid",(()=>{const d=L1.w.document;d.querySelector("[data-act=jpick-open]").click();const open=!!d.querySelector(".jd");d.querySelector("[data-act=jpick-x]").click();return open&&!d.querySelector(".jd")})());
 e('lvSheet(2)');ok("lembar Mulai Level: tujuan belajar + tombol mulai",/Hari ini kita belajar/.test(L1.w.document.getElementById("m").innerHTML)&&/Mulai Belajar|Ulangi Belajar/.test(L1.w.document.getElementById("m").innerHTML));L1.w.document.getElementById("m").classList.add("hidden");
 L1.w.document.querySelector('[data-act="wd"][data-w="2"]').click();await sleep(60);
 ok("dunia 2 bisa dibuka langsung",e("jl")===2);
 L1.w.document.querySelector('#m [data-act="mclose"].btn')&&L1.w.document.querySelector('#m [data-act="mclose"].btn').click();
 e('go("materi")');ok("materi dasar: 30 huruf, harakat, tanda baca dipindah ke sini",/30 huruf hijaiyah/.test(L1.w.document.getElementById("app").innerHTML)&&/Harakat/.test(L1.w.document.getElementById("app").innerHTML));
 // hasil kuis: lulus membuka halaman / jilid, gagal memberi petunjuk
 e('iqDN={"1-1":1};iqQZ={};lockOn=true;jl=1;pn=1;qzStart("p")');
 e("QZ.right=QZ.qs.length;qzFinish()");
 ok("lulus kuis halaman: tersimpan 4 bintang & pesan 'Halaman 2 terbuka'",e('iqQZ["p1-1"].s')===4&&/Halaman 2 terbuka/.test(e("QZ.unlock"))&&e("pgOpen(1,2)")===true);
 ok("layar hasil menampilkan pesan terbuka",/Halaman 2 terbuka/.test(L1.w.document.getElementById("app").innerHTML));
 e('iqDN={"1-2":1};iqQZ={};jl=1;pn=2;qzStart("p")');e("QZ.right=1;qzFinish()");
 ok("gagal kuis (1 benar): pesan butuh minimal 3 bintang, Hal 3 tetap terkunci",/minimal 3 bintang/.test(e("QZ.need"))&&e("pgOpen(1,3)")===false);
 e('iqDN=Object.fromEntries(Array.from({length:JL[1].n},(_,i)=>["1-"+(i+1),1]));iqQZ={};jl=1;qzStart("j")');
 e("QZ.right=QZ.qs.length;qzFinish()");ok("lulus Kuis Jilid: pesan 'Iqro 2 terbuka' & Iqro 2 terbuka",/Iqro 2 terbuka/.test(e("QZ.unlock"))&&e("jOpen(2)")===true);
 e('iqDN={"1-1":1};iqQZ={};jl=1;go("bookdetail");qzStart("j")');
 ok("Kuis Jilid ditolak sebelum semua halaman dibuka",e("S")!=="quiz");
 // saklar di Pengaturan
 e('go("target")');ok("Target belajar: ada saklar Kunci level berurutan (menyala)",/Kunci level berurutan/.test(L1.w.document.getElementById("app").innerHTML)&&/aria-checked="true"/.test(L1.w.document.getElementById("app").innerHTML));
 L1.w.document.querySelector('[data-act="togglelock"]').click();await sleep(50);
 ok("saklar dimatikan: tersimpan & halaman terbuka",e("lockOn")===false&&L1.w.localStorage.getItem("iqro_lock")==="0"&&e("pgOpen(1,20)")===true);
 L1.w.close();
 const L2=await boot(base,{iqro_lock:"0"});ok("pilihan 'kunci mati' dipulihkan saat dibuka lagi",L2.w.eval("lockOn")===false);L2.w.close();

 console.log("10. Iqro 2-6 dimuat belakangan (lazy)");
 const Z=await boot(base,{iqro_lock:"0"});const z=x=>Z.w.eval(x);
 ok("di awal: data buku Iqro 2-6 belum dimuat",z("BOOK26")===false&&![...Z.w.document.scripts].some(x=>/iqro2-6-buku/.test(x.src)));
 ok("jumlah halaman Iqro 2-6 sudah diketahui (30) tanpa memuat",[2,3,4,5,6].every(j=>z("JL["+j+"].n")===30)&&z("IQ['2-1']")===undefined);
 z('go("books")');z('jl=3;go("bookdetail")');ok("sampul & detail Iqro 3 tampil tanpa memuat data buku",z("BOOK26")===false&&/data-p="30"/.test(Z.w.document.getElementById("app").innerHTML));
 z('jl=1;pn=1;go("reader")');ok("membuka Iqro 1 tidak memuat data Iqro 2-6",z("BOOK26")===false&&z("S")==="reader");
 z('jl=3;pn=4;go("reader")');await sleep(900);
 ok("membuka Iqro 3: data dimuat lalu pembaca tampil",z("BOOK26")===true&&z("S")==="reader"&&z("jl")===3&&z("pn")===4&&!!Z.w.document.querySelector(".pp")&&z("IQ['3-4'].content.length")>0);
 ok("isi halaman dari buku (bukan latihan buatan)",z("IQ['3-4'].level_title")==="JILID 3"&&z("Object.keys(IQ).filter(k=>/^[2-6]-/.test(k)).length")===150);
 z('iqDN={};iqQZ={};jl=4;pn=2;iqDN["4-1"]=1;iqDN["4-2"]=1;go("bookdetail");qzStart("p")');await sleep(300);
 ok("kuis halaman Iqro 4: soal dibangun dari isi buku",z("S")==="quiz"&&z("QZ.qs.length")>0);
 // gagal memuat: pesan jelas, tidak berpindah layar
 const F=await boot(base,{iqro_lock:"0"});F.w.eval('window.__t=[];(function(){const o=toast;toast=function(t){window.__t.push(String(t));return o(t)}})();loadBook26=()=>Promise.reject(new Error("x"))');
 F.w.eval('go("bookdetail");jl=5;pn=1;go("reader")');await sleep(150);
 ok("gagal memuat: toast 'belum bisa dimuat' dan tetap di layar semula",F.w.eval("window.__t").some(t=>/belum bisa dimuat/.test(t))&&F.w.eval("S")==="bookdetail");F.w.close();
 // muat ulang di pembaca Iqro 3 -> tunggu data, kembali ke halaman yang sama
 const R=await boot(base,{iqro_lock:"0"},{reload:{s:"reader",j:3,p:5}});
 ok("muat ulang di Iqro 3 hal 5: kembali ke pembaca setelah data dimuat",R.w.eval("S")==="reader"&&R.w.eval("jl")===3&&R.w.eval("pn")===5&&R.w.eval("BOOK26")===true&&!!R.w.document.querySelector(".pp"));R.w.close();
 const R1=await boot(base,{iqro_lock:"0"},{reload:{s:"reader",j:1,p:7}});
 ok("muat ulang di Iqro 1: langsung tampil, data Iqro 2-6 tetap tidak dimuat",R1.w.eval("S")==="reader"&&R1.w.eval("pn")===7&&R1.w.eval("BOOK26")===false);R1.w.close();
 Z.w.close();

 console.log("11. Fitur lazy (pengaturan, profil) dimuat belakangan");
 const Y=await boot(base,{},{lazy:true,saveData:true});const y=x=>Y.w.eval(x);const sc=n=>[...Y.w.document.scripts].some(t=>t.src.includes(n));
 ok("di awal: berkas fitur lazy belum dimuat & layarnya belum ada",!sc("views/theme.js")&&!sc("views/profile.js")&&!sc("share-profile.js")&&["profile","theme"].every(n=>y("V."+n)===undefined)&&y("Object.keys(featDone).length")===0);
 ok("share.css belum dimuat & kotak bagikan tetap tersembunyi",!Y.w.document.querySelector('link[href*="share.css"]')&&Y.w.document.getElementById("shareProfileModal").hasAttribute("hidden"));
 ok("mode hemat data: tidak memuat di latar belakang",await (async()=>{await sleep(2800);return y("Object.keys(featDone).length")===0})());
 y('go("profile")');await sleep(700);
 ok("buka Profil: fitur dimuat lalu layar tampil",y("S")==="profile"&&typeof y("V.profile")==="function"&&y("featDone.profil")===true&&/Profil|profil/.test(Y.w.document.getElementById("app").innerHTML)&&!!Y.w.document.querySelector('link[href*="share.css"]'));
 ok("Profil: urutan berkas benar (share-profile setelah profile)",y("typeof openShareProfileModal")==="function");
 const shp=Y.w.document.querySelector('[data-act="shp"]');ok("Profil: tombol bagikan ada",!!shp);if(shp){shp.click();await sleep(80);ok("tombol bagikan membuka kotak (CSS lazy bekerja)",Y.w.document.getElementById("shareProfileModal").classList.contains("open"))}
 y('closeShareProfileModal&&closeShareProfileModal()');
 y('go("theme")');await sleep(700);
 ok("buka Tampilan: kartu 'Mode hemat' dari perf.js ikut muncul (onFeature)",y("S")==="theme"&&/Mode hemat/.test(Y.w.document.getElementById("app").innerHTML)&&/Uji kelancaran/.test(Y.w.document.getElementById("app").innerHTML));
 y('go("target")');await sleep(150);ok("Target belajar tampil dan saklar kunci ada",y("S")==="target"&&/Kunci level berurutan/.test(Y.w.document.getElementById("app").innerHTML));
 // gagal memuat
 const Yf=await boot(base,{},{lazy:true,saveData:true});Yf.w.eval('window.__t=[];(function(){const o=toast;toast=function(t){window.__t.push(String(t));return o(t)}})();loadFeature=()=>Promise.reject(new Error("x"))');
 Yf.w.eval('go("badges")');await sleep(150);
 ok("gagal memuat: toast 'belum bisa dimuat' dan tetap di Home",Yf.w.eval("window.__t").some(t=>/Belum bisa dimuat/.test(t))&&Yf.w.eval("S")==="home");Yf.w.close();
 // muat ulang di layar lazy
 const Yr=await boot(base,{},{lazy:true,saveData:true,reload:{s:"progress",j:1,p:1}});
 ok("muat ulang di layar Progres: tunggu fitur lalu tampil di layar yang sama",Yr.w.eval("S")==="progress"&&typeof Yr.w.eval("V.progress")==="function");Yr.w.close();
 // pemuatan di latar belakang saat menganggur
 const Yp=await boot(base,{},{lazy:true});await sleep(3600);
 ok("tanpa mode hemat: sisa fitur dimuat saat menganggur (buka layar pertama kali jadi instan)",Yp.w.eval("Object.keys(LAZY).every(k=>featDone[k]===true)"));Yp.w.close();
 Y.w.close();

 console.log("12. Peti hadiah di peta + pembeku streak");
 const K=await boot(base,{iqro_lock:"1"});const k=x=>K.w.eval(x);const day=n=>k(`(()=>{const d=new Date();d.setDate(d.getDate()-${n});return dk(d)})()`);
 k('iqDN={};iqQZ={};CH={};FZ={used:{},chk:""};coins=100;jl=1;pn=1;go("books")');
 const nChest=k("chList(1).length");
 ok("jalur Iqro 1: peti tiap 5 level, tidak di level terakhir (5,10,..,30 = 6 peti)",nChest===6&&k("JSON.stringify(chList(1))")==="[5,10,15,20,25,30]"&&k("chList(2).length")===5);
 ok("peta menggambar semua level + 6 peti (simpul = level + peti)",K.w.document.querySelectorAll(".pmc").length===6&&K.w.document.querySelectorAll(".pmn").length===k("JL[1].n"));
 const tops=[...K.w.document.querySelectorAll(".pmc,.pmn")].map(x=>x.style.top);ok("tidak ada dua simpul bertumpuk di posisi yang sama",new Set(tops).size===tops.length);
 ok("awal: semua peti terkunci (belum lulus level)",[...K.w.document.querySelectorAll(".pmc")].every(x=>x.classList.contains("lk")));
 K.w.document.querySelector('.pmc[data-m="5"]').click();await sleep(60);
 ok("ketuk peti terkunci: dialog 'masih terkunci' + isi peti",/Peti masih terkunci/.test(K.w.document.getElementById("m").innerHTML)&&/10 koin/.test(K.w.document.getElementById("m").innerHTML));
 K.w.document.querySelector('#m [data-act="mclose"].btn')&&K.w.document.querySelector('#m [data-act="mclose"].btn').click();
 k('iqQZ["p1-5"]={s:2}');ok("2 bintang belum cukup (min. 3): peti tetap terkunci",k("chState(1,5)")==="lk");
 k('iqQZ["p1-5"]={s:3,r:3,n:4};render()');ok("lulus level 5: peti siap dibuka (bergoyang) dan ada tulisan BUKA",k("chState(1,5)")==="rd"&&K.w.document.querySelector('.pmc[data-m="5"]').classList.contains("rd")&&/BUKA/.test(K.w.document.querySelector('.pmc[data-m="5"]').innerHTML));
 k("coins=100");K.w.document.querySelector('.pmc[data-m="5"]').click();await sleep(80);
 ok("buka peti 5: +10 koin, tersimpan, dialog 'Peti terbuka'",k("coins")===110&&k("CH['c1-5']")===1&&K.w.localStorage.getItem("iqro_chest")==='{"c1-5":1}'&&/Peti terbuka/.test(K.w.document.getElementById("m").innerHTML));
 K.w.document.querySelector('#m [data-act="mclose"].btn')&&K.w.document.querySelector('#m [data-act="mclose"].btn').click();
 K.w.document.querySelector('.pmc[data-m="5"]').click();await sleep(40);
 ok("peti yang sudah dibuka tidak bisa diambil lagi (koin tetap)",k("coins")===110&&k("chState(1,5)")==="op"&&K.w.document.querySelector('.pmc[data-m="5"]').classList.contains("op"));
 ok("isi peti deterministik: 5=10 koin, 10=15 koin+pembeku, 15=20, 20=10+pembeku",k("chReward(1,5).coins")===10&&k("chReward(1,10).coins")===15&&k("chReward(1,10).freeze")===1&&k("chReward(1,15).coins")===20&&k("chReward(1,15).freeze")===0&&k("chReward(1,20).freeze")===1&&k("chReward(2,5).coins")===12);
 ok("css peti tersedia",/\.pmc\.rd\{animation/.test(fs.readFileSync(path.join(ROOT,"src/assets/css/components.css"),"utf8")));
 // pembeku streak
 const setStudy=(arr)=>k("iqT={"+arr.map(n=>'"'+day(n)+'":120').join(",")+"}");
 const earn=n=>{k("CH={}");for(let i=1;i<=n;i++)k(`CH["c1-${i*10}"]=1`);k('FZ={used:{},chk:""}')};   /* peti 10,20,.. masing-masing memberi 1 pembeku */
 earn(1);ok("1 peti pembeku dibuka = 1 pembeku dimiliki",k("fzEarned()")===1&&k("fzOwned()")===1);
 setStudy([3,2]);ok("streak putus karena kemarin terlewat (belum ada pembeku dipakai)",k("streakN()")===0);
 ok("fzApply menutup 1 hari yang terlewat",k("fzApply()")===1&&k("fzOwned()")===0&&k("FZ.used[dk(new Date(Date.now()-864e5))]")===1&&k("streakN()")===3,"streak="+k("streakN()"));
 ok("pemeriksaan hanya sekali sehari",k("fzApply()")===0);
 earn(1);setStudy([4,3]);ok("terlewat 2 hari tapi hanya 1 pembeku: tidak dipakai (tidak terbuang), streak putus",k("fzApply()")===0&&k("fzOwned()")===1&&k("streakN()")===0);
 earn(2);setStudy([4,3]);ok("terlewat 2 hari dengan 2 pembeku: keduanya dipakai, streak tersambung",k("fzApply()")===2&&k("fzOwned()")===0&&k("streakN()")===4,"streak="+k("streakN()"));
 earn(1);setStudy([]);ok("tanpa streak sebelumnya: pembeku tidak dipakai",k("fzApply()")===0&&k("fzOwned()")===1);
 earn(1);setStudy([1,2,3]);ok("kemarin belajar: tidak perlu pembeku",k("fzApply()")===0&&k("fzOwned()")===1&&k("streakN()")===3);
 earn(1);setStudy([2]);k("FZ.used={};iqT[dk()]=120");ok("hari ini sudah belajar tetapi kemarin terlewat: pembeku menutup kemarin",k("fzApply()")===1&&k("streakN()")===3,"streak="+k("streakN()"));
 earn(1);setStudy([3,2]);k("fzApply()");ok("bestStreak ikut menghitung hari terlindungi (3 = 2 hari belajar + 1 hari dibekukan)",k("bestStreak()")===3,"best="+k("bestStreak()"));
 // tampilan
 earn(1);k("FZ.used={};go('home')");ok("Home menampilkan jumlah pembeku di kartu streak",/snow|M12 2v20/.test(K.w.document.getElementById("app").innerHTML)&&/>1<\/span>/.test(K.w.document.getElementById("app").innerHTML));
 k("go('progress')");ok("Progres menyebut pembeku pada kartu streak",/1 pembeku/.test(K.w.document.getElementById("app").innerHTML));
 K.w.close();
 // dipulihkan saat dibuka + dialog otomatis saat pembeku dipakai
 const d2=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
 const KB=await boot(base,{iqro_chest:'{"c1-10":1}',iqro_time:JSON.stringify({[d2(2)]:120,[d2(3)]:120})});await sleep(900);
 ok("dibuka setelah terlewat 1 hari dengan pembeku: otomatis dipakai + dialog 'Streakmu aman'",KB.w.eval("FZ.used[dk(new Date(Date.now()-864e5))]")===1&&/Streakmu aman/.test(KB.w.document.getElementById("m").innerHTML)&&KB.w.localStorage.getItem("iqro_freeze").includes("chk"));
 ok("pembeku & peti dipulihkan dari penyimpanan",KB.w.eval("CH['c1-10']")===1&&KB.w.eval("fzOwned()")===0);KB.w.close();
 const KC=await boot(base,{iqro_chest:'{"x":1,"c9-99":1,"c1-5":1}',iqro_freeze:'{"used":{"bukan-tanggal":1,"2026-01-01":1},"chk":"ngawur"}'});
 ok("data peti/pembeku rusak disaring (hanya yang valid dipakai)",JSON.stringify(KC.w.eval("CH"))==='{"c1-5":1}'&&JSON.stringify(KC.w.eval("FZ.used"))==='{"2026-01-01":1}'&&KC.w.eval("FZ.chk")===""||KC.w.eval("FZ.chk").length===10);KC.w.close();
 // sinkronisasi: gabungan, tidak ada yang hilang
 const KM=await boot(base,{},{cloud:CFG});const mg2=(l,c)=>JSON.parse(JSON.stringify(KM.w.eval(`CL.merge(${JSON.stringify(l)},${JSON.stringify(c)})`)));
 let mm=mg2({iqro_chest:'{"c1-5":1}',iqro_freeze:'{"used":{"2026-12-01":1},"chk":"2026-12-02"}'},{iqro_chest:'{"c1-10":1}',iqro_freeze:'{"used":{"2026-12-03":1},"chk":"2026-12-04"}'});
 ok("gabung peti: union dari dua HP",mm.iqro_chest==='{"c1-5":1,"c1-10":1}'||(JSON.parse(mm.iqro_chest)["c1-5"]===1&&JSON.parse(mm.iqro_chest)["c1-10"]===1));
 ok("gabung pembeku: hari terlindungi union, pemeriksaan terbaru menang",Object.keys(JSON.parse(mm.iqro_freeze).used).sort().join()==="2026-12-01,2026-12-03"&&JSON.parse(mm.iqro_freeze).chk==="2026-12-04");
 ok("kunci peti & pembeku termasuk daftar sinkron",KM.w.eval("CL.KEYS.includes('iqro_chest')&&CL.KEYS.includes('iqro_freeze')"));KM.w.close();

 console.log("13. Toast: satu baris, gambar reaksi 36 px");
 const TT=await boot(base,{});
 TT.w.eval('toast("Mode hemat aktif","benar")');
 const tn=TT.w.document.getElementById("t");
 ok("toast reaksi: ada gambar 36 px di satu baris",!!tn.querySelector('img[src*="reaksi/benar"]')&&/width:36px/.test(tn.querySelector("img").getAttribute("style")||"")&&/nowrap/.test(tn.getAttribute("style")||""));
 ok("toast reaksi: teks pesan benar",/Mode hemat aktif/.test(tn.textContent));
 TT.w.eval('toast("Biasa","benar")');ok("toast: pesan baru menggantikan pesan lama",/Biasa/.test(tn.textContent)&&!/Mode hemat/.test(tn.textContent));
 TT.w.eval('toast("Halaman terakhir","benar")');TT.w.eval('toast("Halaman terakhir","benar")');TT.w.eval('toast("Halaman terakhir","benar")');
 ok("toast sama tidak diulang dalam 3 detik",TT.w.eval("tLast")==="benar|Halaman terakhir");TT.w.eval('toast("Pesan lain","benar")');ok("pesan berbeda tetap tampil",/Pesan lain/.test(tn.textContent));
 TT.w.close();
 console.log("14. Onboarding tanpa akun + Ulangi");
 {const O=await boot(base,{},{login:false,cloud:CFG}),o=x=>O.w.eval(x),q=x=>O.w.document.querySelector(x),tap=async x=>{q(x).click();await sleep(120)};
  const next=async()=>tap('.ob-foot [data-act="obnext"]'),pick=async(k,v)=>tap('[data-k="'+k+'"][data-v="'+v+'"]');
  await tap('[data-act="obstart"]');await next();
  ok("onboarding: tombol Lanjutkan mati sebelum memilih",q(".ob-btn").disabled);
  ok("onboarding: hanya 7 langkah, tanpa tanya sumber",o("OB_STEPS.length")===7&&!/Dari mana/.test(O.w.document.body.textContent));
  await pick("level",0);await next();await pick("why","quran");await pick("why","salat");await next();
  await pick("goal",3);await next();await tap('.ob-link');await pick("start","new");await tap('[data-act="obbegin"]');await sleep(1900);
  ok("onboarding: langsung masuk pelajaran pertama",o("S")==="wizard"&&o("QZ.jl")===1&&o("QZ.pn")===1);
  ok("onboarding: target & jawaban tersimpan",o("goal")===3&&O.w.localStorage.getItem("iqro_goal")==="3"&&JSON.parse(O.w.localStorage.getItem("iqro_ob")).why.length===2);
  {const P=await boot(base,{},{login:false,cloud:CFG}),p=x=>P.w.eval(x);p('go("onboard");obTest()');await sleep(900);
   for(let k=0;k<2;k++){p('obAnswer(OB.test.qs[OB.test.i].opts.indexOf(OB.test.qs[OB.test.i].ans))');await sleep(60)}
   ok("tes penempatan: Iqro 1 benar semua -> lanjut ke soal Iqro 2",p("OB.test&&OB.test.j")===2);
   p('obAnswer(-1)');await sleep(1900);ok("tes penempatan: belum tahu -> mulai di Iqro 2 halaman 1",p("S")==="wizard"&&p("QZ.jl")===2&&p("QZ.pn")===1,p("S"));
   ok("tes penempatan tanpa galat",P.errs.length===0,P.errs.slice(0,2).join(" | "));P.w.close()}
  const simpan={iqro_acc:O.w.localStorage.getItem("iqro_acc"),iqro_ses:O.w.localStorage.getItem("iqro_ses")};
  const O2=await boot(base,simpan,{login:false,cloud:CFG});ok("tamu dibuka lagi: langsung Home, tidak diminta login",O2.w.eval("S")==="home");O2.w.close();
  o('QZ.right=QZ.qs.length;QZ.res=QZ.qs.map(()=>true);qzFinish()');await sleep(100);await tap('[data-act="qzdone"]');
  ok("lulus level pertama: ditawari simpan akun",o("S")==="save");
  o('wzStart(1,1);QZ.ph=1;QZ.lives=1;wzJudge(false,null);wzJudge(false,null)');
  ok("jawaban salah masuk daftar Ulangi",o("msDue().length")===1&&!!O.w.localStorage.getItem("iqro_miss"));
  await tap('[data-act="qznext"]');ok("nyawa habis: layar Nyawa habis",/Nyawa habis/.test(q("#app").innerHTML));
  o('go("review")');
  for(let i=0;i<2;i++){o('rvStart()');o('(function(){const q=RV.qs[RV.i];RV.pick=q.opts.indexOf(q.ans);const m=MS[q.k];if(m){m.c=m.c+1;m.t=Date.now();msSave()}})()');o('RV.i++;RV.pick=-1;if(RV.i>=RV.qs.length)misDone("ulang")')}
  ok("Ulangi: benar 2 kali = keluar dari daftar",o("msDue().length")===0);
  ok("gabung Ulangi: perubahan terbaru menang",JSON.parse(o(`CL.merge({iqro_miss:'{"a":{"c":0,"t":1}}'},{iqro_miss:'{"a":{"c":2,"t":2}}'})`).iqro_miss).a.c===2);
  ok("onboarding & Ulangi tanpa galat",O.errs.length===0,O.errs.slice(0,2).join(" | "));O.w.close()}
 console.log("15. Profil, misi, notifikasi, audio");
 {const P=await boot(base),x=c=>P.w.eval(c),q=c=>P.w.document.querySelector(c),tap=async c=>{q(c).click();await sleep(100)},html=()=>q("#app").innerHTML;
  x('go("account")');await sleep(150);q("#acn").value="Aisyah";await tap('[data-act="acg"][data-g="P"]');ok("ganti panggilan: nama yang diketik tidak hilang",q("#acn").value==="Aisyah");await tap('[data-act="acsave"]');
  ok("nama & Akhwat tersimpan",x("U.name")==="Aisyah"&&x("U.g")==="P"&&JSON.parse(P.w.localStorage.getItem("iqro_acc")).g==="P");
  x('go("daily")');await sleep(150);ok("misi: awalnya belum ada yang selesai",!/>Selesai</.test(html())&&!q('[data-act="misclaim"]'));
  x('coins=0;misDone("baca");render()');await tap('[data-act="misclaim"]');x('misClaim("baca")');ok("misi: koin diberikan sekali",x("coins")===10&&/>Selesai</.test(html()));
  x('go("notifications")');await sleep(150);ok("notifikasi: tanpa data contoh",!/Iqro 2/.test(html())&&!/jam lalu/.test(html())&&/Hadiah harian/.test(html()));
  ok("audio: fitur suara dihapus (tanpa layar audio, tombol dengar, TTS)",x('typeof V.audio')==="undefined"&&x('typeof say')==="undefined"&&!/Pengaturan audio/.test((x('go("profile")'),await sleep(150),html())));
  ok("tanpa galat",P.errs.length===0,P.errs.slice(0,2).join(" | "));P.w.close()}
 w.close();srv.close();
 console.log("\n"+(fail?"GAGAL: ":"LOLOS: ")+pass+" lulus, "+fail+" gagal");process.exit(fail?1:0)
})().catch(e=>{console.error(e);process.exit(1)});
