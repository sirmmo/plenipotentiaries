"""Build base-map JSON + preview SVG from Natural Earth GeoJSON (plain Python, no deps).

usage: python3 -I build.py <map> <dl_dir> <out_dir>
"""
import json, math, sys, os

MAPS = {
    "vienna": dict(
        bbox=(1.5, 36.5, 27.5, 61.5),
        land=["ne_10m_land.geojson"],
        lakes=["ne_10m_lakes.geojson", "ne_10m_lakes_europe.geojson"],
        # europe supplement's "Oder"/"Elbe" pieces are really Opava/Orlice headwaters: main file only
        rivers=["ne_10m_rivers_lake_centerlines.geojson"],
        land_tol=0.6, lake_tol=0.5, river_tol=0.7,
        min_island=8.0, min_lake=9.0,
        groups={
            "Rhine": ["Rhine", "Rhein", "Rhin", "Nederrijn", "Lek", "Waal"],
            "Danube": ["Danube", "Donau"],
            "Elbe": ["Elbe"], "Oder": ["Oder"], "Vistula": ["Vistula"],
            "Po": ["Po"], "Weser": ["Weser"], "Main": ["Main"],
            "Meuse": ["Maas"], "Rhône": ["Rhône"], "Bug": ["Bug"],
            "Neman": ["Neman"], "Dnieper": ["Dnieper", "Dnepr", "Dnipro"],
            "Inn": ["Inn"], "Adige": ["Adige"],
        },
        # (dataset-suffix, name) pairs to skip (wrong segment / duplicate)
        skip_river=[("europe", "Adige")],
        keep=[(13.42, 54.45), (11.8, 55.5), (10.4, 55.3), (11.4, 54.75), (14.9, 55.1),
              (10.25, 42.78), (10.9, 42.36), (19.85, 39.62), (9.0, 42.1), (9.0, 40.0), (14.0, 37.5)],
        cities={"Wien": (16.37, 48.21), "Paris": (2.35, 48.86), "Berlin": (13.40, 52.52),
                "Warszawa": (21.01, 52.23), "Roma": (12.50, 41.90), "Milano": (9.19, 45.46),
                "København": (12.57, 55.68), "Stockholm": (18.07, 59.33), "Dresden": (13.74, 51.05),
                "Napoli": (14.27, 40.85), "Venezia": (12.33, 45.44)},
    ),
    "lodi": dict(
        bbox=(6.3, 40.3, 16.2, 46.8),
        land=["ne_10m_land.geojson", "ne_10m_minor_islands.geojson"],
        lakes=["ne_10m_lakes.geojson", "ne_10m_lakes_europe.geojson"],
        rivers=["ne_10m_rivers_lake_centerlines.geojson", "ne_10m_rivers_europe.geojson"],
        land_tol=0.2, lake_tol=0.15, river_tol=0.35,
        min_island=6.0, min_lake=1.0,
        groups={
            "Po": ["Po"], "Adda": ["Adda"], "Oglio": ["Oglio"], "Mincio": ["Mincio"],
            "Adige": ["Adige"], "Ticino": ["Ticino"], "Brenta": ["Brenta"], "Piave": ["Piave"],
            "Arno": ["Arno"], "Tiber": ["Tevere"], "Serchio": ["Serchio"],
            "Tagliamento": ["Tagliamento"], "Reno": ["Reno"], "Volturno": ["Volturno"],
            "Garigliano": ["Sacco"], "Sesia": ["Sesia"], "Tanaro": ["Tanaro"],
        },
        skip_river=[("europe", "Adige")],
        keep=[(10.25, 42.78), (10.9, 42.36), (9.0, 42.1), (9.0, 40.6), (14.25, 40.55),
              (13.93, 40.73), (9.83, 43.03), (9.9, 43.43), (10.1, 42.59), (10.32, 42.33), (10.04, 42.73)],
        cities={"Milano": (9.19, 45.46), "Lodi": (9.50, 45.31), "Venezia": (12.33, 45.44),
                "Firenze": (11.26, 43.77), "Roma": (12.50, 41.90), "Napoli": (14.27, 40.85),
                "Genova": (8.93, 44.41), "Bologna": (11.34, 44.49), "Torino": (7.69, 45.07),
                "Mantova": (10.79, 45.16)},
    ),
}
# lakes that did not exist at the scenario date (modern reservoirs), by approx. centroid
DROP_LAKES = [(6.35, 44.50, "Serre-Poncon (1960)"), (24.2, 54.9, "Kauno marios (1959)")]
RESERVOIR_OK = {"Mjøsa"}

# More maps, one file each (cfg_<map>.py defining MAPS = {"<map>": dict(...)}), so scenarios can be
# added without touching this file.
import glob as _glob, importlib.util as _ilu, os as _os
for _f in sorted(_glob.glob(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "cfg_*.py"))):
    _spec = _ilu.spec_from_file_location(_os.path.basename(_f)[:-3], _f)
    _m = _ilu.module_from_spec(_spec)
    _spec.loader.exec_module(_m)
    MAPS.update(_m.MAPS)


def proj_factory(bbox):
    lon0, lat0_, lon1, lat1 = bbox
    mid = (lat0_ + lat1) / 2
    c = math.cos(math.radians(mid))
    k = 1000.0 / ((lon1 - lon0) * c)
    p = dict(type="equirect", lonMin=lon0, latMax=lat1, lat0=mid, k=round(k, 6),
             width=1000.0, height=round((lat1 - lat0_) * k, 3))

    def f(lon, lat):
        return ((lon - lon0) * c * k, (lat1 - lat) * k)
    return p, f


# ---------- clipping ----------
def clip_ring(ring, bbox):
    xmin, ymin, xmax, ymax = bbox
    def clip(pts, inside, inter):
        out = []
        if not pts:
            return out
        prev = pts[-1]
        for cur in pts:
            if inside(cur):
                if not inside(prev):
                    out.append(inter(prev, cur))
                out.append(cur)
            elif inside(prev):
                out.append(inter(prev, cur))
            prev = cur
        return out
    def ix(x):
        return lambda a, b: (x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]))
    def iy(y):
        return lambda a, b: (a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y)
    pts = [tuple(p[:2]) for p in ring]
    if len(pts) > 1 and pts[0] == pts[-1]:
        pts = pts[:-1]
    pts = clip(pts, lambda p: p[0] >= xmin, ix(xmin))
    pts = clip(pts, lambda p: p[0] <= xmax, ix(xmax))
    pts = clip(pts, lambda p: p[1] >= ymin, iy(ymin))
    pts = clip(pts, lambda p: p[1] <= ymax, iy(ymax))
    return pts


def clip_line(line, bbox):
    """Liang-Barsky per segment; returns list of polylines inside bbox."""
    xmin, ymin, xmax, ymax = bbox
    out, cur = [], []
    for i in range(len(line) - 1):
        x0, y0 = line[i][:2]
        x1, y1 = line[i + 1][:2]
        dx, dy = x1 - x0, y1 - y0
        t0, t1 = 0.0, 1.0
        ok = True
        for p, q in ((-dx, x0 - xmin), (dx, xmax - x0), (-dy, y0 - ymin), (dy, ymax - y0)):
            if p == 0:
                if q < 0:
                    ok = False
                    break
            else:
                t = q / p
                if p < 0:
                    if t > t1: ok = False; break
                    if t > t0: t0 = t
                else:
                    if t < t0: ok = False; break
                    if t < t1: t1 = t
        if not ok:
            if cur: out.append(cur); cur = []
            continue
        a = (x0 + t0 * dx, y0 + t0 * dy)
        b = (x0 + t1 * dx, y0 + t1 * dy)
        if not cur:
            cur = [a]
        elif cur[-1] != a:
            out.append(cur); cur = [a]
        cur.append(b)
        if t1 < 1.0:
            out.append(cur); cur = []
    if cur:
        out.append(cur)
    return [c for c in out if len(c) >= 2]


# ---------- simplification ----------
def dp(pts, tol):
    if len(pts) < 3:
        return pts[:]
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    t2 = tol * tol
    while stack:
        a, b = stack.pop()
        ax, ay = pts[a]; bx, by = pts[b]
        dx, dy = bx - ax, by - ay
        L = dx * dx + dy * dy
        best, bi = -1, -1
        for i in range(a + 1, b):
            px, py = pts[i]
            if L == 0:
                d = (px - ax) ** 2 + (py - ay) ** 2
            else:
                t = ((px - ax) * dx + (py - ay) * dy) / L
                t = max(0, min(1, t))
                d = (px - ax - t * dx) ** 2 + (py - ay - t * dy) ** 2
            if d > best:
                best, bi = d, i
        if best > t2:
            keep[bi] = True
            stack.append((a, bi)); stack.append((bi, b))
    return [p for p, k in zip(pts, keep) if k]


def dp_ring(pts, tol):
    if len(pts) < 4:
        return pts
    # split at the point farthest from pts[0] so both anchors are real corners
    x0, y0 = pts[0]
    j = max(range(len(pts)), key=lambda i: (pts[i][0] - x0) ** 2 + (pts[i][1] - y0) ** 2)
    a = dp(pts[: j + 1], tol)
    b = dp(pts[j:] + [pts[0]], tol)
    return a[:-1] + b[:-1]


def area(r):
    s = 0.0
    for i in range(len(r)):
        x1, y1 = r[i - 1]; x2, y2 = r[i]
        s += x1 * y2 - x2 * y1
    return abs(s) / 2


def inring(x, y, r):
    c = False
    for i in range(len(r)):
        x1, y1 = r[i][:2]; x2, y2 = r[i - 1][:2]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


# ---------- path output ----------
def num(v):
    s = "%.1f" % v
    if s.endswith(".0"):
        s = s[:-2]
    if s == "-0":
        s = "0"
    return s


def to_path(polys, closed):
    """Absolute start, then relative 'l' steps computed from ROUNDED coords (no drift)."""
    parts = []
    for pts in polys:
        r = [(round(x * 10), round(y * 10)) for x, y in pts]
        dd = [r[0]]
        for p in r[1:]:
            if p != dd[-1]:
                dd.append(p)
        if closed and len(dd) > 1 and dd[-1] == dd[0]:
            dd.pop()
        if len(dd) < (3 if closed else 2):
            continue
        s = ["M%s %s" % (num(dd[0][0] / 10), num(dd[0][1] / 10)), "l"]
        steps = []
        for (ax, ay), (bx, by) in zip(dd, dd[1:]):
            steps.append("%s %s" % (num((bx - ax) / 10), num((by - ay) / 10)))
        s.append(" ".join(steps).replace(" -", "-"))
        if closed:
            s.append("z")
        parts.append("".join(s))
    return "".join(parts)


def geoms(fn):
    d = json.load(open(fn))
    for f in d["features"]:
        if f.get("geometry"):
            yield f["properties"], f["geometry"]


def polys_of(g):
    if g["type"] == "Polygon":
        return [g["coordinates"]]
    if g["type"] == "MultiPolygon":
        return g["coordinates"]
    return []


def lines_of(g):
    if g["type"] == "LineString":
        return [g["coordinates"]]
    if g["type"] == "MultiLineString":
        return g["coordinates"]
    return []


def ring_bbox_hit(r, bb):
    xs = [p[0] for p in r]; ys = [p[1] for p in r]
    return not (max(xs) < bb[0] or min(xs) > bb[2] or max(ys) < bb[1] or min(ys) > bb[3])


def build_polys(files, bb, P, tol, min_area, keep_pts, kind, stats):
    out = []
    accepted_geo = []  # original lon/lat outer rings already accepted (for lake dedupe)
    for fn in files:
        src = os.path.basename(fn)
        for props, g in geoms(fn):
            name = props.get("name")
            if kind == "lake":
                fc = props.get("featurecla")
                if (fc == "Reservoir" and name not in RESERVOIR_OK) or props.get("lke_type") == "R":
                    stats["reservoir_dropped"].append(name); continue
            for poly in polys_of(g):
                outer = poly[0]
                if not ring_bbox_hit(outer, bb):
                    continue
                cx = sum(p[0] for p in outer) / len(outer); cy = sum(p[1] for p in outer) / len(outer)
                if kind == "lake":
                    if any(abs(cx - dx) < 0.15 and abs(cy - dy) < 0.15 for dx, dy, _ in DROP_LAKES):
                        stats["anachronism_dropped"].append(name); continue
                    if "europe" in src and any(inring(cx, cy, r) for r in accepted_geo):
                        stats["dup_dropped"].append(name); continue
                if kind == "land" and "minor" in src and any(inring(cx, cy, r) for r in accepted_geo):
                    continue
                kept_this = False
                for ri, ring in enumerate(poly):
                    if not ring_bbox_hit(ring, bb):
                        continue
                    c = clip_ring(ring, bb)
                    if len(c) < 3:
                        continue
                    pr = [P(x, y) for x, y in c]
                    a = area(pr)
                    forced = ri == 0 and any(inring(kx, ky, ring) for kx, ky in keep_pts)
                    if a < min_area and not forced:
                        stats["small_dropped"] += 1; continue
                    s = dp_ring(pr, tol if not forced else min(tol, 0.3))
                    if len(s) < 3 or area(s) < 0.5 * min(a, min_area):
                        s = pr if len(pr) <= 12 else dp_ring(pr, 0.2)
                    out.append(s)
                    if ri == 0:
                        kept_this = True
                if kept_this:
                    accepted_geo.append(outer)
    return out


def build_rivers(files, bb, P, tol, groups, skip):
    lookup = {}
    for gname, names in groups.items():
        for n in names:
            lookup[n] = gname
    acc = {}
    for fn in files:
        src = os.path.basename(fn)
        for props, g in geoms(fn):
            if props.get("featurecla") != "River":
                continue
            n = props.get("name")
            if n not in lookup:
                continue
            if any(s in src and n == nm for s, nm in skip):
                continue
            for line in lines_of(g):
                for piece in clip_line(line, (bb[0], bb[1], bb[2], bb[3])):
                    pr = dp([P(x, y) for x, y in piece], tol)
                    acc.setdefault(lookup[n], []).append(pr)
    res = []
    for gname in groups:
        if gname in acc:
            d = to_path(acc[gname], closed=False)
            if d:
                res.append({"name": gname, "d": d})
    return res


def main():
    mp, dl, out = sys.argv[1], sys.argv[2], sys.argv[3]
    cfg = MAPS[mp]
    lon0, lat0, lon1, lat1 = cfg["bbox"]
    bb = (lon0, lat0, lon1, lat1)
    proj, P = proj_factory(cfg["bbox"])
    stats = {"small_dropped": 0, "reservoir_dropped": [], "anachronism_dropped": [], "dup_dropped": []}
    keep = cfg["keep"]
    land = build_polys([os.path.join(dl, f) for f in cfg["land"]], bb, P, cfg["land_tol"],
                       cfg["min_island"], keep, "land", stats)
    lstats = dict(stats); stats["small_dropped"] = 0
    lakes = build_polys([os.path.join(dl, f) for f in cfg["lakes"]], bb, P, cfg["lake_tol"],
                        cfg["min_lake"], [], "lake", stats)
    rivers = build_rivers([os.path.join(dl, f) for f in cfg["rivers"]], bb, P, cfg["river_tol"],
                          cfg["groups"], cfg["skip_river"])
    land_d = to_path(land, True)
    lakes_d = to_path(lakes, True)
    doc = {
        "projection": proj,
        "land": land_d,
        "lakes": lakes_d,
        "rivers": rivers,
        "fillRule": "evenodd",
        "credits": "Made with Natural Earth. Free vector and raster map data @ naturalearthdata.com.",
    }
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, mp + ".json"), "w") as f:
        json.dump(doc, f, ensure_ascii=False, separators=(",", ":"))
    W, H = proj["width"], proj["height"]
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %g %g" width="%d" height="%d">' % (W, H, W * 1.6, H * 1.6),
           '<rect width="100%" height="100%" fill="#a9c8dc"/>',
           '<path d="%s" fill="#efe6cf" fill-rule="evenodd" stroke="#6b5a3a" stroke-width="0.5"/>' % land_d,
           '<path d="%s" fill="#a9c8dc" fill-rule="evenodd" stroke="#3c6a8a" stroke-width="0.4"/>' % lakes_d]
    for r in rivers:
        svg.append('<path d="%s" fill="none" stroke="#2f6fa0" stroke-width="1" stroke-linejoin="round"><title>%s</title></path>' % (r["d"], r["name"]))
    # river labels at first point of the longest-ish path for checking
    for r in rivers:
        import re
        m = re.match(r"M(-?[\d.]+) (-?[\d.]+)", r["d"])
        if m:
            svg.append('<text x="%s" y="%s" font-size="%g" fill="#1b4a75" font-family="sans-serif">%s</text>' % (m.group(1), m.group(2), 9 if mp == "lodi" else 11, r["name"]))
    for name, (lo, la) in cfg["cities"].items():
        x, y = P(lo, la)
        svg.append('<circle cx="%.1f" cy="%.1f" r="2.5" fill="#a02020"/><text x="%.1f" y="%.1f" font-size="11" font-family="sans-serif" fill="#600">%s</text>' % (x, y, x + 4, y - 3, name))
    svg.append("</svg>")
    with open(os.path.join(out, mp + "-preview.svg"), "w") as f:
        f.write("\n".join(svg))
    print(mp, "proj", proj)
    print(" land rings", len(land), "bytes", len(land_d), "| lakes rings", len(lakes), "bytes", len(lakes_d),
          "| rivers", [r["name"] for r in rivers], "bytes", sum(len(r["d"]) for r in rivers))
    print(" dropped small islands", lstats["small_dropped"], "small lakes", stats["small_dropped"],
          "| reservoirs", sorted(set(map(str, stats["reservoir_dropped"])))[:20],
          "| anachronism", stats["anachronism_dropped"], "| dup", stats["dup_dropped"])


if __name__ == "__main__":
    main()
