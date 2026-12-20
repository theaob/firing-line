# Draws the launcher icon (an orange range target with a crosshair) at every Android density.
from PIL import Image, ImageDraw
import os
SIZES={'mdpi':48,'hdpi':72,'xhdpi':96,'xxhdpi':144,'xxxhdpi':192}
def icon(n):
    S=n*4;im=Image.new('RGBA',(S,S),(0,0,0,0));d=ImageDraw.Draw(im)
    d.rounded_rectangle([0,0,S-1,S-1],radius=S*.22,fill=(28,31,56,255))
    c=S/2
    for r,col in[(.36,(255,106,26)),(.29,(243,239,232)),(.22,(255,106,26)),(.15,(243,239,232)),(.08,(210,58,42))]:
        d.ellipse([c-r*S,c-r*S,c+r*S,c+r*S],fill=col+(255,))
    w=S*.028;g=S*.05;L=S*.44
    for x0,y0,x1,y1 in[(c-w,c-L,c+w,c-g),(c-w,c+g,c+w,c+L),(c-L,c-w,c-g,c+w),(c+g,c-w,c+L,c+w)]:
        d.rectangle([x0,y0,x1,y1],fill=(93,255,110,255),outline=(21,18,37,255),width=max(1,int(S*.008)))
    return im.resize((n,n),Image.LANCZOS)
for k,n in SIZES.items():
    os.makedirs(f'res/mipmap-{k}',exist_ok=True);icon(n).save(f'res/mipmap-{k}/ic_launcher.png')
icon(512).save('icon-512.png')
