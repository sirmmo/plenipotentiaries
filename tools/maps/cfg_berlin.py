"""Base map of the Congress of Berlin (1878): the Balkans, Anatolia and the Caucasus, Vienna to Kars."""
MAPS = {
    "berlin": dict(
        bbox=(10.5, 34.0, 45.0, 49.0),
        land=["ne_10m_land.geojson"],
        lakes=["ne_10m_lakes.geojson", "ne_10m_lakes_europe.geojson"],
        rivers=["ne_10m_rivers_lake_centerlines.geojson"],
        land_tol=0.35, lake_tol=0.35, river_tol=0.5,
        min_island=6.0, min_lake=9.0,
        groups={
            "Danube": ["Danube", "Donau", "Dunav", "Dunărea", "Duna"],
            "Sava": ["Sava"], "Drina": ["Drina"], "Morava": ["Morava", "Velika Morava"],
            "Maritsa": ["Maritsa", "Evros", "Meriç"], "Vardar": ["Vardar", "Axios"],
            "Struma": ["Struma"], "Prut": ["Prut", "Prut River"], "Dniester": ["Dniester"],
            "Dnieper": ["Dnieper", "Dnepr", "Dnipro"], "Po": ["Po"], "Adige": ["Adige"],
            "Tisza": ["Tisza"], "Kızılırmak": ["Kızılırmak"], "Euphrates": ["Euphrates", "Firat"],
            "Tigris": ["Tigris"], "Aras": ["Aras", "Araks"], "Kura": ["Kura"], "Çoruh": ["Çoruh", "Coruh"],
            "Sakarya": ["Sakarya"], "Don": ["Don"],
        },
        skip_river=[],
        keep=[(24.0, 35.3), (33.4, 35.1), (14.4, 35.9), (19.85, 39.62), (20.7, 38.3), (26.0, 39.2),
              (26.2, 38.3), (27.9, 36.2), (14.0, 37.5), (9.0, 40.0), (25.4, 37.1), (24.9, 37.4)],
        cities={"Wien": (16.37, 48.21), "Konstantinopel": (28.98, 41.01), "Sofia": (23.32, 42.70),
                "Beograd": (20.46, 44.79), "București": (26.10, 44.43), "Athina": (23.73, 37.98),
                "Sarajevo": (18.41, 43.86), "Kars": (43.10, 40.60), "Batumi": (41.64, 41.64),
                "Nicosia": (33.36, 35.17), "Roma": (12.48, 41.89), "Odessa": (30.73, 46.48)},
        ohm_tol=0.4, ohm_min_area=2.0,
    ),
}
