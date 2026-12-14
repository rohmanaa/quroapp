"""Buat semua ikon QURO dari lembar gambar di tools/ikon-sumber/  (butuh: pip install pillow numpy).
Jalankan: python3 tools/make-ikon.py   lalu: node tools/make-sw.js

  lembar-ekspresi.webp  10 ekspresi burung (2 baris x 5)  -> src/assets/ikon/dasar-*.webp (ikon dasar hijau, 256 px)
                                                              dan icons/* (ikon app biasa, tanpa api)
  lembar-api.webp       4 lencana api + kapsul angka       -> src/assets/ikon/api-1..4.webp
  contoh-ikon-streak12  hanya contoh tampilan (tidak diproses)

Ekspresi yang dipakai ikon sesuai streak ada di src/services/app-icon.js (tabel AI_TIER)."""
import os
import numpy as np
from PIL import Image, ImageDraw
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..")
S=os.path.join(R,"tools","ikon-sumber"); A=os.path.join(R,"src","assets","ikon"); I=os.path.join(R,"icons")
os.makedirs(A,exist_ok=True); os.makedirs(I,exist_ok=True)

def trim(im,th=40,pad=4):
    a=np.array(im)[...,3]; ys,xs=np.where(a>th)
    return im.crop((max(xs.min()-pad,0),max(ys.min()-pad,0),min(xs.max()+pad+1,im.width),min(ys.max()+pad+1,im.height)))
def clean(im,th=40):
    a=np.array(im); m=a[...,3]<=th; a[m]=0; return Image.fromarray(a)

# --- 10 ekspresi: baris 1 (semangat, bintang, keren, cinta, medali), baris 2 (marah, kesal, sedih, dingin, tidur)
NAMA=[["semangat","bintang","keren","cinta","medali"],["marah","kesal","sedih","dingin","tidur"]]
EX=Image.open(os.path.join(S,"lembar-ekspresi.webp")).convert("RGBA")
X1=[0,328,630,912,1215,1536]; X2=[0,308,630,912,1215,1536]; Y=[(140,500),(520,860)]
face={}
for r in range(2):
    xs=X1 if r==0 else X2
    for c in range(5):
        cell=clean(EX.crop((xs[c],Y[r][0],xs[c+1],Y[r][1])))
        f=trim(cell); face[NAMA[r][c]]=f
        g=f.copy(); g.thumbnail((512,512),Image.LANCZOS); g.save(os.path.join(A,"ekspresi-%s.webp"%NAMA[r][c]),quality=90,method=6)

# --- 4 lencana api
FL=Image.open(os.path.join(S,"lembar-api.webp")).convert("RGBA")
XF=[0,543,1067,1602,2172]
for i in range(4):
    f=trim(clean(FL.crop((XF[i],100,XF[i+1],600))),pad=3)
    f.thumbnail((400,400),Image.LANCZOS); f.save(os.path.join(A,"api-%d.webp"%(i+1)),quality=92,method=6)

# --- ikon dasar: kotak hijau gaya Duolingo + ekspresi
def squircle(n,r=0.225):
    m=Image.new("L",(n*4,n*4),0); ImageDraw.Draw(m).rounded_rectangle((0,0,n*4-1,n*4-1),radius=int(n*4*r),fill=255); return m.resize((n,n),Image.LANCZOS)
def bg(n):
    y=np.linspace(0,1,n)[:,None]; x=np.linspace(0,1,n)[None,:]
    t=np.clip(0.65*y+0.35*x,0,1)
    top=np.array([112,222,58]); bot=np.array([14,128,40])
    arr=(top[None,None,:]*(1-t[...,None])+bot[None,None,:]*t[...,None]).astype(np.uint8)
    return Image.fromarray(arr,"RGB").convert("RGBA")
def dasar(nama,n=1024):
    im=bg(n); f=face[nama]; w=min(int(n*0.84),int(n*0.80*f.width/f.height)); h=int(f.height*w/f.width)
    f=f.resize((w,h),Image.LANCZOS)
    x=(n-w)//2-int(n*0.03); y=n-h+int(n*0.05)
    im.alpha_composite(f,(x,y)); return im
for nm in face:
    d=dasar(nm).resize((256,256),Image.LANCZOS); d.save(os.path.join(A,"dasar-%s.webp"%nm),quality=90,method=6)

# --- ikon aplikasi biasa (tanpa api): ekspresi "semangat"
base=dasar("semangat")
def sq(n): 
    b=base.resize((n,n),Image.LANCZOS); b.putalpha(squircle(n)); return b
sq(512).save(os.path.join(I,"icon-512.png"),optimize=True)
sq(192).save(os.path.join(I,"icon-192.png"),optimize=True)
sq(48).save(os.path.join(I,"favicon-48.png"),optimize=True)
base.resize((180,180),Image.LANCZOS).convert("RGB").save(os.path.join(I,"apple-touch-icon.png"),optimize=True)  # iOS memotong sudut sendiri
# maskable: gambar penuh, wajah di dalam zona aman 80% tengah
def maskable(n):
    m=bg(n); inner=int(n*0.78); f=face["semangat"]; w=int(inner); h=int(f.height*w/f.width)
    f=f.resize((w,h),Image.LANCZOS); m.alpha_composite(f,((n-w)//2,n-h+int(n*0.02)-int(n*0.02))); return m.convert("RGB")
maskable(512).save(os.path.join(I,"maskable-512.png"),optimize=True); maskable(192).save(os.path.join(I,"maskable-192.png"),optimize=True)
# favicon.svg: gambar kecil di dalam SVG
import base64,io
b=io.BytesIO(); sq(64).save(b,"PNG",optimize=True)
open(os.path.join(I,"favicon.svg"),"w").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><image width="64" height="64" href="data:image/png;base64,%s"/></svg>'%base64.b64encode(b.getvalue()).decode())
print("selesai")
