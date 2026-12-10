"""Join a base map and its OpenHistoricalMap states into a scenario's map.json.

usage: python3 -I merge.py <out_dir>/<map>.json <out_dir>/<map>-ohm.json game/<scenario>/map.json
"""
import json, sys

base, ohm, dest = sys.argv[1], sys.argv[2], sys.argv[3]
doc = json.load(open(base))
states = json.load(open(ohm))
KEEP = ("name", "name_en", "ohm_relation", "start_date", "end_date", "d")
doc["states"] = [{k: s.get(k) for k in KEEP} for s in (states["states"] if isinstance(states, dict) else states)]
doc["credits"] = ["Made with Natural Earth. Free vector and raster map data @ naturalearthdata.com.",
                  "© OpenHistoricalMap contributors, CC0"]
with open(dest, "w") as f:
    json.dump(doc, f, ensure_ascii=False, separators=(",", ":"))
print(dest, len(doc["states"]), "states")
