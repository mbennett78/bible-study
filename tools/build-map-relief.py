# Paints the land under the maps (img/maps/*.webp) from real heights: hills shaded, wet land green,
# desert sand. Heights: Terrain Tiles on AWS (SRTM, GMTED2010, ETOPO1).
# Needs numpy, pillow and scipy, and Natural Earth's ne_10m_rivers_lake_centerlines.geojson.
# Run: python3 tools/build-map-relief.py <folder with the Natural Earth files> world near land city
import json,math,os,sys,io,concurrent.futures as cf,urllib.request
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import gaussian_filter,map_coordinates
SRC=sys.argv[1]; OUT='img/maps'; which=sys.argv[2:]
os.makedirs(SRC+'/tiles',exist_ok=True)
AREAS={ # name: lon0,lon1,lat0,lat1,px per degree of longitude, zoom, quality, exaggeration
 'world':(-10,66,10,47,22,5,62,9),
 'near':(9,50,27.5,43,85,7,62,4),
 'land':(32,37.6,28,34.7,400,10,62,2),
 'city':(35.195,35.275,31.75,31.81,11000,14,72,1.0)}
rivers=json.load(open(f'{SRC}/ne_10m_rivers_lake_centerlines.geojson'))['features']
def tile(z,x,y):
    p=f'{SRC}/tiles/{z}_{x}_{y}.png'
    if not os.path.exists(p):
        for k in range(4):
            try:
                b=urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',timeout=30).read(); open(p,'wb').write(b); break
            except Exception as e: err=e
    a=np.asarray(Image.open(p).convert('RGB')).astype(np.float32)
    return x,y,a[...,0]*256+a[...,1]+a[...,2]/256-32768
def merc(lat,n): 
    r=np.radians(lat); return (1-np.log(np.tan(r)+1/np.cos(r))/np.pi)/2*n
DES=[[[33.9,36.9],[35.2,38.6],[34.9,41],[32.6,43.2],[30.6,45.6],[29.6,47.4],[27,49],[22,50.5],[10,52],[10,43],[18,41],[24.5,38],[27.5,35.6],[29.4,35.2],[31,36.2]],
 [[31.0,34.4],[30.95,32.7],[30,32.5],[28,33],[27.7,34.2],[29.5,34.95],[30.9,35.35],[31.25,34.9]],
 [[31.7,24],[31,27],[30.6,29.5],[29.8,30.8],[27.5,30.4],[25.5,32.0],[22,31],[10,30],[10,-10],[32.5,-5],[34,3],[34,9],[31,12],[30,18],[31.5,21]],
 [[29.8,32.4],[27.5,33.6],[24,35.4],[18,37.5],[18,33],[24,33],[26,33],[28,31.2]],
 [[31.75,35.42],[31.75,35.55],[31.0,35.6],[30.0,35.4],[29.5,35.05],[30.6,35.1],[31.2,35.25]],
 [[36,52],[35,57],[30,61],[27,60],[29,54],[33,51.5]]]
def ramp(e,stops):
    xs=[s[0] for s in stops]; return np.stack([np.interp(e,xs,[s[1][i] for s in stops]) for i in range(3)],-1)
def hexs(l): return [(a,tuple(int(h[i:i+2],16) for i in (0,2,4))) for a,h in l]
GREEN=hexs([(-430,'cfcba0'),(-200,'d3d3a6'),(0,'d5dab0'),(150,'dcdcb4'),(500,'e3d9b2'),(1000,'dfcda2'),(1800,'d0b88c'),(2800,'c3ab85'),(4000,'f0ebe0')])
SAND=hexs([(-430,'e2cfa0'),(0,'eeddb4'),(500,'ebd6a8'),(1000,'e0c698'),(1800,'cfb084'),(2800,'bf9f76')])
for name in which:
    lo0,lo1,la0,la1,ppd,z,q,ex=AREAS[name]
    mid=math.radians((la0+la1)/2); W=round((lo1-lo0)*ppd); H=round((la1-la0)*ppd/math.cos(mid))
    n=256*2**z; X0=int((lo0+180)/360*2**z)-1; X1=int((lo1+180)/360*2**z)+1
    Y0=int(merc(la1,2**z))-1; Y1=int(merc(la0,2**z))+1
    M=np.zeros(((Y1-Y0+1)*256,(X1-X0+1)*256),np.float32)
    with cf.ThreadPoolExecutor(24) as ex_:
        for x,y,a in ex_.map(lambda t:tile(z,*t),[(x,y) for x in range(X0,X1+1) for y in range(Y0,Y1+1)]): M[(y-Y0)*256:(y-Y0+1)*256,(x-X0)*256:(x-X0+1)*256]=a
    lat=la1-(np.arange(H)+.5)/H*(la1-la0); lon=lo0+(np.arange(W)+.5)/W*(lo1-lo0)
    yy=merc(lat,n)-Y0*256-.5; xx=(lon+180)/360*n-X0*256-.5
    E=map_coordinates(M,np.meshgrid(yy,xx,indexing='ij'),order=1).astype(np.float32); del M
    if name=='city': E=gaussian_filter(E,5)
    L=np.maximum(E,-430) if name in('land','city') else np.where(E<0,np.maximum(E,-30),E)
    mpp=111320*math.cos(mid)/ppd
    def shade(S,k):
        gy,gx=np.gradient(S,mpp); s=np.zeros_like(S)
        for az,w in ((315,.6),(270,.2),(0,.2)):
            a=math.radians(az); al=math.radians(45)
            nx,ny=-gx*k,-gy*k; nz=1/np.sqrt(1+nx*nx+ny*ny)
            s+=w*np.maximum(0,(nx*math.sin(a)*math.cos(al)+ -(ny*math.cos(a))*math.cos(al)+math.sin(al))*nz)
        return s/math.sin(math.radians(45))
    s=.6*shade(L,ex)+.4*shade(gaussian_filter(L,4),ex*1.6)
    m=Image.new('L',(W//2,H//2),0); d=ImageDraw.Draw(m)
    P=lambda la,lo:((lo-lo0)*ppd/2,(la1-la)/(la1-la0)*H/2)
    for poly in DES: d.polygon([P(*c) for c in poly],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(max(3,ppd*.12) if name!='city' else 0))
    g=Image.new('L',m.size,0); d=ImageDraw.Draw(g)
    for f in rivers:
        nm=(f['properties'].get('name_en') or f['properties'].get('name') or '')
        if any(k in nm for k in('Nile','Damietta','Rosetta','Euphrates','Tigris','Shatt','Jordan')) and f['geometry']:
            ge=f['geometry']; 
            for ln in (ge['coordinates'] if ge['type']=='MultiLineString' else [ge['coordinates']]):
                d.line([P(b,a) for a,b in ln],fill=255,width=max(2,int(ppd*(.09))),joint='curve')
    if name!='city': d.polygon([P(*c) for c in [(30.1,31.2),(30.9,30.2),(31.4,30.3),(31.5,31.8),(31.0,32.1),(30.6,31.9)]],fill=255)
    g=g.filter(ImageFilter.GaussianBlur(max(2,ppd*.035) if name!='city' else 0))
    sand=np.asarray(m.resize((W,H))).astype(np.float32)/255*(1-.9*np.asarray(g.resize((W,H))).astype(np.float32)/255)
    if name=='city': sand[:]=.35
    c=ramp(L if name!='city' else np.interp(L,[600,830],[0,1000]),GREEN)*(1-sand[...,None])+ramp(L if name!='city' else np.interp(L,[600,830],[0,1000]),SAND)*sand[...,None]
    k=np.clip(.35+.65*s,.45,1.22)[...,None]; sh=np.array([1,.985,.96])
    c=np.where(k<1,c*(k+(1-k)*np.array([.16,.08,.05])),c+(255-c)*(k-1)*1.6)
    im=Image.fromarray(np.clip(c,0,255).astype(np.uint8)); im.save(f'{OUT}/{name}.webp',quality=q,method=6)
    print(name,W,H,os.path.getsize(f'{OUT}/{name}.webp')//1024,'KB')
