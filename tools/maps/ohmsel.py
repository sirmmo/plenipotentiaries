import json,sys
fn,date,levels=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
def norm(s,default):
    if not s: return default
    s=s.strip()
    neg=s.startswith('-')
    if neg: s=s[1:]
    p=s.split('-'); y=int(p[0]); m=int(p[1]) if len(p)>1 and p[1] else 1; d=int(p[2]) if len(p)>2 and p[2] else 1
    return (-y if neg else y, m, d)
D=norm(date,None)
d=json.load(open(fn)); out=[]
for e in d['elements']:
    t=e.get('tags',{})
    if t.get('admin_level') not in levels: continue
    try: a=norm(t.get('start_date'),(-99999,1,1)); b=norm(t.get('end_date'),(99999,1,1))
    except Exception: continue
    if a<=D<b: out.append((e['id'],t.get('name'),t.get('admin_level'),t.get('start_date'),t.get('end_date'),t.get('name:en')))
for r in sorted(out,key=lambda r:r[1]): print(r)
print(','.join(str(r[0]) for r in out), file=sys.stderr)
