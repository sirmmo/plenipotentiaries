import json,sys
fn=sys.argv[1]; pts=[tuple(map(float,p.split(','))) for p in sys.argv[2:]]
d=json.load(open(fn))
def inring(x,y,r):
    c=False;n=len(r)
    for i in range(n):
        x1,y1=r[i][:2];x2,y2=r[i-1][:2]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: c=not c
    return c
for (x,y) in pts:
    hit=[]
    for f in d['features']:
        g=f['geometry']
        if not g: continue
        polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
        for p in polys:
            if inring(x,y,p[0]): hit.append((f['properties'].get('name'),f['properties'].get('scalerank'),len(p[0])))
    print((x,y),hit[:3])
