# Map of the Peace of Utrecht (1712-1714): western Europe from Lisbon and Gibraltar to Vienna and
# Berlin, with Sicily and Sardinia. The American cessions (Newfoundland, Acadia, Hudson Bay, St Kitts)
# are off the map: in the scenario they are clauses without a place (DATA.md, U-SIMPLIFICATIONS).
MAPS = {
    "utrecht": dict(
        bbox=(-10.2, 35.4, 17.6, 54.2),
        land=["ne_10m_land.geojson", "ne_10m_minor_islands.geojson"],
        lakes=["ne_10m_lakes.geojson", "ne_10m_lakes_europe.geojson"],
        rivers=["ne_10m_rivers_lake_centerlines.geojson"],
        land_tol=0.5, lake_tol=0.5, river_tol=0.7,
        min_island=6.0, min_lake=8.0,
        groups={
            "Rhine": ["Rhine", "Rhein", "Rhin", "Nederrijn", "Lek", "Waal"],
            "Meuse": ["Maas", "Meuse"], "Scheldt": ["Schelde", "Escaut"],
            "Danube": ["Danube", "Donau"], "Elbe": ["Elbe"], "Main": ["Main"],
            "Po": ["Po"], "Rhône": ["Rhône"], "Loire": ["Loire"], "Seine": ["Seine"],
            "Garonne": ["Garonne"], "Ebro": ["Ebro"], "Tagus": ["Tagus", "Tajo", "Tejo"],
            "Douro": ["Duero", "Douro"], "Guadalquivir": ["Guadalquivir"], "Moselle": ["Moselle", "Mosel"],
        },
        skip_river=[],
        # Minorca, Majorca, Gibraltar's rock, Sardinia, Sicily, Corsica, Elba, Malta kept
        keep=[(4.1, 39.95), (2.95, 39.6), (-5.35, 36.13), (9.0, 40.0), (14.0, 37.5), (9.0, 42.1),
              (10.25, 42.78), (14.4, 35.9), (1.4, 38.9)],
        cities={"Utrecht": (5.12, 52.09), "Rastatt": (8.20, 48.86), "Paris": (2.35, 48.86),
                "London": (-0.13, 51.51), "Madrid": (-3.70, 40.42), "Wien": (16.37, 48.21),
                "Barcelona": (2.17, 41.39), "Gibraltar": (-5.35, 36.14), "Lisboa": (-9.14, 38.72),
                "Torino": (7.69, 45.07), "Napoli": (14.27, 40.85), "Palermo": (13.36, 38.12),
                "Berlin": (13.40, 52.52), "Den Haag": (4.30, 52.08)},
        ohm_tol=0.5, ohm_min_area=2.0,
    ),
}
