import json,sys
fn,lo0,lo1,la0,la1=sys.argv[1],*map(float,sys.argv[2:6])
d=json.load(open(fn))
def coords(g):
    t=g['type'];c=g['coordinates']
    if t=='LineString': return [c]
    if t=='MultiLineString': return c
    if t=='Polygon': return c
    if t=='MultiPolygon': return [r for p in c for r in p]
    return []
from collections import defaultdict
agg=defaultdict(lambda:[0,None,None])
for f in d['features']:
    if not f['geometry']: continue
    n=0
    for r in coords(f['geometry']):
        n+=sum(1 for x,y in r if lo0<=x<=lo1 and la0<=y<=la1)
    if n:
        p=f['properties'];k=(p.get('name'),p.get('featurecla'))
        a=agg[k];a[0]+=n;a[1]=p.get('scalerank');a[2]=p.get('min_zoom')
print(len(d['features']), list(d['features'][0]['properties'].keys())[:40])
for k,v in sorted(agg.items(),key=lambda kv:-kv[1][0]): print(k,v)
