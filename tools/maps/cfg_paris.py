# Map of the Paris Peace Conference (1919): from London and Paris to Warsaw, Memel and Belgrade,
# with the Adriatic. Shandong, the German colonies and the Pacific islands are off the map: in the
# scenario they are clauses without a place (DATA.md, P-SIMPLIFICATIONS).
MAPS = {
    "paris": dict(
        bbox=(-4.6, 40.8, 25.0, 57.2),
        land=["ne_10m_land.geojson"],
        lakes=["ne_10m_lakes.geojson", "ne_10m_lakes_europe.geojson"],
        rivers=["ne_10m_rivers_lake_centerlines.geojson"],
        land_tol=0.6, lake_tol=0.5, river_tol=0.7,
        min_island=8.0, min_lake=9.0,
        groups={
            "Rhine": ["Rhine", "Rhein", "Rhin", "Nederrijn", "Lek", "Waal"],
            "Danube": ["Danube", "Donau"], "Elbe": ["Elbe"], "Oder": ["Oder"], "Vistula": ["Vistula"],
            "Po": ["Po"], "Main": ["Main"], "Meuse": ["Maas", "Meuse"], "Moselle": ["Moselle", "Mosel"],
            "Seine": ["Seine"], "Neman": ["Neman"], "Sava": ["Sava"], "Thames": ["Thames"],
        },
        skip_river=[],
        # Rügen, Zealand, Funen, Lolland, Bornholm, Corsica, Elba, Krk/Cres, Brač, Hvar, Korčula
        keep=[(13.42, 54.45), (11.8, 55.5), (10.4, 55.3), (11.4, 54.75), (14.9, 55.1),
              (9.0, 42.1), (10.25, 42.78), (14.6, 45.05), (14.4, 44.8), (16.6, 43.32), (16.65, 43.15),
              (16.9, 42.95)],
        cities={"Paris": (2.35, 48.86), "London": (-0.13, 51.51), "Berlin": (13.40, 52.52),
                "Warszawa": (21.01, 52.23), "Roma": (12.50, 41.90), "Beograd": (20.46, 44.82),
                "Bruxelles": (4.35, 50.85), "Danzig": (18.65, 54.35), "Fiume": (14.44, 45.33),
                "Strasbourg": (7.75, 48.58), "Wien": (16.37, 48.21)},
        ohm_tol=0.6, ohm_min_area=3.0,
    ),
}
