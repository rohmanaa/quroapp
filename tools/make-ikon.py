"""Buat semua ikon QURO dari lembar gambar di tools/ikon-sumber/  (butuh: pip install pillow numpy).
Jalankan: python3 tools/make-ikon.py   lalu: node tools/make-sw.js

  logo-utama.webp       logo baru (kotak hijau penuh)       -> icons/* (ikon biasa) dan src/assets/ikon/logo.webp (dasar ikon streak)
  lembar-api.webp       4 lencana api + kapsul angka       -> src/assets/ikon/api-1..4.webp
  contoh-ikon-streak12  hanya contoh tampilan (tidak diproses)

Warna api sesuai streak diatur di src/services/app-icon.js (tabel AI_TIER)."""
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

# --- 4 lencana api
FL=Image.open(os.path.join(S,"lembar-api.webp")).convert("RGBA")
XF=[0,543,1067,1602,2172]
for i in range(4):
    f=trim(clean(FL.crop((XF[i],100,XF[i+1],600))),pad=3)
    f.thumbnail((400,400),Image.LANCZOS); f.save(os.path.join(A,"api-%d.webp"%(i+1)),quality=92,method=6)


# --- logo baru -> semua ikon
import base64,io
LG=Image.open(os.path.join(S,"logo-utama.webp")).convert("RGB")
def squircle(n,r=0.225):
    m=Image.new("L",(n*4,n*4),0); ImageDraw.Draw(m).rounded_rectangle((0,0,n*4-1,n*4-1),radius=int(n*4*r),fill=255); return m.resize((n,n),Image.LANCZOS)
def sq(n):
    b=LG.resize((n,n),Image.LANCZOS).convert("RGBA"); b.putalpha(squircle(n)); return b
LG.resize((256,256),Image.LANCZOS).save(os.path.join(A,"logo.webp"),quality=92,method=6)
sq(512).save(os.path.join(I,"icon-512.png"),optimize=True)
sq(192).save(os.path.join(I,"icon-192.png"),optimize=True)
sq(48).save(os.path.join(I,"favicon-48.png"),optimize=True)
LG.resize((180,180),Image.LANCZOS).save(os.path.join(I,"apple-touch-icon.png"),optimize=True)  # iOS memotong sudut sendiri
def maskable(n):  # gambar penuh; logo diperkecil ke zona aman 80% di atas warna latar yang sama
    px=LG.getpixel((4,4)); m=Image.new("RGB",(n,n),px); inner=int(n*0.82)
    m.paste(LG.resize((inner,inner),Image.LANCZOS),((n-inner)//2,(n-inner)//2)); return m
maskable(512).save(os.path.join(I,"maskable-512.png"),optimize=True); maskable(192).save(os.path.join(I,"maskable-192.png"),optimize=True)
b=io.BytesIO(); sq(64).save(b,"PNG",optimize=True)
open(os.path.join(I,"favicon.svg"),"w").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><image width="64" height="64" href="data:image/png;base64,%s"/></svg>'%base64.b64encode(b.getvalue()).decode())
print("selesai")
