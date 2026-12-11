# Plenipotentiaries

*Plenipotenziari* · [Italiano](README.it.md)

**The war is over. The peace is not.** A game of diplomacy at the end of a war: you are a power's
envoy at a peace congress, with secret instructions from your sovereign, and your score is how much
of them you get into the treaty everyone signs. The armies still stand where the ceasefire left them.

Six congresses, from real, sourced history ([DATA.md](DATA.md)):

- **The Peace of Westphalia, 1643–1648.** The Emperor, France, Sweden, Spain and the Dutch Republic
  at two tables, Münster and Osnabrück; Venice mediating; Bavaria, Brandenburg and the Estates; the
  Holy See protesting from outside. Alsace, Pomerania, Dutch independence, the year 1624, the eighth
  electorate.
- **The Peace of Lodi and the Italic League, 1453–1455.** Milan (Francesco Sforza), Venice, Florence
  (Cosimo de' Medici), Naples (Alfonso of Aragon) and the Papacy (Nicholas V), five evenly balanced
  powers, with Savoy, Montferrat, Mantua, Ferrara, Siena and Genoa. The Lombard frontier, Sforza's
  title, the Turk after Constantinople, Alfonso's war in Tuscany, the League.
- **The Peace of Utrecht, 1712–1714.** Britain, France, the Dutch Republic, Spain and the Emperor,
  with Savoy, Portugal and Prussia. The Spanish succession, Gibraltar and Minorca, the barrier,
  Sicily, North America, the asiento (named for what it was: a monopoly on selling enslaved Africans),
  Britain's separate peace, the Catalans abandoned; the Emperor holds out until Rastatt.
- **The Congress of Vienna, 1814–1815.** Austria (Metternich), Britain (Castlereagh), Russia
  (Alexander I), Prussia (Hardenberg) and France (Talleyrand), with thirteen lesser states. Poland
  and Saxony, the German Confederation, the Rhine, the Low Countries, Italy, Norway, Switzerland, the
  slave trade, precedence; Napoleon's return from Elba and Murat's war.
- **The Congress of Berlin, 1878.** Bismarck's Germany as the honest broker, Russia, Britain,
  Austria-Hungary, the Ottoman Empire, France and Italy; Romania, Serbia, Montenegro and Greece on
  the threshold. The three Bulgarias, Bessarabia, Kars and Batum, Bosnia, Cyprus, the Straits.
- **The Paris Peace Conference, 1919.** The United States, the British Empire, France, Italy and
  Japan; Germany not at the table, receiving the treaty and accepting or refusing it. The Rhine, the
  Saar, Danzig, reparations, the mandates, the League, Fiume, Shandong, the racial equality proposal,
  and whether a harsh peace can last.

Play it at **https://ingmmo.com/plenipotentiaries/** (and on Wavedash and itch.io). Solo against the
computer, in the hot seat on one device, or online with 3 to 8 people. Phone or desktop, English,
Italian or German, offline once installed. No accounts, no ads, no tracking.

## How it plays

- **Your instructions** are drawn at the start: your power's historical aims plus a few drawn from
  a pool by weight, each worth points, many with partial forms (half a province counts half). Only
  you see them; the others must guess them from what you do.
- **A session** has two phases. In the **talks** you write letters (offers, promises, warnings), use
  your influence, and draft packages of up to three clauses. The drafts are tabled in order of
  **precedence**, up to the agenda's size. In the **signatures** every power a package affects signs
  it, signs it **on condition** ("I sign 4 if you sign 7"), rejects it, or waits. A package enters the
  treaty when everyone it affects has signed.
- **Influence**: favours owed for concessions and called in; gifts (which may become a scandal);
  dynastic marriages; spies and intercepted letters that reveal others' aims; balls for goodwill;
  public opinion at home, which limits what you may concede; mediators (Cardinal Consalvi at Vienna,
  Fra Simone da Camerino at Lodi) who table compromises; troops moved to the front.
- **Promises** bind no one until they are in the treaty; but each one's seal is in the record, and
  whoever received a broken one can prove it to everyone, at the promiser's cost.
- **The war clock**: a session that passes nothing costs everyone money, opinion and patience. Past a
  point the front starts to move, by the forces in place; at the end the congress collapses into war
  and everyone scores badly. What the treaty leaves open stays with whoever holds it, counted at one
  half: the armies are a bargaining chip to the end.
- **The score**: the share of your instructions' weight in the signed treaty, out of 100, plus a bonus
  for everyone if no great power is humiliated, and a little for how the treaty is received at home.
  At the end every hand is revealed and checked, and the treaty is compared with what really happened.

## Every feature is a switch

Presets: **Salon** (six sessions, gentle bots, everyone's historical aims in the open, no spies or
gifts, a slow war clock), **Congress** (the standard game), **Machiavelli** (hidden aims, spies and
bribes, a fast war clock, cunning bots). Then each rule on its own: favours, gifts, marriages, spies,
intercepted letters, opinion at home, balls, precedence, mediators, threats, the durable-peace bonus,
opinion in the score, the war clock, the moving front, events (Napoleon's return, Murat's war, the
Ottoman threat, the condottieri), the final plenary, package deals, open aims, exact spy reports,
promises on record, envoys who write, timers.

## Envoys who write (optional)

With the toggle on, the computer's envoys write their letters in their own words with a language
model: through **your own OpenRouter account** (you sign in to OpenRouter and pay it directly, about a
cent or a few for a whole congress depending on the model; the key stays in memory) or through a
**relay** that holds a key of its own (`vendor/opencongress/relay/server.mjs`; none is deployed yet:
run one and enter its address). The model only writes words: what the envoy proposes, signs or
rejects is the rule book's, decided before the model is asked, and it cannot invent clauses or make a
promise bind. Its letters are marked as such; they are not historical quotations. Without a model,
the envoys write from the game's templates, and everything works offline.

## Online

Rooms on the [Lilienstern](https://github.com/sirmmo/lilienstern) server's realtime channel
(`wss://lilienstern.fantasymaps.org/rt`): open a room, share its link, take seats first-come; the
computer plays the empty ones (in the host's browser). Letters are encrypted for their readers
(ECDH P-256, AES-GCM) and instructions are sealed by a hash until the end, so no player can read
another's in the browser's tools; see [OpenCongress](https://github.com/sirmmo/opencongress#secrets-online)
for the threat model, plainly. Rooms live a day at most: a congress over several days would need
the server's saved rooms, which do not take this game yet.

## Achievements

Talleyrand's trick, Perpetual peace, Two-fifths of Saxony, The congress dances, The friar's peace,
The Italic League, A man of his word, Cabinet noir, The Hundred Days, As it was, Another Europe, War
after all, Both tables, Pass the papers, A room of envoys (`achievements.json`, kept by
[openachievements](https://github.com/sirmmo/openachievements) and reported to the platforms).

## Development

Plain HTML, CSS and JavaScript modules, no build step. The engine is
[OpenCongress](https://github.com/sirmmo/opencongress), copied into `vendor/opencongress` by
`sh tools/vendor-opencongress.sh ../opencongress`.

| | |
|---|---|
| `index.html`, `style.css`, `js/` | the page: `main.js` (screens), `map.js` (the canvas map), `art.js` (seals, the hall, the ballroom), `net.js` (online), `voice.js` (the model's envoys), `achievements.js`, `lang.js`, `dom.js` |
| `game/<scenario>/`, `game/scenarios.json` | the six scenarios (OpenCongress format), with `look.json` for the page and `map.json` |
| `game/i18n/` | the page's words in English, Italian and German |
| `DATA.md` | sources, confidence and simplifications; its appendix is written by `tools/data-appendix.mjs` |
| `tests/` | the scenarios against the schema and DATA.md, whole congresses, replays, the front, secrecy, the texts |
| `tools/` | `balance.mjs`, `playthrough.mjs` (a whole congress in a browser, with the ad-blocker check), `blocklists.sh`, `build-icons.mjs`, `assemble.sh`, `wavedash.sh`, `itch.sh`, `maps/` (how the maps were made) |
| `store/` | store art and the listing in Italian and English |

```sh
docker run --rm -u $(id -u):$(id -g) -v $PWD:/w -w /w node:22-slim npm test
docker run --rm -u $(id -u):$(id -g) -v $PWD:/w -w /w node:22-slim node tools/balance.mjs 40
python3 -m http.server 8000      # then http://127.0.0.1:8000/ (?server=ws://127.0.0.1:PORT/rt, ?relay=http://…)
```

The browser checks run in the Playwright image (`mcr.microsoft.com/playwright:v1.49.1-noble`):
`sh tools/blocklists.sh <dir>` then `BLOCKLIST=<dir>/blocklist-selectors.txt node tools/playthrough.mjs vienna phone en`.

Publishing: `.github/workflows/pages.yml` (tests, then ingmmo.com/plenipotentiaries/ with the service
worker), `wavedash.yml` and `itch.yml` (by hand; secrets `WAVEDASH_TOKEN`, `BUTLER_API_KEY`, the
variable `WAVEDASH_GAME_ID_PLENIPOTENTIARIES`; `game_id` in `wavedash.toml` is empty until the project exists).

## Credits and licence

A game by Marco Montanari. Original art in SVG and canvas. Maps: Natural Earth (public domain) and
OpenHistoricalMap contributors (CC0). Fonts: Bodoni Moda, Newsreader, Cinzel, Pinyon Script and IM
Fell DW Pica (SIL Open Font License, in `fonts/`). Code: GPL-3.0-or-later; openachievements MIT.
