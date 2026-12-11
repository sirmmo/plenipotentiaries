# Map of the Peace of Westphalia (1643-1648): from Catalonia and Pinerolo to Stockholm, from the
# Channel to Vienna and Prague. Münster and Osnabrück, the two seats of the congress, sit in the
# middle; Candia (Crete), where Venice fought the Turks, is off the map (DATA.md, W-SIMPLIFICATIONS).
MAPS = {
    "westphalia": dict(
        bbox=(-1.0, 40.6, 21.5, 60.2),
        land=["ne_10m_land.geojson", "ne_10m_minor_islands.geojson"],
        lakes=["ne_10m_lakes.geojson", "ne_10m_lakes_europe.geojson"],
        rivers=["ne_10m_rivers_lake_centerlines.geojson"],
        land_tol=0.5, lake_tol=0.5, river_tol=0.7,
        min_island=6.0, min_lake=8.0,
        groups={
            "Rhine": ["Rhine", "Rhein", "Rhin", "Nederrijn", "Lek", "Waal"],
            "Meuse": ["Maas", "Meuse"], "Scheldt": ["Schelde", "Escaut"],
            "Danube": ["Danube", "Donau"], "Elbe": ["Elbe"], "Oder": ["Oder"], "Weser": ["Weser"],
            "Ems": ["Ems"], "Main": ["Main"], "Vistula": ["Vistula"], "Moselle": ["Moselle", "Mosel"],
            "Po": ["Po"], "Rhône": ["Rhône"], "Seine": ["Seine"], "Loire": ["Loire"],
            "Ebro": ["Ebro"], "Vltava": ["Vltava"],
        },
        skip_river=[],
        # Rügen, Usedom, Wollin, the Danish isles, Bornholm, Gotland, Öland, Corsica, Sardinia, Elba, Majorca
        keep=[(13.42, 54.45), (14.0, 54.0), (14.6, 53.95), (11.8, 55.5), (10.4, 55.3), (11.4, 54.75),
              (14.9, 55.1), (18.5, 57.5), (16.6, 56.7), (9.0, 42.1), (9.0, 40.9), (10.25, 42.78),
              (2.95, 39.6)],
        cities={"Münster": (7.63, 51.96), "Osnabrück": (8.05, 52.28), "Paris": (2.35, 48.86),
                "Wien": (16.37, 48.21), "Praha": (14.42, 50.09), "Stockholm": (18.07, 59.33),
                "Den Haag": (4.30, 52.08), "Bruxelles": (4.35, 50.85), "Barcelona": (2.17, 41.39),
                "München": (11.58, 48.14), "Berlin": (13.40, 52.52), "Dresden": (13.74, 51.05),
                "Venezia": (12.33, 45.44), "København": (12.57, 55.68)},
        ohm_tol=0.5, ohm_min_area=2.0,
    ),
}
