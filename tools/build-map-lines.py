# Builds the map lines (data/map.json: coasts, lakes, rivers, borders, countries) and adds today's
# country to each place in data/places.json. Lines: Natural Earth 1:10m (public domain). The Dead Sea
# and the Sea of Galilee are traced from land heights (Terrain Tiles on AWS).
# Needs numpy, pillow, scipy, shapely and contourpy. Download these .geojson files first:
#   ne_10m_admin_0_countries, ne_10m_land, ne_10m_lakes, ne_10m_minor_islands, ne_10m_rivers_lake_centerlines
# Run: python3 tools/build-map-lines.py <folder with the Natural Earth files>
import json,math,numpy as np,sys
from shapely.geometry import shape,box,LineString,Polygon,Point,MultiPolygon
from shapely.ops import unary_union
from shapely.strtree import STRtree
import contourpy
from scipy.ndimage import gaussian_filter
from PIL import Image
import os,urllib.request
SRC=sys.argv[1]
os.makedirs(SRC+'/tiles',exist_ok=True)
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

R=box(-10,10,66,47); HL=box(33.8,29.2,36.6,34.8)
L=lambda n:json.load(open(f'{SRC}/{n}.geojson'))['features']
def delta(c):
    o=[];pa=pb=0
    for lo,la in c:
        a,b=round(la*1000),round(lo*1000)
        if o and a==pa and b==pb: continue
        o+=[a-pa,b-pb];pa,pb=a,b
    return o
def smart(coords,far,near):
    # Douglas-Peucker with a finer tolerance inside the Holy Land
    out=[];run=[];
    def flush(fine):
        if len(run)>1: out.extend(LineString(run).simplify(near if fine else far).coords[:-1])
        elif run: out.extend(run[:0])
    cur=None
    for p in coords:
        f=33.8<p[0]<36.6 and 29.2<p[1]<34.8
        if cur is None: cur=f
        run.append(p[:2])
        if f!=cur: flush(cur); run=[p[:2]]; cur=f
    flush(cur); out.append(tuple(coords[-1][:2])); return out
polys=lambda g:[] if g.is_empty else [x for x in (g.geoms if hasattr(g,'geoms') else [g]) if x.geom_type=='Polygon']
land=[]
for f in L('ne_10m_land')+L('ne_10m_minor_islands'):
    for p in polys(shape(f['geometry']).buffer(0).intersection(R)):
        if p.area<.0006: continue
        r=smart(list(p.exterior.coords),.012,.002)
        if len(r)>3: land.append(delta(r))
        for h in p.interiors:
            if Polygon(h).area>.05: land.append(delta(smart(list(h.coords),.012,.002)))
# lakes: kept natural ones; Dead Sea and Galilee from heights
lakes=[]
for f in L('ne_10m_lakes'):
    if f['properties']['name'] in('Eğirdir','Beyşehir','Lake Sevan','Lake Urmia','Lake Tuz','Lake Van'):
        for p in polys(shape(f['geometry'])): lakes.append(delta(smart(list(p.exterior.coords),.015,.003)))
def contour(lo0,lo1,la0,la1,level,z=10):
    x0,x1=int((lo0+180)/360*2**z),int((lo1+180)/360*2**z);y0,y1=int(merc(la1,2**z)),int(merc(la0,2**z))
    M=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),np.float32)
    for x in range(x0,x1+1):
        for y in range(y0,y1+1): M[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=tile(z,x,y)[2]
    n=256*2**z; lon=(np.arange(M.shape[1])+.5+x0*256)/n*360-180
    lat=np.degrees(np.arctan(np.sinh(np.pi*(1-2*(np.arange(M.shape[0])+.5+y0*256)/n))))
    ls=[l for l in contourpy.contour_generator(lon,lat,gaussian_filter(M,1.2)).lines(level) if len(l)>50 and np.hypot(*(l[0]-l[-1]))<.002]
    p=max((Polygon(l) for l in ls),key=lambda p:p.area); print(level,p.bounds,p.area); return p
for a in ((35.3,35.7,30.85,31.85,-398),(35.45,35.7,32.65,32.95,-208)):
    p=contour(*a); lakes.append(delta(list(p.exterior.simplify(.0015).coords)))
for f in L('ne_10m_lakes'):
    if f['properties']['name']=='Dead Sea':
        for p in polys(shape(f['geometry'])):
            if p.bounds[1]<31.15: lakes.append(delta(list(p.exterior.simplify(.002).coords)))
rivers=[]
KEEP=('Nile','Damietta','Rosetta','Rashid','Dumyat','Euphrates','Tigris','Shatt','Jordan','Orontes','Asi','Litani','Yarmuk','Halys','Kızıl','Kizil','Gediz','Menderes','Danube','Tiber','Tevere','Po','Sakarya','Karun','Aras','Karkheh','Murat','Firat','Dicle','Balikh','Khabur','Khābūr','Great Zab','Zab','Diyala','Vardar','Axios','Rhône','Rhone','Strymon','Struma','Araks','Ceyhan','Seyhan','Göksu')
names=set()
for f in L('ne_10m_rivers_lake_centerlines'):
    if not f['geometry']: continue
    p=f['properties'];nm=(p.get('name_en') or p.get('name') or '');g=shape(f['geometry']).intersection(R)
    if g.is_empty: continue
    names.add(nm)
    if not any(k in nm for k in KEEP) or p['featurecla']=='Lake Centerline' and 'Nasser' in nm: continue
    for l in (g.geoms if hasattr(g,'geoms') else [g]):
        if l.geom_type=='LineString': rivers.append([1 if any(k in nm for k in('Nile','Euphrates','Tigris','Jordan','Shatt','Firat','Dicle','Danube')) else 0]+delta(smart(list(l.coords),.01,.002)))
C={}
full={}
for f in L('ne_10m_admin_0_countries'):
    g=shape(f['geometry']).buffer(0).intersection(R)
    if g.is_empty: continue
    n=f['properties']['NAME_EN'] ; full[n]=g
def merge(a,bs):
    for b in bs:
        k=[x for x in full if x==b]
        for x in k: full[a]=full[a].union(full.pop(x)).buffer(0)
merge('Cyprus',['Turkish Republic of Northern Cyprus','Northern Cyprus','Cyprus No Mans Area','Dhekelia','Akrotiri','United Nations Buffer Zone in Cyprus','Akrotiri and Dhekelia','Dhekelia Cantonment','Akrotiri Sovereign Base Area','Dhekelia Sovereign Base Area'])
pal=[k for k in full if 'Palestin' in k][0]; p=full.pop(pal)
full['West Bank']=p.intersection(box(34.8,31,36,33)); full['Gaza']=p.intersection(box(34,31,34.7,32))
# land borders only
import itertools
border=[]
ks=list(full); 
for a,b in itertools.combinations(ks,2):
    if full[a].distance(full[b])<1e-9:
        i=full[a].intersection(full[b].buffer(1e-6)); 
        i=full[a].boundary.intersection(full[b].buffer(2e-4))
        from shapely.ops import linemerge
        i=linemerge([x for x in (i.geoms if hasattr(i,'geoms') else [i]) if x.geom_type=='LineString'] ) if not i.is_empty else i
        for l in (i.geoms if hasattr(i,'geoms') else [i]):
            if l.geom_type=='LineString' and l.length>.01: border.append(delta(smart(list(l.coords),.015,.004)))
cs={}
for k,g in full.items():
    ps=[p for p in polys(g) if p.area>max(.02,g.area*.02) or k in('Malta','Gaza')]
    cs[k]=[delta(list(p.exterior.simplify(.01 if k in('Israel','West Bank','Gaza','Lebanon','Jordan') else .04).coords)) for p in ps]
out={'land':land,'lakes':lakes,'rivers':rivers,'borders':border,'countries':cs}
D='data/'
json.dump(out,open(D+'map.json','w'),separators=(',',':'),ensure_ascii=False)
print({k:len(json.dumps(v,separators=(',',':'))) for k,v in out.items()})
pl=json.load(open(D+'places.json'))
un={}
for q in pl['places']:
    pt=Point(q[2],q[1]); 
    best=min(full,key=lambda k:full[k].distance(pt)); 
    c=best if full[best].distance(pt)<.6 else ''
    if c=='Israel' and q[1]>32.69 and q[2]>(35.67 if q[1]>33.2 else 35.64): c='Golan Heights'
    if abs(q[1]-31.777)<.012 and abs(q[2]-35.234)<.016: c='Jerusalem'
    if q[5]=='body of water' : pass
    q[8:]=[c]; un[c]=un.get(c,0)+1
print(un)
s=json.dumps(pl,separators=(',',':'),ensure_ascii=False); open(D+'places.json','w').write(s); print(len(s))
