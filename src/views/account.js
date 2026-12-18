/* Ubah nama panggilan dan Ikhwan/Akhwat (tamu maupun akun) */
let ACG="";
V.account=()=>{const g=ACG||U.g||"L";return `<h1 class="text-3xl font-black">Nama & panggilan</h1><p class="text-mute text-xs font-bold mb-4">Dipakai di Beranda, avatar, dan Ranking.</p>
<input id="acn" maxlength="20" value="${esc(U.name)}" placeholder="Nama panggilan" class="${inp}">
<div class="grid grid-cols-2 gap-3 mt-4">${[["L","boy","Ikhwan","Laki-laki"],["P","girl","Akhwat","Perempuan"]].map(([v,i,t,sub])=>`<button data-act="acg" data-g="${v}" aria-pressed="${g===v}" class="rounded-[24px] p-3 ${g===v?"bg-card":"bg-soft"}" style="border:3px solid ${g===v?"var(--brand)":"transparent"}">${fe(i,"w-20 h-20 mx-auto")}<b class="block font-black">${t}</b><small class="text-mute font-bold">${sub}</small></button>`).join("")}</div>
<button data-act="acsave" class="btn w-full mt-6">Simpan</button>`};
document.addEventListener("click",e=>{const t=e.target.closest("[data-act=acg],[data-act=acsave]");if(!t)return;
  if(t.dataset.act==="acg"){const n=$("#acn").value;ACG=t.dataset.g;render();$("#acn").value=n;return}
  const name=$("#acn").value.trim().slice(0,20);if(!name)return toast("Isi nama panggilan dulu");
  U={...U,name,g:ACG||U.g||"L"};ACG="";try{localStorage.setItem("iqro_acc",JSON.stringify(U))}catch(x){}
  if(cloudOn()&&CL.signedIn())CL.saveProfile(U.name,U.g).then(ok=>{if(!ok)toast("Tersimpan di HP ini, belum terkirim ke akun")});
  toast("Profil diperbarui","berhasil");go("profile")});
