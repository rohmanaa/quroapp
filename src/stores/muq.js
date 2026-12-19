/* Progres Muqaddimah: tiap unit selesai atau belum, bintang terbaik. Unit berikutnya terbuka setelah unit sebelumnya selesai. */
let MQS=(()=>{try{const v=JSON.parse(localStorage.getItem("iqro_muq"));if(v&&typeof v==="object"&&v.u)return v}catch(e){}return{u:{}}})();
const muqSave=()=>{try{localStorage.setItem("iqro_muq",JSON.stringify(MQS))}catch(e){}};
const muqDone=n=>!!(MQS.u[n]&&MQS.u[n].done);
const muqStars=n=>(MQS.u[n]&&MQS.u[n].stars)||0;
const muqOpen=n=>n===1||muqDone(n-1);
const muqCount=()=>MQ_UNITS.filter(u=>muqDone(u.n)).length;
function muqFinish(n,wrong){const st=wrong===0?3:wrong<=2?2:1;const old=muqStars(n);MQS.u[n]={done:true,stars:Math.max(st,old)};muqSave()}
