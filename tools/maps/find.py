import json,sys,re
pat=re.compile(sys.argv[1],re.I)
for fn in sys.argv[2:]:
    d=json.load(open(fn))
    for f in d['features']:
        p=f['properties'];g=f['geometry']
        names=' | '.join(str(p.get(k)) for k in ('name','name_alt','name_en','name_it','name_de') if p.get(k))
        if not pat.search(names) or not g: continue
        c=g['coordinates']; pts=[pt for l in (c if g['type']=='MultiLineString' else [c]) for pt in l]
        xs=[x for x,y in pts]; ys=[y for x,y in pts]
        print(fn.split('/')[-1][:22], p.get('featurecla'), names, p.get('scalerank'), 'lon %.2f-%.2f lat %.2f-%.2f n=%d'%(min(xs),max(xs),min(ys),max(ys),len(pts)))
