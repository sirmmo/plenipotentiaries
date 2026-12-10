# DATA: sources, confidence and simplifications

Everything historical in *Plenipotentiaries* comes from the sources below. Each objective, issue and
event in the scenario folders (`game/vienna/`, `game/lodi/`) carries a `source` key (`V-…` for
Vienna, `L-…` for Lodi) that points to a section of this file. The appendix at the end, made by
`node tools/data-appendix.mjs`, lists every objective with its key; `tests/data.test.mjs` checks that
every objective and every key is here.

**Confidence marks.** **H**: a treaty text read directly, or several good sources agree. **M**: one
good source, or sources differ in detail. **L**: a weak or single secondary source, or an inference;
used only where the game needs a value and said so.

**Quotations.** The game quotes only treaty wording checked against the texts below (the Final Act,
the slave-trade declaration, the Règlement on rank). The saying "the congress dances" is shown as
*attributed to* the Prince de Ligne. The envoys' letters, whether from the game's templates or from
a language model, are game text, never historical quotations, and are marked as such.

**Read directly** (R) or **only seen cited** (C) is noted for each source.

## Sources

Vienna (1814–1815):

- [FA] Final Act of the Congress of Vienna, English translation laid before Parliament, Wikisource (R):
  https://en.wikisource.org/wiki/Final_Act_of_the_Congress_of_Vienna/General_Treaty ; the French
  original, arts. 118–121 and signatures (R): https://fr.wikisource.org/wiki/Trait%C3%A9_de_Vienne_(1815)/Articles_118_%C3%A0_121
- [Act IX] German Federal Act, 8 June 1815 (R): https://en.wikisource.org/wiki/Final_Act_of_the_Congress_of_Vienna/Act_IX
- [Act XI] Declaration of the powers on Switzerland, 20 March 1815 (R): https://en.wikisource.org/wiki/Final_Act_of_the_Congress_of_Vienna/Act_XI
- [Act XV] Declaration on the slave trade, 8 February 1815 (R): https://en.wikisource.org/wiki/Final_Act_of_the_Congress_of_Vienna/Act_XV
- [Paris 1814] First Treaty of Paris, 30 May 1814 (R): https://en.wikisource.org/wiki/Treaty_of_Paris_(1814)
- [Hertslet] E. Hertslet, *The Map of Europe by Treaty*, vol. 1 (1875), No. 8, the Règlement on
  diplomatic rank of 19 March 1815 (R): https://archive.org/details/mapofeuropebytre01hertuoft
- [Webster] C. K. Webster, *The Congress of Vienna 1814–1815* (1919, public domain), chronology and
  §§12–17, 21–30 (R): https://archive.org/details/congressofvienna00webs
- Wikipedia, English (R): Congress of Vienna; Secret Treaty of Vienna; Treaty of Kiel; Treaty of
  Paris (1814) and (1815); Hundred Days; Neapolitan War; Kingdom of Saxony; Congress Poland; Free City
  of Cracow; German Confederation; United Kingdom of the Netherlands; Fortress of Mainz; Diplomatic
  rank; and the envoys' biographies. German (R): Wiener Kongress; Königreich Sachsen; Vertrag von
  München (1816). Italian (R): Congresso di Vienna.
- Cited by these but not read (C): Klüber, *Acten des Wiener Congresses*; D'Angeberg; *British and
  Foreign State Papers* vol. II; Talleyrand's correspondence (Pallain).

Lodi (1453–1455):

- [Dumont] J. Dumont, *Corps universel diplomatique du droit des gens*, t. III pt. 1 (1726), read in
  OCR (damaged in places) (R): the Peace of Lodi, 9 April 1454 (no. CL, pp. 202–206); Florence's
  ratification, 23 April 1454; the League, Venice, 30 August 1454 (no. CLXI, p. 221 ff.); Bologna's
  accession, 3 September 1454; Alfonso's ratification, Naples, 26 January 1455 (no. CLXXI, p. 234):
  https://archive.org/details/gri_33125017207941
- [Pastor] L. von Pastor, *History of the Popes*, vol. II (English tr. 1891), pp. 275–300 (R):
  https://archive.org/details/historyofpopesfr02past
- [Miglio] M. Miglio, "Niccolò V", *Enciclopedia dei Papi* (2000) (R): https://www.treccani.it/enciclopedia/niccolo-v_(Enciclopedia-dei-Papi)/
- [DBI] *Dizionario Biografico degli Italiani*, Treccani (R): Francesco I Sforza (1998); Simone da
  Camerino; Paolo Barbo (1964); Alfonso V d'Aragona (1960); Ferdinando I d'Aragona (1996); Cosimo de'
  Medici (2009); Jacopo Piccinino (2015); Pietro Fregoso; Ludovico III Gonzaga; Giovanni IV Paleologo;
  Borso d'Este; Ludovico I di Savoia; Sigismondo Pandolfo Malatesta; Astorgio Manfredi; Renato d'Angiò (2016).
- Treccani, "Lega italica" (R): https://www.treccani.it/enciclopedia/lega-italica/
- Wikipedia (R), weak and partly wrong here (see Lodi: simplifications): EN "Treaty of Lodi",
  "Italic League"; IT "Pace di Lodi", "Guerra di successione milanese", "Gera d'Adda".
- Machiavelli, *Istorie fiorentine* VI, seen only through an extract (C, to be checked against a
  printed edition before quoting).

Maps:

- Natural Earth (public domain), 1:10m land, minor islands, lakes (with the Europe supplement) and
  rivers: https://www.naturalearthdata.com/ — "Made with Natural Earth."
- OpenHistoricalMap (CC0), admin_level 2 relations valid on 9 June 1815 and on 9 April 1454:
  https://www.openhistoricalmap.org/ — "© OpenHistoricalMap contributors". Scripts: `tools/maps/`.

---

# Vienna (October 1814 – June 1815)

## V-POWERS: powers, envoys, the congress's form

- Austria: Metternich, foreign minister, led throughout and presided the committees; Wessenberg second
  plenipotentiary; Gentz secretary of the congress (Webster p. 58, 71; WP). **H**
- Britain: Castlereagh in Vienna from 13 September 1814 to 15 February 1815; Wellington first
  plenipotentiary from 15 February to late March; then Clancarty, who signed (Webster, chronology). **H**
- Russia: Alexander I in person and in control; Nesselrode, Razumovsky, Stackelberg; Czartoryski on
  Poland, Capodistria on Switzerland, Stein on Germany (Webster p. 58). **H**
- Prussia: Hardenberg and Humboldt; Frederick William III present (Webster p. 58, 103). **H**
- France: Talleyrand from 23 September 1814; Dalberg; La Besnardière drafted (Webster p. 59, 65). **H**
- Lesser states and envoys: Labrador (Spain), Palmela (Portugal), Löwenhielm (Sweden), Rosenkrantz
  (Denmark), van Spaen and von Gagern (Netherlands), Wrede (Bavaria), Wintzingerode (Württemberg),
  Berstett (Baden), San Marzano (Sardinia), Consalvi (Papal States); the King of Saxony a Prussian
  prisoner, not admitted (WP; DE-WK; Webster p. 59). **H/M**
- **The congress never met in plenary session**: the Four, then the Five (from 12 January 1815),
  committees and bilateral treaties, gathered in the Final Act (Webster p. 71). The game's sessions,
  agenda, signatures and final plenary are a fiction that models this. **H**
- Mediator: no one formally mediated at Vienna. The game lets Cardinal Consalvi table compromises: a
  game convention, said so in the scenario.
- Money, opinion, reputation and forces are game numbers, not historical figures.

## V-POL: the Polish question

- At the opening Russian armies held the whole Duchy of Warsaw (Webster p. 49); Alexander told
  Castlereagh the question "could only end in one way, as he was in possession" (Webster p. 101). **H**
- Russia wanted most of the Duchy as a kingdom under the tsar; Austria and Britain feared it; Britain
  "rendered lip-service" to Polish independence (Webster p. 99–105). **H**
- Outcome: the Kingdom of Poland joined to Russia by its constitution, the tsar as king (FA art. I);
  Posen and Thorn to Prussia (FA arts. II, XXIII; Webster p. 119); Kraków "a free, independent, and
  strictly neutral city" under the three powers (FA art. VI); Tarnopol back to Austria (FA art. V). **H**
- Game: `poland-kingdom`, `posen-prussia`, `thorn-prussia`, `krakow-free`, `tarnopol-austria` are
  historical; partition along the old lines, an independent Poland, Posen/Thorn/Kraków to Russia or
  Austria are the alternatives debated or imaginable. **H** for the history, the alternatives are game.

## V-SAX: the Saxon question

- The King of Saxony stayed with Napoleon; Prussia claimed all Saxony (Hardenberg, 9 October 1814;
  Webster p. 102); Metternich's conditional assent (22 October) and its withdrawal; Hardenberg's hint
  of war on 29 December (Webster p. 102–113). **H**
- Saxony was under a Russian governor until 9–10 November 1814, then handed to Prussian
  administration (DE-KS; Webster p. 106). **H**
- Outcome: Prussia took the north and east (Torgau, Wittenberg, Lusatia); Leipzig and Dresden stayed
  Saxon (FA art. XV). **About three-fifths of the land and two-fifths of the people**: Webster p. 121
  says "about two-fifths of Saxony, containing about 850,000 subjects"; German Wikipedia gives 58.2 %
  of the land and 39.4 % of the people (767,441). The game's achievement "Two-fifths of Saxony" refers
  to the people. **H** on the shape, **M** on the exact figures.
- Prussia's plan to give the Saxon king a Rhine state was rejected by Castlereagh (Webster p. 112, 115). **H**
- Metternich's note of 10 December 1814 refused Prussia all of Saxony; in October he had demanded Mainz
  for Bavaria (Webster p. 102, 108): the game's drawn Austrian aims "Saxony whole, for its king" and
  "Mainz for Bavaria". **H**

## V-GERMANY: the German Confederation

- Promised by Paris 1814 art. VI; Hardenberg's 41 articles and the "circles"; Württemberg and Baden
  refused; Metternich thought of an empire without Prussia (Webster p. 130–131). **H**
- Outcome: the Federal Act of 8 June 1815 (FA arts. LIII–LXIII): a confederation of sovereign princes
  and free towns, the Diet at Frankfurt under Austria's presidency, no war among members; estates
  assemblies (Act IX art. XIII) and Christian equality (art. XVI). **H**

## V-RHINE: the Rhine, Westphalia, Mainz, Bavaria

- Prussia on the Rhine: FA arts. XXIII–XXV (Westphalia, the Rhineland to Cologne, Trier); Britain
  wanted a strong power there and sacrificed "a large Holland" (Webster p. 112, 121). **H**
- Mainz: Prussian troops took it in 1814 (Webster p. 44); not settled by the Final Act; made a federal
  fortress at Paris on 3 November 1815 and given to Hesse-Darmstadt in 1816 (WP Fortresses of the
  Confederation; DE Festung Mainz). The game treats "federal fortress" as the historical clause. **H/M**
- Bavaria: Salzburg back to Austria and the Palatinate to Bavaria only by the Treaty of Munich, 14
  April 1816; the Final Act left the Palatinate under Austria for the time being (FA art. LI;
  DE-M1816). The game marks these clauses historical as the settlement the congress led to. **H**
- Occupations at the opening: Rhineland and Mainz Prussian per Webster (**M**); the Palatinate under
  Austria (**L**, joint administration not verified).

## V-LOW: the Low Countries

- Paris 1814 art. VI; the Eight Articles of London; William proclaimed king on 16 March 1815; the
  Kingdom of the Netherlands (FA art. LXV); Luxembourg a grand duchy for the King, a federal fortress
  (FA arts. LXVII–LXX). **H**
- Belgium was in the provisional hands of the Prince of Orange from mid-1814 (Webster p. 49); the
  composition of the troops there in autumn 1814 is **M**.

## V-NORTH: Scandinavia, Pomerania, Hanover

- Treaty of Kiel (14 January 1814): Norway to Sweden, Heligoland to Britain, Swedish Pomerania promised
  to Denmark (WP Kiel); the Norwegian war and the Convention of Moss (August 1814); union from 4
  November 1814. **H**
- The ring exchange: Prussia took Swedish Pomerania for money, Denmark got Lauenburg and money, Hanover
  got East Frisia (WP Kiel; FA arts. XXVII, XXIX; Webster p. 122). **H** (amounts **M**)
- Hanover made a kingdom (FA art. XXVI). **H**
- Simplification: Hanover's lands are Britain's in the game (the Prince Regent ruled both).

## V-ITALY: Italy

- Lombardy–Venetia to Austria (Paris 1814; FA arts. XCIII–XCV). **H**
- Genoa to Sardinia "in perpetuity" (FA art. LXXXVI). British occupation of Genoa in 1814 is **L**.
- Parma, Piacenza and Guastalla to Marie-Louise "in full property and sovereignty" (FA art. XCIX); the
  treaty does not say "for life": the reversion was settled in 1817. **M**
- The Legations and the Marches back to the Pope, Austrian garrisons at Ferrara and Comacchio (FA art.
  CIII); Murat's troops held the Marches (Webster p. 124). Austrian provisional rule of the Legations is
  **L**.
- Naples: Ferdinand IV restored (FA art. CIV); Talleyrand and Labrador demanded Murat's fall; Murat
  declared war on 15 March 1815 and was beaten at Tolentino on 2–3 May (WP Neapolitan War;
  Webster p. 123–127). **H**
- Savoy returned to Sardinia after the Hundred Days (second Treaty of Paris). **H**
- Spain refused to sign the Final Act, acceding in 1817 (Webster p. 127; WP Labrador); the French text
  prints Labrador's name (**M** discrepancy).
- Metternich had to break Austria's treaty of 11 January 1814 that guaranteed Murat's throne, and
  Talleyrand's duel with him over Italy ended in a "heavy defeat" for France (Webster p. 123–127): the
  game's drawn aims "Honour the treaty with Murat" (Austria) and "Less Austria in Italy" (France). **H**

## V-SWISS: Switzerland

- Declaration of 20 March 1815 (Act XI): integrity of the cantons, Valais, Geneva and Neuchâtel new
  cantons, perpetual neutrality once the Diet acceded; guaranteed at Paris on 20 November 1815. **H**

## V-SLAVE: the slave trade

- Declaration of 8 February 1815 (Act XV): the trade "repugnant to the principles of humanity and
  universal morality", the date of abolition left to each power. **H**
- Britain pressed for abolition under opinion at home; France had promised five years; Portugal agreed
  north of the Equator for money; Spain only in 1817; a boycott was discussed and never applied
  (Webster p. 134–135). **H/M**

## V-RANK: precedence

- The Règlement of 19 March 1815 (Hertslet No. 8): three classes; "Diplomatic characters shall rank in
  their respective classes, according to the date of the official notification of their arrival" (art.
  IV). An attempt to rank *states* failed (WP Diplomatic rank). **H**

## V-RIVERS: international rivers

- FA arts. CVIII–CXVII: free navigation, regulated by the riparian states. **H**

## V-FRANCE: France's place

- Paris 1814: frontiers of 1792; the secret article (Webster p. 45). **H**
- Talleyrand's entry: the "eight", "public law", the 3 January 1815 secret treaty of Austria, Britain
  and France (drafted by Castlereagh, Webster p. 114; WP says Talleyrand proposed it: **M** on who
  originated it), the Committee of Five from 12 January 1815. **H**
- The Four first reserved the territorial questions to themselves (protocol of 22 September 1814) and
  Prussia resented Talleyrand's "public law" (Webster p. 61–68): hence the drawn aims "Keep France out of
  the inner circle" (Prussia) and "The victors decide, not France" (Russia). **H** for the positions; the
  weights are the game's.
- After the Hundred Days, the second Treaty of Paris (20 November 1815): frontiers of 1790, 700 million
  francs, occupation until 1818 (Webster p. 141). These were not decided at Vienna; the game puts them
  on the table after Napoleon's return. **H**

## V-DYN: dynasties and the Ionian Islands

- Anna Pavlovna, Alexander's sister, married the Prince of Orange in 1816 (WP). The game makes it a
  clause of the congress: a simplification. **M**
- The Ionian Islands a British protectorate (Treaty of Paris, 5 November 1815; Webster p. 128). **H**

## V-EVENTS: events

| Event | Date | Source | Conf. |
|---|---|---|---|
| Repnin hands Saxony to Prussia | 9–10 Nov 1814 | DE-KS; Webster p. 106 | H |
| The journey to Buda; Frederick William gives way | late Oct – early Nov 1814 | Webster p. 103 | H |
| Prussia fortifies Dresden, Austria moves into Galicia; Hardenberg's hint of war | Dec 1814; 29 Dec | Webster p. 113–114; WP Secret Treaty | H/M |
| The Statistical Committee | 24 Dec 1814 – 19 Jan 1815 | Webster p. 90–91 | H |
| Peace of Ghent known in Vienna | 1 Jan 1815 | Webster p. 114 | H |
| Fire in Razumovsky's palace | 31 Dec 1814 | WP Razumovsky | M |
| The secret treaty | 3 Jan 1815 | Webster p. 114 | H |
| Napoleon lands; declaration of 13 March | 1 / 13 Mar 1815 | WP Hundred Days; Webster p. 136 | H |
| Murat's war; Tolentino; Casalanza | 15 Mar; 2–3 May; 20 May 1815 | WP Neapolitan War | H |
| "The congress dances": attributed to the Prince de Ligne (letter of 1 Nov 1814) | | DE-WK; IT-CoV | M (attribution), L (exact wording) |
| Balls "did not greatly hinder the work" | | Webster p. 93 | H |
| The Austrian police read the congress's letters (the game's extra intercepted letter for Austria) | | Webster p. 91–93 | H |
| Petitions against the slave trade; restless armies | | game events in the spirit of Webster p. 134 and 113 | game |

## V-HISTORY: the outcome (the debrief)

Austria: Tyrol and (1816) Salzburg, Lombardy–Venetia, Illyria, Dalmatia, Tarnopol; the Diet's
presidency. Britain: no new European land through the Final Act; Prussia on the Rhine, the Netherlands
with Belgium, the slave-trade declaration, the Ionian Islands (November 1815). Russia: the Kingdom of
Poland. Prussia: about three-fifths of Saxony's land and two-fifths of its people, Posen, Danzig,
Thorn, Swedish Pomerania, Westphalia and the Rhineland. France: readmitted as a great power; after the
Hundred Days, 1790 frontiers, 700 million francs and occupation. (Webster p. 116–141; FA.) **H**

## V-SIMPLIFICATIONS

1. One congress in sessions, with an agenda and signatures, instead of the Four/Five, committees and
   bilateral treaties (Webster p. 71).
2. Decisions made elsewhere or later are on the table: Mainz and the Ionian Islands (Paris, November
   1815), Salzburg and the Palatinate (Munich, 1816), the French frontier and indemnity (Paris,
   November 1815), the Orange marriage (1816).
3. "War" is counterfactual: armies mobilised in December 1814 but no shots were fired between the
   Allies (Webster p. 113–114). The war clock and the front are the game's way to price delay.
4. A city stands for a province; the Duchy of Warsaw (whose duke was the King of Saxony) is Saxony's
   in law.
5. Hanover's lands are Britain's; Ferdinand of Sicily and Murat's Naples are separate small powers.
6. The OpenHistoricalMap states shown in the debrief are those of 9 June 1815; Bavaria has no OHM
   relation for that date and is left blank; the coastlines are modern (the Zuiderzee is a lake).

---

# Lodi (October 1453 – March 1455)

## L-POWERS: powers and negotiators

- Milan: Francesco Sforza, duke since 1450, signed at Lodi in person ("personaliter constitutus");
  councillors Sceva de Curte, Giacomo Trivulzio, Angelo Simonetta witnessed (Dumont). **H**
- Venice: Doge Francesco Foscari; **Paolo Barbo** the sole Venetian syndic at Lodi, mandate of 28 March
  1454 (Dumont; DBI Barbo). "Paolo Morosini" appears in none of the documents. **H**
- Florence: Cosimo de' Medici, of the Dieci di Balìa; ratification of 23 April 1454; Giannozzo
  Pandolfini and Piero di Cosimo signed the League (Dumont; DBI). **H**
- Naples: Alfonso V of Aragon; left out of the Lodi talks; ratified on 26 January 1455 (Dumont;
  Pastor). **H**
- The Papacy: Nicholas V; the congress at Rome (autumn 1453 – March 1454) failed; Cardinal Capranica
  sent to bring Alfonso in (Pastor; Miglio; Dumont). **H**
- Fra Simone da Camerino, Augustinian friar, carried the secret talks and witnessed both treaties
  (Dumont; DBI Simone). **Who sent him is disputed**: DBI says Nicholas V; Pastor and Miglio say Venice,
  secretly. The game calls him "a friar trusted by the Doge and the Duke". **H/M**
- Lesser states: Savoy (Louis I), Montferrat (Giovanni IV Paleologo), Mantua (Ludovico III Gonzaga),
  Ferrara (Borso d'Este), Siena, Genoa (Pietro Fregoso). See L-MINORS.

## L-LOMBARD: the Lombard frontier

- At Rome Venice demanded that Sforza evacuate Cremona and accept the Po and the Adda as his border;
  Sforza demanded Crema, Bergamo and Brescia (Pastor p. 291). **M**
- After Ghedi (15 August 1453) Venice held only the cities of Crema, Bergamo and Brescia; Sforza much
  of their countryside (DBI Sforza). **H**
- Outcome (Dumont, OCR): Crema stays Venetian, Cerreto's walls razed (art. 11); the Duke restores the
  Bergamasque and Brescian places, keeps Valsassina, Lecco's bridge and the Chiusa per the Peace of
  Cremona of 1441 (art. 13); the Adda and the Brivio bridge, the bastion razed (art. 14); the Duke keeps
  Caravaggio, Treviglio, Brignano, Rivolta, the Ghiara d'Adda and Mozzanica, and the Cremonese (art. 17);
  pardon for the Duke's partisans (art. 22); no hiring of the other side's captains (art. 32). **H**
  (article numbers from a damaged OCR: to be checked against a scan before quoting).
- Mantua: Castiglione delle Stiviere back to Mantua (art. 10, OCR) (**M**); Asola, Lonato, Peschiera
  stayed Venetian (WP; DBI Gonzaga). **M**
- The game's `brescia-split` (the Bassa to the Duke, the city to Venice) is an alternative, not history.

## L-SFORZA: Sforza's title

- Rival claims: the Orléans, Alfonso (an alleged testament "of which no valid proof was found"), and
  the Emperor, who would not accept succession through a woman; Sforza was never invested (DBI Sforza). **H**
- Recognition: Nicholas V's indulto of 1 April 1450; Venice treated with him as Duke at Lodi; Alfonso
  ratified with "Franciscum Sfortiam … Ducem Mediolani" (Dumont). **H**
- "The powers press the Emperor to invest Sforza" is a game clause; it did not happen.

## L-OTTOMAN: the Turk

- Constantinople fell on 29 May 1453; the crusade bull of 30 September 1453 ordered peace among
  Christians (Pastor; Miglio); its title *Etsi ecclesia Christi* is **M** (search snippet only).
- Cardinal Isidore reached Venice at the end of November 1453 warning of an invasion (Pastor, from a
  Sienese despatch). **M**
- Venice's own peace with Mehmed II, negotiated by Bartolomeo Marcello, 18 April 1454 (Pastor). **H**
- The League's naval clause: Milan and Florence pay Venice 5,000 ducats a month for 20 galleys when it
  arms against an aggressor (Dumont). **H**
- "Every power pays for the crusade" is a game clause: the crusade stalled. The "Ottoman galleys in the
  Adriatic" event is the game's, in the spirit of Isidore's warning.

## L-LEAGUE: the Italic League

- The League of Venice, Milan and Florence, 30 August 1454 (Dumont): 25 years "& ulterius", against any
  unprovoked attacker; fixed contingents; no separate peace; no new Italian alliance without consent;
  honourable places for Genoa and Borso; a penalty of 200,000 ducats. **H**
- Alfonso's ratification of 26 January 1455, with the right to fight Genoa, Sigismondo Malatesta and
  Astorgio Manfredi (Dumont; Pastor; DBI). **H**
- The Pope ratified on 25 February 1455; the League was published at Rome on 2 March 1455 (Pastor;
  Miglio). DBI Sforza says 25 March: **M** on the date.
- Borso d'Este and Bologna joined on 3 September 1454 (Dumont; DBI Borso). **H**
- Disputes to arbiters, the peace never broken by a dispute (Lodi art. 35, Dumont). **M**
- "A league for five years without contingents" is a game alternative. Machiavelli says Alfonso joined
  "per anni trenta" against the treaty's 25: unresolved, the game uses 25.

## L-TUSCANY: Alfonso's war in Tuscany

- Ferrante's army in Florentine Tuscany from 1452; Foiano taken after 36 days (Machiavelli, via an
  extract: **L/M**); Vada retaken for Florence by Sigismondo Malatesta (DBI Malatesta). **M**
- Castiglione della Pescaia held by Alfonso since 1447–48; Florence demanded it at Rome; **Alfonso kept
  it** on condition he left the rest of Florentine territory (Pastor's summary; not found in the damaged
  OCR). **M**
- Giglio garrisoned by Alfonso from 1448: **L** (search snippet). Foiano's return to Florence is
  presumed from the withdrawal clause: **L**.
- Alfonso asked at Rome that Florence repay his war costs (Pastor). **M**
- Siena and Florence restore what each took (Lodi art. 9, OCR). **M**

## L-TRADE: trade

- Venice and Naples expelled the Florentine merchants on 2 June 1451 (DBI Sforza); Lodi restored trade
  and tolls as in peacetime (arts. 1, 21); Alfonso's ratification revoked the bans on Florence. **H/M**

## L-MINORS: the lesser states

- Montferrat: peace with Milan on 17 July 1454, the Alessandrino places returned (Felizzano and Cassine
  in fief) (DBI Giovanni IV; Dumont). **H**
- Savoy: peace with Milan on 30 August 1454, places in the Novarese returned (Pastor; Dumont). **H/M**
- Mantua: in Sforza's pay; Castiglione delle Stiviere back (DBI Gonzaga; Dumont). **H/M**
- Ferrara: Borso coveted Parma; he joined the League (DBI Borso). "Parma to Borso" is a game clause. **H/M**
- Genoa: at war with Alfonso; ratified Lodi with a limiting clause; kept out of the League by Alfonso's
  veto (DBI Fregoso). **H**
- Genoa had joined the Milan–Florence alliance on 4 November 1451 (DBI Sforza): hence Florence's drawn
  aim "Genoa, our ally, inside the League" (a game aim; Florence's actual stance at the League is not
  documented in the sources read). **M**
- Siena: Alfonso's ally; attacked by Piccinino in 1455 (DBI Piccinino). **H**

## L-MARRIAGES: marriages

- Filippo Maria Sforza betrothed to Maria of Savoy, 13 September 1454 (Dumont, table). **H**
- Beatrice d'Este married Tristano Sforza, 28 September 1454 (DBI Borso). **M**
- The Sforza–Aragon marriages followed the League (DBI Sforza mentions the rapprochement and the accord
  of 31 May 1456). The exact date of the agreement is not established in the sources read: **M/L**.

## L-EVENTS: events

| Event | Date | Source | Conf. |
|---|---|---|---|
| Isidore reaches Venice | late Nov 1453 | Pastor | M |
| René of Anjou leaves Piacenza | 4 Jan 1454 | DBI René | H |
| The Pope bedridden with gout | Dec 1453 – Mar 1454 | Pastor (Florentine despatches) | M |
| The congress at Rome fails | 19–24 Mar 1454 | Pastor; Miglio | H |
| The Genoese fleet sails against Naples | 7 Apr 1454 | DBI Fregoso | M |
| Venice's peace with Mehmed II | 18 Apr 1454 | Pastor | H |
| Venice will not renew Piccinino's contract | Oct 1454 | DBI Piccinino | H |
| Piccinino attacks Siena, sheltered by Alfonso | June 1455 | DBI Piccinino | H |
| War taxes and the outcry in Florence | Apr 1454 | Pastor (Contarini's despatch) | M |
| Ottoman galleys in the Adriatic; the Pope's calls to peace | | game events | game |

Not used, for want of a source: plague in 1454; an illness of Sforza in 1454; Venice's reported offer
for Sforza's murder (a single secondary source, Pastor citing Buser).

## L-HISTORY: the outcome (the debrief)

Milan kept the Ghiara d'Adda, Cremona and the Lecco area, gave back the Brescian and Bergamasque
places, was recognised by all but the Emperor. Venice kept Bergamo, Brescia and Crema and made its own
peace with the Sultan. Florence got peace and trade back and lost Castiglione della Pescaia. Alfonso
ratified late, kept Castiglione and a free hand against Genoa, Malatesta and Manfredi. Nicholas V saw
Lodi made without him, then brought Alfonso in and proclaimed the League at Rome. (Dumont; Pastor; DBI.) **H**

## L-SIMPLIFICATIONS

1. Lodi was a secret bilateral deal (Venice and Sforza, through the friar, Florence informed); the
   League was signed months later and Alfonso joined in 1455. The game makes one congress of eight
   sessions of all five powers.
2. The Ghiara d'Adda is a district: Caravaggio stands for it. The border ran along the Adda in the north
   and the Oglio in the Cremonese.
3. Article numbers come from Dumont's 1726 edition read in damaged OCR.
4. The OHM state named "Golden Ambrosian Republic" is in practice the Sforza duchy; Montferrat,
   Ferrara and the Tyrol have no OHM polygon for 1454 and are left blank; coastlines are modern.

<!-- appendix: written by tools/data-appendix.mjs; do not edit below -->

# Appendix: The Congress of Vienna, objectives

| Objective | Power | Weight | Fixed | Achieved by (share) / spoiled by | Source |
|---|---|---|---|---|---|
| `aus-italy` | Austria | 10 | yes | lombardy-austria (1) | [V-ITALY](#v-italy) |
| `aus-contain-russia` | Austria | 10 | yes | poland-partition (1), poland-independent (0.8), poland-kingdom (0.4) | [V-POL](#v-pol) |
| `aus-saxony-buffer` | Austria | 9 | draw 3 | −saxony-all (1), −saxony-rhine (1), −saxony-part (0.4) | [V-SAX](#v-sax) |
| `aus-tarnopol` | Austria | 5 | draw 1 | tarnopol-austria (1) | [V-POL](#v-pol) |
| `aus-presidency` | Austria | 6 | draw 1.5 | confed-loose (1), confed-empire (1), confed-strong (0.4) | [V-GERMANY](#v-germany) |
| `aus-mainz` | Austria | 5 | draw 2 | −mainz-prussia (1) | [V-RHINE](#v-rhine) |
| `aus-legations` | Austria | 4 | draw 0.5 | legations-austria (1), legations-pope (0.4) | [V-ITALY](#v-italy) |
| `aus-parma` | Austria | 4 | draw 0.5 | parma-marielouise (1) | [V-ITALY](#v-italy) |
| `aus-salzburg` | Austria | 5 | draw 2 | salzburg-austria (1) | [V-RHINE](#v-rhine) |
| `aus-triple` | Austria | 5 | draw 0.5 | triple-alliance (1) | [V-FRANCE](#v-france) |
| `aus-krakow` | Austria | 4 | draw 1 | krakow-austria (1), krakow-free (0.7) | [V-POL](#v-pol) |
| `bri-rhine` | Britain | 15 | yes | rhine-prussia (1), rhine-netherlands (0.5) | [V-RHINE](#v-rhine) |
| `bri-barrier` | Britain | 15 | yes | belgium-netherlands (1) | [V-LOW](#v-low) |
| `bri-slave` | Britain | 24 | yes | slave-abolition (1), slave-boycott (0.7), slave-declaration (0.65) | [V-SLAVE](#v-slave) |
| `bri-poland` | Britain | 11 | draw 2 | poland-partition (1), poland-independent (1), poland-kingdom (0.4) | [V-POL](#v-pol) |
| `bri-hanover` | Britain | 5 | draw 1 | hanover-kingdom (1) | [V-NORTH](#v-north) |
| `bri-eastfrisia` | Britain | 4 | draw 0.5 | eastfrisia-hanover (1) | [V-NORTH](#v-north) |
| `bri-ionian` | Britain | 5 | draw 0.5 | ionian-britain (1) | [V-DYN](#v-dyn) |
| `bri-genoa` | Britain | 4 | draw 0.5 | genoa-sardinia (1) | [V-ITALY](#v-italy) |
| `bri-luxembourg` | Britain | 5 | draw 0.5 | luxembourg-netherlands (1) | [V-LOW](#v-low) |
| `bri-rivers` | Britain | 5 | draw 0.5 | rivers-free (1) | [V-RIVERS](#v-rivers) |
| `bri-saxony` | Britain | 6 | draw 2 | saxony-part (1), saxony-all (0.6) | [V-SAX](#v-sax) |
| `rus-poland` | Russia | 10 | yes | poland-kingdom (1), poland-partition (0.4), poland-independent (0.2) | [V-POL](#v-pol) |
| `rus-ally` | Russia | 10 | yes | saxony-all (1), saxony-rhine (1), saxony-part (0.5) | [V-SAX](#v-sax) |
| `rus-thorn` | Russia | 4 | draw 1 | thorn-russia (1), thorn-free (0.6) | [V-POL](#v-pol) |
| `rus-posen` | Russia | 5 | draw 2 | posen-russia (1) | [V-POL](#v-pol) |
| `rus-krakow` | Russia | 5 | draw 1 | krakow-russia (1), krakow-free (0.6) | [V-POL](#v-pol) |
| `rus-tarnopol` | Russia | 3 | draw 2 | −tarnopol-austria (1) | [V-POL](#v-pol) |
| `rus-swiss` | Russia | 4 | draw 1 | swiss-neutral (1) | [V-SWISS](#v-swiss) |
| `rus-marriage` | Russia | 4 | draw 0.5 | orange-marriage (1) | [V-DYN](#v-dyn) |
| `rus-germany` | Russia | 8 | draw 2 | confed-strong (1), confed-loose (0.4) | [V-GERMANY](#v-germany) |
| `rus-rank` | Russia | 4 | draw 1 | rank-powers (1) | [V-RANK](#v-rank) |
| `rus-slave` | Russia | 6 | draw 2 | slave-declaration (1), slave-abolition (1) | [V-SLAVE](#v-slave) |
| `pru-saxony` | Prussia | 15 | yes | saxony-all (1), saxony-rhine (0.9), saxony-part (0.65) | [V-SAX](#v-sax) |
| `pru-rhine` | Prussia | 10 | yes | rhine-prussia (1) | [V-RHINE](#v-rhine) |
| `pru-mainz` | Prussia | 6 | draw 4 | mainz-prussia (1), mainz-federal (0.6) | [V-RHINE](#v-rhine) |
| `pru-posen` | Prussia | 16 | draw 4 | posen-prussia (1) | [V-POL](#v-pol) |
| `pru-thorn` | Prussia | 9 | draw 2 | thorn-prussia (1) | [V-POL](#v-pol) |
| `pru-pomerania` | Prussia | 5 | draw 2 | pomerania-prussia (1) | [V-NORTH](#v-north) |
| `pru-germany` | Prussia | 6 | draw 1 | confed-strong (1), confed-loose (0.6) | [V-GERMANY](#v-germany) |
| `pru-luxembourg` | Prussia | 4 | draw 1 | luxembourg-prussia (1), luxembourg-netherlands (0.5) | [V-LOW](#v-low) |
| `pru-indemnity` | Prussia | 5 | draw 2 | indemnity-high (1), indemnity-low (0.5) | [V-FRANCE](#v-france) |
| `pru-saar` | Prussia | 8 | draw 2 | france-1790 (1) | [V-FRANCE](#v-france) |
| `fra-seat` | France | 14 | yes | france-equal (1) | [V-FRANCE](#v-france) |
| `fra-legitimacy` | France | 15 | yes | saxony-intact (1), saxony-part (0.7) | [V-SAX](#v-sax) |
| `fra-murat` | France | 12 | draw 3 | naples-ferdinand (1) | [V-ITALY](#v-italy) |
| `fra-1792` | France | 11 | draw 2 | france-1792 (1) | [V-FRANCE](#v-france) |
| `fra-no-indemnity` | France | 13 | draw 2 | −indemnity-high (1), −indemnity-low (0.5) | [V-FRANCE](#v-france) |
| `fra-no-occupation` | France | 9 | draw 1 | −france-occupation (1) | [V-FRANCE](#v-france) |
| `fra-parma` | France | 4 | draw 1 | parma-bourbon (1) | [V-ITALY](#v-italy) |
| `fra-rank` | France | 6 | draw 1 | rank-arrival (1) | [V-RANK](#v-rank) |
| `fra-triple` | France | 8 | draw 2 | triple-alliance (1) | [V-FRANCE](#v-france) |
| `fra-slave-slow` | France | 7 | draw 1 | −slave-abolition (1), −slave-boycott (0.6) | [V-SLAVE](#v-slave) |
| `fra-poland` | France | 4 | draw 1 | poland-partition (1), poland-independent (1) | [V-POL](#v-pol) |
| `aus-saxony-whole` | Austria | 16 | draw 4 | saxony-intact (1), saxony-part (0.3) | [V-SAX](#v-sax) |
| `aus-mainz-bavaria` | Austria | 6 | draw 2 | mainz-bavaria (1), mainz-federal (0.3) | [V-RHINE](#v-rhine) |
| `aus-murat-treaty` | Austria | 4 | draw 1 | −naples-ferdinand (1) | [V-ITALY](#v-italy) |
| `pru-no-france` | Prussia | 5 | draw 1 | −france-equal (1) | [V-FRANCE](#v-france) |
| `rus-no-france` | Russia | 4 | draw 1 | −france-equal (0.6), −triple-alliance (1) | [V-FRANCE](#v-france) |
| `fra-italy` | France | 8 | draw 2 | −legations-austria (1), −lombardy-austria (0.4), −parma-marielouise (0.5) | [V-ITALY](#v-italy) |
| `bav-mainz` | Bavaria | 10 | yes | mainz-bavaria (1), mainz-federal (0.5) | [V-RHINE](#v-rhine) |
| `bav-sovereign` | Bavaria | 12 | yes | confed-loose (1), confed-strong (0.2) | [V-GERMANY](#v-germany) |
| `bav-salzburg` | Bavaria | 8 | draw 1 | −salzburg-austria (1) | [V-RHINE](#v-rhine) |
| `bav-palatinate` | Bavaria | 10 | draw 1 | palatinate-bavaria (1) | [V-RHINE](#v-rhine) |
| `net-belgium` | The Netherlands | 20 | yes | belgium-netherlands (1) | [V-LOW](#v-low) |
| `net-luxembourg` | The Netherlands | 10 | draw 1 | luxembourg-netherlands (1) | [V-LOW](#v-low) |
| `net-rhine` | The Netherlands | 8 | draw 1 | rhine-netherlands (1) | [V-RHINE](#v-rhine) |
| `net-marriage` | The Netherlands | 6 | draw 1 | orange-marriage (1) | [V-DYN](#v-dyn) |
| `swe-norway` | Sweden | 20 | yes | norway-sweden (1) | [V-NORTH](#v-north) |
| `swe-pomerania` | Sweden | 8 | draw 1 | pomerania-prussia (1), pomerania-denmark (0.6) | [V-NORTH](#v-north) |
| `swe-rank` | Sweden | 6 | draw 1 | rank-arrival (1) | [V-RANK](#v-rank) |
| `sax-crown` | Saxony | 30 | yes | saxony-intact (1), saxony-part (0.5) | [V-SAX](#v-sax) |
| `den-compensation` | Denmark | 20 | yes | pomerania-denmark (1), lauenburg-denmark (0.7), norway-denmark (1) | [V-NORTH](#v-north) |
| `spa-parma` | Spain | 15 | yes | parma-bourbon (1) | [V-ITALY](#v-italy) |
| `spa-naples` | Spain | 10 | yes | naples-ferdinand (1) | [V-ITALY](#v-italy) |
| `spa-slave` | Spain | 10 | yes | −slave-abolition (1), −slave-boycott (0.7), −slave-declaration (0.2) | [V-SLAVE](#v-slave) |
| `por-slave` | Portugal | 15 | yes | −slave-abolition (1), −slave-boycott (0.7), −slave-declaration (0.2) | [V-SLAVE](#v-slave) |
| `pap-legations` | The Papal States | 20 | yes | legations-pope (1) | [V-ITALY](#v-italy) |
| `pap-marches` | The Papal States | 10 | yes | marches-pope (1) | [V-ITALY](#v-italy) |
| `sar-genoa` | Sardinia-Piedmont | 20 | yes | genoa-sardinia (1) | [V-ITALY](#v-italy) |
| `sar-savoy` | Sardinia-Piedmont | 10 | yes | savoy-sardinia (1) | [V-ITALY](#v-italy) |
| `wur-sovereign` | Württemberg | 20 | yes | confed-loose (1), confed-empire (0.3) | [V-GERMANY](#v-germany) |
| `bad-sovereign` | Baden | 20 | yes | confed-loose (1), confed-empire (0.3) | [V-GERMANY](#v-germany) |
| `nap-throne` | Murat's Naples | 30 | yes | naples-murat (1) | [V-ITALY](#v-italy) |
| `nap-marches` | Murat's Naples | 10 | yes | marches-murat (1) | [V-ITALY](#v-italy) |
| `sic-throne` | Ferdinand of Sicily | 30 | yes | naples-ferdinand (1) | [V-ITALY](#v-italy) |

# Appendix: The Congress of Vienna, historical clauses

- `poland-kingdom`: A Kingdom of Poland under the tsar [V-POL]
- `posen-prussia`: Posen to Prussia [V-POL]
- `thorn-prussia`: Thorn to Prussia [V-POL]
- `krakow-free`: Kraków a free city under the three powers [V-POL]
- `tarnopol-austria`: Tarnopol back to Austria [V-POL]
- `saxony-part`: The north of Saxony to Prussia [V-SAX]
- `confed-loose`: A loose confederation, Austria presiding [V-GERMANY]
- `german-rights`: Estates in every state, equal rights for the Christian confessions [V-GERMANY]
- `rhine-prussia`: The Rhineland and Westphalia to Prussia [V-RHINE]
- `mainz-federal`: Mainz a fortress of the Confederation [V-RHINE]
- `salzburg-austria`: Salzburg to Austria [V-RHINE]
- `palatinate-bavaria`: The Palatinate to Bavaria [V-RHINE]
- `belgium-netherlands`: Belgium joined to Holland [V-LOW]
- `luxembourg-netherlands`: Luxembourg a grand duchy for Orange, a federal fortress [V-LOW]
- `norway-sweden`: Norway confirmed to the King of Sweden [V-NORTH]
- `pomerania-prussia`: Swedish Pomerania to Prussia, for money [V-NORTH]
- `lauenburg-denmark`: Lauenburg and money to Denmark [V-NORTH]
- `eastfrisia-hanover`: East Frisia to Hanover [V-NORTH]
- `hanover-kingdom`: Hanover raised to a kingdom [V-NORTH]
- `lombardy-austria`: Lombardy-Venetia to Austria [V-ITALY]
- `genoa-sardinia`: Genoa to the King of Sardinia [V-ITALY]
- `parma-marielouise`: Parma to Marie-Louise [V-ITALY]
- `legations-pope`: The Legations back to the Pope, with Austrian garrisons [V-ITALY]
- `marches-pope`: The Marches back to the Pope [V-ITALY]
- `naples-ferdinand`: Ferdinand restored in Naples [V-ITALY]
- `savoy-sardinia`: Savoy returned to the King of Sardinia [V-ITALY]
- `swiss-neutral`: Swiss neutrality; Geneva, Valais and Neuchâtel new cantons [V-SWISS]
- `slave-declaration`: A declaration condemning the trade, its end left to each power [V-SLAVE]
- `rank-arrival`: Envoys rank by class and date of arrival [V-RANK]
- `rivers-free`: Free navigation of the Rhine and other rivers [V-RIVERS]
- `france-equal`: France admitted to the great powers' committee [V-FRANCE]
- `triple-alliance`: A defensive treaty of Austria, Britain and France [V-FRANCE]
- `orange-marriage`: A grand duchess for the Prince of Orange [V-DYN]
- `ionian-britain`: The Ionian Islands a British protectorate [V-DYN]

# Appendix: The Peace of Lodi, objectives

| Objective | Power | Weight | Fixed | Achieved by (share) / spoiled by | Source |
|---|---|---|---|---|---|
| `mil-ghiara` | Milan | 10 | yes | ghiara-milan (1) | [L-LOMBARD](#l-lombard) |
| `mil-title` | Milan | 11 | yes | sforza-recognised (1) | [L-SFORZA](#l-sforza) |
| `mil-crema` | Milan | 6 | draw 6 | crema-milan (1) | [L-LOMBARD](#l-lombard) |
| `mil-bergamo` | Milan | 8 | draw 4 | bergamo-milan (1) | [L-LOMBARD](#l-lombard) |
| `mil-brescia` | Milan | 6 | draw 2 | brescia-milan (1), brescia-split (0.7) | [L-LOMBARD](#l-lombard) |
| `mil-cremona` | Milan | 6 | draw 1 | cremona-milan (1) | [L-LOMBARD](#l-lombard) |
| `mil-amnesty` | Milan | 4 | draw 1 | amnesty (1) | [L-LOMBARD](#l-lombard) |
| `mil-alessandria` | Milan | 13 | draw 4 | alessandria-milan (1) | [L-MINORS](#l-minors) |
| `mil-novara` | Milan | 10 | draw 2 | novara-milan (1) | [L-MINORS](#l-minors) |
| `mil-aragon` | Milan | 4 | draw 2 | aragon-marriage (1) | [L-MARRIAGES](#l-marriages) |
| `mil-investiture` | Milan | 5 | draw 1 | sforza-investiture (1) | [L-SFORZA](#l-sforza) |
| `mil-no-galleys` | Milan | 3 | draw 1 | −naval-subsidy (1) | [L-OTTOMAN](#l-ottoman) |
| `ven-crema` | Venice | 12 | yes | crema-venice (1) | [L-LOMBARD](#l-lombard) |
| `ven-bergamo` | Venice | 12 | yes | bergamo-venice (1) | [L-LOMBARD](#l-lombard) |
| `ven-brescia` | Venice | 10 | yes | brescia-venice (1), brescia-split (0.5) | [L-LOMBARD](#l-lombard) |
| `ven-cremona` | Venice | 10 | draw 2 | cremona-venice (1) | [L-LOMBARD](#l-lombard) |
| `ven-ghiara` | Venice | 10 | draw 2 | ghiara-venice (1) | [L-LOMBARD](#l-lombard) |
| `ven-sultan` | Venice | 7 | draw 2 | venice-sultan (1) | [L-OTTOMAN](#l-ottoman) |
| `ven-galleys` | Venice | 5 | draw 6 | naval-subsidy (1) | [L-OTTOMAN](#l-ottoman) |
| `ven-no-crusade-tax` | Venice | 4 | draw 0.5 | −crusade (1) | [L-OTTOMAN](#l-ottoman) |
| `ven-league` | Venice | 6 | draw 3 | league-25 (1), league-short (0.5) | [L-LEAGUE](#l-league) |
| `ven-captains` | Venice | 3 | draw 2 | no-poaching (1) | [L-LOMBARD](#l-lombard) |
| `flo-trade` | Florence | 10 | yes | trade-restored (1) | [L-TRADE](#l-trade) |
| `flo-pescaia` | Florence | 7 | draw 3 | pescaia-florence (1) | [L-TUSCANY](#l-tuscany) |
| `flo-foiano` | Florence | 10 | yes | foiano-florence (1) | [L-TUSCANY](#l-tuscany) |
| `flo-no-costs` | Florence | 5 | draw 2 | −war-costs (1), −war-costs-half (0.5) | [L-TUSCANY](#l-tuscany) |
| `flo-league` | Florence | 7 | draw 2 | league-25 (1), league-short (0.5) | [L-LEAGUE](#l-league) |
| `flo-giglio` | Florence | 10 | draw 2 | giglio-florence (1) | [L-TUSCANY](#l-tuscany) |
| `flo-siena` | Florence | 4 | draw 0.5 | siena-peace (1) | [L-TUSCANY](#l-tuscany) |
| `flo-sforza` | Florence | 5 | draw 1 | sforza-recognised (1) | [L-SFORZA](#l-sforza) |
| `flo-no-galleys` | Florence | 3 | draw 1 | −naval-subsidy (1) | [L-OTTOMAN](#l-ottoman) |
| `flo-arbitration` | Florence | 3 | draw 2 | arbitration (1) | [L-LEAGUE](#l-league) |
| `nap-pescaia` | Naples | 10 | yes | pescaia-naples (1) | [L-TUSCANY](#l-tuscany) |
| `nap-free-hand` | Naples | 10 | yes | exclusions (1) | [L-LEAGUE](#l-league) |
| `nap-costs` | Naples | 8 | draw 3 | war-costs (1), war-costs-half (0.5) | [L-TUSCANY](#l-tuscany) |
| `nap-giglio` | Naples | 7 | draw 3 | giglio-naples (1) | [L-TUSCANY](#l-tuscany) |
| `nap-foiano` | Naples | 13 | draw 1 | foiano-naples (1) | [L-TUSCANY](#l-tuscany) |
| `nap-milan-claim` | Naples | 5 | draw 1 | −sforza-recognised (0.4) | [L-SFORZA](#l-sforza) |
| `nap-marriage` | Naples | 5 | draw 2 | aragon-marriage (1) | [L-MARRIAGES](#l-marriages) |
| `nap-league` | Naples | 4 | draw 1 | league-short (1), league-25 (0.8) | [L-LEAGUE](#l-league) |
| `nap-sforza-ghiara` | Naples | 8 | draw 1 | ghiara-venice (1) | [L-LOMBARD](#l-lombard) |
| `pap-crusade` | The Papacy | 12 | yes | crusade (1), league-25 (0.6), papal-presidency (0.3), naval-subsidy (0.3) | [L-OTTOMAN](#l-ottoman) |
| `pap-rome` | The Papacy | 10 | yes | papal-presidency (1) | [L-LEAGUE](#l-league) |
| `pap-league` | The Papacy | 6 | draw 3 | league-25 (1), league-short (0.5) | [L-LEAGUE](#l-league) |
| `pap-no-sultan` | The Papacy | 9 | draw 2 | −venice-sultan (1) | [L-OTTOMAN](#l-ottoman) |
| `pap-sforza` | The Papacy | 10 | draw 1 | sforza-recognised (1) | [L-SFORZA](#l-sforza) |
| `pap-arbitration` | The Papacy | 4 | draw 1 | arbitration (1) | [L-LEAGUE](#l-league) |
| `pap-alfonso` | The Papacy | 3 | draw 1 | pescaia-naples (1) | [L-TUSCANY](#l-tuscany) |
| `pap-galleys` | The Papacy | 7 | draw 1 | naval-subsidy (1) | [L-OTTOMAN](#l-ottoman) |
| `gen-league` | Genoa | 20 | yes | genoa-in-league (1) | [L-LEAGUE](#l-league) |
| `gen-trade` | Genoa | 8 | draw 1 | trade-restored (1) | [L-TRADE](#l-trade) |
| `gen-sforza` | Genoa | 6 | draw 1 | sforza-recognised (1) | [L-SFORZA](#l-sforza) |
| `sav-novara` | Savoy | 15 | yes | novara-savoy (1) | [L-MINORS](#l-minors) |
| `sav-marriage` | Savoy | 10 | draw 1 | savoy-marriage (1) | [L-MARRIAGES](#l-marriages) |
| `sav-alessandria` | Savoy | 6 | draw 1 | alessandria-montferrat (1) | [L-MINORS](#l-minors) |
| `man-castiglione` | Mantua | 20 | yes | castiglione-mantua (1) | [L-LOMBARD](#l-lombard) |
| `man-league` | Mantua | 6 | draw 1 | league-25 (1), league-short (0.5) | [L-LEAGUE](#l-league) |
| `man-sforza` | Mantua | 8 | draw 1 | sforza-recognised (1) | [L-SFORZA](#l-sforza) |
| `mon-alessandria` | Montferrat | 20 | yes | alessandria-montferrat (1) | [L-MINORS](#l-minors) |
| `fer-league` | Ferrara | 15 | yes | borso-league (1) | [L-LEAGUE](#l-league) |
| `fer-parma` | Ferrara | 10 | yes | parma-ferrara (1) | [L-MINORS](#l-minors) |
| `sie-peace` | Siena | 15 | yes | siena-peace (1) | [L-TUSCANY](#l-tuscany) |
| `flo-genoa` | Florence | 6 | draw 4 | genoa-in-league (1) | [L-LEAGUE](#l-league) |

# Appendix: The Peace of Lodi, historical clauses

- `crema-venice`: Crema stays Venetian; Cerreto's walls razed [L-LOMBARD]
- `bergamo-venice`: The Duke gives back the Bergamasque places [L-LOMBARD]
- `brescia-venice`: The Duke gives back the Brescian places [L-LOMBARD]
- `ghiara-milan`: The Ghiara d'Adda stays the Duke's [L-LOMBARD]
- `cremona-milan`: Cremona stays the Duke's [L-LOMBARD]
- `adda-border`: The Adda as in the Peace of Cremona of 1441; the Brivio bastion razed [L-LOMBARD]
- `castiglione-mantua`: Castiglione delle Stiviere back to Mantua [L-LOMBARD]
- `amnesty`: Pardon for those who sided with the Duke [L-LOMBARD]
- `no-poaching`: Neither side hires the other's captains [L-LOMBARD]
- `sforza-recognised`: Francesco Sforza recognised as Duke of Milan [L-SFORZA]
- `venice-sultan`: Venice keeps its own peace with the Sultan [L-OTTOMAN]
- `naval-subsidy`: Milan and Florence pay for twenty Venetian galleys [L-OTTOMAN]
- `league-25`: A defensive league for twenty-five years and beyond [L-LEAGUE]
- `exclusions`: Alfonso free to fight Genoa, Sigismondo Malatesta and Astorgio Manfredi [L-LEAGUE]
- `borso-league`: Borso d'Este in the League with an honourable place [L-LEAGUE]
- `arbitration`: Disputes go to arbiters; no dispute breaks the peace [L-LEAGUE]
- `papal-presidency`: The League proclaimed at Rome under the Pope [L-LEAGUE]
- `pescaia-naples`: Alfonso keeps Castiglione della Pescaia [L-TUSCANY]
- `giglio-naples`: Alfonso keeps Giglio [L-TUSCANY]
- `foiano-florence`: Alfonso's army leaves Florentine territory [L-TUSCANY]
- `siena-peace`: Siena and Florence give back what each took [L-TUSCANY]
- `trade-restored`: Trade and tolls as before the war; the bans on Florentines lifted [L-TRADE]
- `alessandria-milan`: Montferrat gives back the Alessandrino places [L-MINORS]
- `novara-milan`: Savoy gives back the Novarese places [L-MINORS]
- `savoy-marriage`: Filippo Maria Sforza betrothed to Maria of Savoy [L-MARRIAGES]
- `aragon-marriage`: Sforza and Aragon joined by marriage [L-MARRIAGES]
- `este-marriage`: Beatrice d'Este marries Tristano Sforza [L-MARRIAGES]

