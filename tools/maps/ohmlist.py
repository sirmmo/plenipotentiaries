import json,sys
yr=int(sys.argv[2])
d=json.load(open(sys.argv[1]))
def y(s,default):
    if not s: return default
    s=s.strip().lstrip('~')
    neg=s.startswith('-'); s=s.lstrip('-')
    try: v=int(s.split('-')[0])
    except: return default
    return -v if neg else v
rows=[]
for e in d['elements']:
    t=e.get('tags',{})
    a,b=y(t.get('start_date'),-99999),y(t.get('end_date'),99999)
    rows.append((a<=yr<=b, e['id'],t.get('name'),t.get('admin_level'),t.get('start_date'),t.get('end_date'),t.get('type')))
print(len(rows),'relations;', sum(r[0] for r in rows),'valid in',yr)
for r in sorted(rows,key=lambda r:(not r[0],str(r[2]))):
    if r[0] or len(sys.argv)>3: print(r[1:])
