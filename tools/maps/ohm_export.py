"""Export OHM relation geometries (Overpass `out geom`) to projected SVG paths.

usage: python3 -I ohm_export.py <map> <geom.json> <out_dir> [exclude_ids,...]
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build as B  # noqa: E402

TOL = {"vienna": 0.6, "lodi": 0.25}
MIN_AREA = {"vienna": 3.0, "lodi": 1.0}
PALETTE = ["#e8c07d", "#9fc28a", "#d99a9a", "#a7b8de", "#d6b4e0", "#c9d97a", "#f0a868", "#8fd0c8",
           "#e0e090", "#b9a37e", "#e3a6c4", "#9db0a0"]


def assemble(ways):
    """ways: list of coordinate lists (lon,lat). Returns (closed rings, n_open_chains)."""
    rings, chains = [], []
    for w in ways:
        if len(w) < 2:
            continue
        if w[0] == w[-1] and len(w) > 3:
            rings.append(w[:])
        else:
            chains.append(w[:])
    changed = True
    while changed and chains:
        changed = False
        i = 0
        while i < len(chains):
            c = chains[i]
            if c[0] == c[-1] and len(c) > 3:
                rings.append(c); chains.pop(i); changed = True; continue
            j = i + 1
            merged = False
            while j < len(chains):
                d = chains[j]
                if c[-1] == d[0]:
                    c = c + d[1:]
                elif c[-1] == d[-1]:
                    c = c + d[::-1][1:]
                elif c[0] == d[-1]:
                    c = d + c[1:]
                elif c[0] == d[0]:
                    c = d[::-1] + c[1:]
                else:
                    j += 1; continue
                chains.pop(j); chains[i] = c; merged = True; changed = True
                break
            if not merged:
                i += 1
    return rings, chains


def repair(chains, maxgap=0.3):
    """Greedily join leftover open chains by nearest endpoints (straight gap segments)."""
    rings, gaps = [], []
    chains = [c[:] for c in chains]
    def dist(a, b):
        return ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** 0.5
    while chains:
        c = chains.pop(0)
        while True:
            best = (dist(c[-1], c[0]), -1, False)
            for j, d in enumerate(chains):
                for rev in (False, True):
                    e = d[::-1] if rev else d
                    g = dist(c[-1], e[0])
                    if g < best[0]:
                        best = (g, j, rev)
            g, j, rev = best
            if g > maxgap:
                break
            gaps.append(g)
            if j < 0:
                rings.append(c + [c[0]]); break
            d = chains.pop(j)
            c = c + (d[::-1] if rev else d)
        else:
            continue
    return rings, gaps


def main():
    mp, gfile, out = sys.argv[1], sys.argv[2], sys.argv[3]
    exclude = set(int(x) for x in sys.argv[4].split(",")) if len(sys.argv) > 4 and sys.argv[4] else set()
    cfg = B.MAPS[mp]
    bb = cfg["bbox"]
    proj, P = B.proj_factory(bb)
    data = json.load(open(gfile))
    states, report = [], []
    for e in data["elements"]:
        if e.get("type") != "relation" or e["id"] in exclude:
            continue
        t = e.get("tags", {})
        outer, inner = [], []
        for m in e.get("members", []):
            if m.get("type") != "way" or "geometry" not in m:
                continue
            pts = [(g["lon"], g["lat"]) for g in m["geometry"] if g]
            (inner if m.get("role") == "inner" else outer).append(pts) if m.get("role") in ("outer", "inner", "") else None
        ro, ch_o = assemble(outer)
        ri, ch_i = assemble(inner)
        gaps = []
        if ch_o:
            rr, g = repair(ch_o); ro += rr; gaps += g
        if ch_i:
            rr, g = repair(ch_i); ri += rr; gaps += g
        open_o, open_i = len(ch_o), len(ch_i)
        polys = []
        for ring in ro + ri:
            if not B.ring_bbox_hit(ring, bb):
                continue
            c = B.clip_ring(ring, bb)
            if len(c) < 3:
                continue
            pr = [P(x, y) for x, y in c]
            if B.area(pr) < cfg.get('ohm_min_area', MIN_AREA.get(mp, 2.0)):
                continue
            s = B.dp_ring(pr, cfg.get('ohm_tol', TOL.get(mp, 0.4)))
            if len(s) >= 3:
                polys.append(s)
        d = B.to_path(polys, True)
        area_in = sum(B.area(p) for p in polys)
        report.append((e["id"], t.get("name"), t.get("admin_level"), t.get("start_date"), t.get("end_date"),
                       len(ro), len(ri), open_o + open_i, round(area_in), len(d), [round(x * 111, 1) for x in gaps]))
        if not d:
            continue
        states.append({"name": t.get("name"), "name_en": t.get("name:en"), "ohm_relation": e["id"],
                       "admin_level": t.get("admin_level"), "start_date": t.get("start_date"),
                       "end_date": t.get("end_date"), "d": d})
        if gaps:
            states[-1]["repaired_gaps_km"] = [round(x * 111, 1) for x in gaps]
    states.sort(key=lambda s: -len(s["d"]))
    doc = {"projection": proj, "fillRule": "evenodd", "states": states,
           "credits": "© OpenHistoricalMap contributors, CC0"}
    with open(os.path.join(out, mp + "-ohm.json"), "w") as f:
        json.dump(doc, f, ensure_ascii=False, separators=(",", ":"))
    for r in sorted(report, key=lambda r: -r[8]):
        print(r)
    # overlay preview on the base map
    base = json.load(open(os.path.join(out, mp + ".json")))
    W, H = proj["width"], proj["height"]
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %g %g" width="%d" height="%d">' % (W, H, W * 1.6, H * 1.6),
           '<defs><clipPath id="land"><path d="%s" clip-rule="evenodd"/></clipPath></defs>' % base["land"],
           '<rect width="100%" height="100%" fill="#a9c8dc"/>',
           '<path d="%s" fill="#f4efe2" fill-rule="evenodd"/>' % base["land"]]
    labels = []
    for i, s in enumerate(states):
        svg.append('<path d="%s" fill="%s" fill-opacity="0.85" fill-rule="evenodd" stroke="#333" stroke-width="0.6"/>' % (s["d"], PALETTE[i % len(PALETTE)]))
    svg.append('<path d="%s" fill="none" stroke="#555" stroke-width="0.4"/>' % base["land"])
    svg.append('<path d="%s" fill="#a9c8dc" fill-rule="evenodd"/>' % base["lakes"])
    for r in base["rivers"]:
        svg.append('<path d="%s" fill="none" stroke="#2f6fa0" stroke-width="0.8"/>' % r["d"])
    import re
    for s in states:
        nums = [float(v) for v in re.findall(r"-?[\d.]+", s["d"].split("z")[0].split("l")[0])]
        # label at the bbox centre of the largest ring (approx: absolute walk)
        xs, ys = [], []
        m = re.match(r"M(-?[\d.]+) (-?[\d.]+)l([^z]*)z", s["d"])
        if m:
            x, y = float(m.group(1)), float(m.group(2))
            vals = [float(v) for v in re.findall(r"-?\d*\.?\d+", m.group(3))]
            xs.append(x); ys.append(y)
            for k in range(0, len(vals) - 1, 2):
                x += vals[k]; y += vals[k + 1]; xs.append(x); ys.append(y)
            cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
            fs = 9 if len(s["d"]) > 1500 else 6
            labels.append('<text x="%.1f" y="%.1f" font-size="%d" text-anchor="middle" font-family="sans-serif" fill="#111">%s</text>' % (cx, cy, fs, (s["name_en"] or s["name"]).replace("&", "&amp;")))
    svg += labels
    svg.append("</svg>")
    with open(os.path.join(out, mp + "-ohm-preview.svg"), "w") as f:
        f.write("\n".join(svg))
    print("states", len(states), "bytes", os.path.getsize(os.path.join(out, mp + "-ohm.json")))


if __name__ == "__main__":
    main()
