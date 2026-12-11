# DATA: sources, confidence and simplifications

Everything historical in *Plenipotentiaries* comes from the sources below. Each objective, issue and
event in the scenario folders (`game/<scenario>/`) carries a `source` key that points to a section of
this file: `W-…` Westphalia, `L-…` Lodi, `U-…` Utrecht, `V-…` Vienna, `B-…` Berlin, `P-…` Paris. Vienna
and Lodi list their sources just below; the four later scenarios each open with their own list. The appendix at the end, made by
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

# Westphalia (December 1643 – October 1648)

Sources for the Westphalia scenario (`game/westphalia/`, keys `W-…`). The treaty texts were read in
the Latin of the modern (APW) paragraph numbering; where an older print numbers differently, that is
said. The Acta Pacis Westphalicae online (apw.digitale-sammlungen.de) refused automated access, and
the IEG Mainz treaty server returned nothing: both are cited, not read.

- [IPO/IPM] *Instrumenta pacis Westphalicae*, the Latin texts of the Instrumentum Pacis Osnabrugense
  (Emperor–Sweden) and Monasteriense (Emperor–France), 24 October 1648, Latin Wikisource after the
  Bibliotheca Augustana (R): https://la.wikisource.org/wiki/Instrumenta_pacis_Westphalicae
- [IPO 1649] [IPM 1649] The German prints of 1649, German Wikisource (R; their paragraph numbers
  sometimes differ): https://de.wikisource.org/wiki/Westf%C3%A4lischer_Friede_-_Vertrag_von_Osnabr%C3%BCck
  and https://de.wikisource.org/wiki/Westf%C3%A4lischer_Friede_-_Vertrag_von_M%C3%BCnster
- [Avalon] The IPM in English, Avalon Project, Yale Law School (R; its Roman numbering does not match
  the standard §§): https://avalon.law.yale.edu/17th_century/westphal.asp
- [Münster 1648] The Peace of Münster between Spain and the States General, 30 January 1648, French
  text after Dumont (R): https://mjp.univ-perp.fr/traites/1648pb.htm
- [Repgen] K. Repgen, overview essay for the exhibition *1648: Krieg und Frieden in Europa*, LWL
  (1998) (R): https://lwl.org/westfaelischer-friede-download/wfe-t/wfe-txt1-38.htm
- [Jaitner] K. Jaitner, on the papal protests, same series (R):
  https://lwl.org/westfaelischer-friede-download/wfd-t/wfd-txt1-06.htm
- [Roeck] B. Roeck, on Venice and Contarini's mediation, same series (R): wfe-txt1-16; and the
  series' chronology of the envoys' entries (R): wfe-txt1-41.
- [NDB/ADB] Deutsche Biographie, "Trauttmansdorff, Maximilian Graf von" (R):
  https://www.deutsche-biographie.de/sfz82895.html ; M. Hengerer on Ferdinand III (LMU, PDF) for the
  date of the Emperor's own-hand secret instruction of 16 October 1645 (R for the date).
- Wikipedia (R): EN "Peace of Westphalia", "Peace of Münster", "Torstenson War", "Battle of Jankau",
  "Battle of Lens", "Battle of Zusmarshausen"; DE "Westfälischer Friede", "Ulmer Waffenstillstand",
  "Waffenstillstand von Kötzschenbroda"; FR "Abel Servien"; CS "Obléhání Prahy (1648)"; and the
  envoys' biographies.
- Cited, not read (C): *Acta Pacis Westphalicae* (APW), esp. I 1 no. 29 (the secret instruction);
  J. G. von Meiern, *Acta pacis Westphalicae publica* (1734–36); F. Dickmann, *Der Westfälische
  Frieden* (1959); D. Croxton, *Peacemaking in Early Modern Europe* (1999); *Historisches Lexikon der
  Schweiz*, "Wettstein, Johann Rudolf".

## W-POWERS: powers, envoys, the congress's form

- The Emperor (Ferdinand III): Count Johann Ludwig of Nassau-Hadamar entered Münster on 13 July 1643,
  Isaak Volmar on 9 October 1643; Count Lamberg and Johann Krane at Osnabrück; they signed the IPO
  (LWL chronology; IPO 1649). **H**
- Trauttmansdorff arrived at Münster on 25 November 1645 (ADB; the game's events say "late November")
  and left in July 1647 (Repgen: 16 July; NDB "im Juli 1647"; ADB's 6 June looks wrong). **H/M**
- The Emperor's own-hand secret instruction to Trauttmansdorff, Linz, 16 October 1645 (Hengerer, R);
  that it allowed Alsace and, at the last, Breisach to be given up is cited from APW only (C). **M**
- France: Longueville entered Münster on 30 June 1645; d'Avaux and Servien (named 30 September
  1643); d'Avaux recalled 13 March 1648, Servien sole plenipotentiary from 20 March 1648 and the only
  French signature on 24 October (fr.wikipedia, C for the signature). Their rivalry is well known. **H/M**
- Spain: Peñaranda accredited about 5 July 1645; Saavedra Fajardo; Antoine Brun and Joseph de
  Bergaigne for the Netherlands and Franche-Comté (Bergaigne died before the peace). **H**
- Sweden: Johan Oxenstierna and Johan Adler Salvius; both signed the IPO (IPO 1649). **H**
- The Dutch Republic: eight deputies (EN Wikipedia "Peace of Münster" names Pauw and Mathenesse for
  Holland, de Knuyt for Zeeland, van Reede for Utrecht, van Donia, Ripperda, Clant, van Gent; another
  page says six). The game names Pauw and de Knuyt. **M**
- Signing: both instruments were signed at Münster on 24 October 1648; the IPO's text says
  "Osnabrugis", but the Swedes signed at Münster (Repgen; the IPO had been read out as finished at
  Osnabrück on 6 August 1648). **H**
- Money, opinion and forces are game numbers. The personas describe manner and are game text.

## W-VENUES: the two tables, the mediators, Venice

- Münster for the Emperor and France (and Spain and the Dutch), Osnabrück for the Emperor and Sweden
  (Repgen). **H**
- Alvise Contarini reached Münster on 16 November 1643 (Roeck); the IPM's preamble names him alone as
  mediator, and §119 names "Respublica Veneta, uti mediatrix"; the nuncio Chigi, who entered Münster
  on 19 March 1644, is named nowhere in the treaty (IPM; LWL chronology). **H**
- Chigi would not deal with Protestants directly; Contarini could, and did (Roeck). **M**
- Danish mediation at Osnabrück ended with the Torstensson war and was not revived (Repgen): hence no
  mediator at Osnabrück. **H**
- Venice's war for Crete (from 1645) and its wish for the Christian princes' help are context (Roeck);
  "the Christian princes help Venice in Crete" (`candia-aid`) is a game clause. **M/game**
- Venice is a playable lesser state with *measured* aims (`ven-peace`: no great power humiliated;
  `ven-progress`: fourteen clauses signed): a mediator's success is a settlement, not land. The papal
  mediator is a `[[mediator]]` without a seat (see W-PAPACY).

## W-ESTATES: the estates as players and bots

- Bavaria: Maximilian I; envoys Haslang and Johann Adolf Krebs (Krebs signed the IPM). **H**
- Brandenburg: Frederick William (elector from 1640, Reformed); Count Johann VIII of Sayn-Wittgenstein,
  who signed. **H**
- Saxony: John George I; Johann Ernst Pistoris among the envoys (Leuber not verified). Saxony's
  Lutheran opposition to including the Reformed is the general view (Dickmann, C). **M**
- The Palatinate: Charles Louis, son of Frederick V; no envoy's name verified: "Charles Louis's
  envoys". **H/M**
- Hesse-Kassel: Landgravine Amalie Elisabeth, regent, ally of Sweden and France (Repgen). Envoy names
  not verified. **H/M**
- The Swiss: Johann Rudolf Wettstein, burgomaster of Basel, at the congress 4 December 1646 – 6
  December 1647, first for the Reformed cantons, later for the whole Confederation (HLS, C). **M**

## W-PAPACY: the Holy See, not at the table

- Chigi's notarised protests at Münster of 14 and 26 October 1648 (Jaitner; Repgen gives 14 and 24
  October, repeated 19 February 1649), and a protest of 18 May 1648 against the Spanish–Dutch peace
  (Jaitner). **H/M** on the second date.
- The brief *Zelo domus Dei* is dated 26 November 1648 and was sent for publication only in August
  1650 (Jaitner; Repgen: published September 1650). **H**
- In the game the Holy See is `seated = false` with a low tolerance: it receives the treaty and, if
  the religious and secularising clauses weigh too much, refuses it (the event `zelo`). The refusal
  changes nothing else, as the real protest changed nothing: the anti-protest clause (W-PEACE) was
  written for it.

## W-ALSACE: France's satisfaction in Alsace

- IPM §73: Breisach, "Lantgraviatum Superioris et Inferioris Alsatiae, Suntgoviam,
  Praefecturamque Provincialem decem Civitatum Imperialium" pass to France; §74 "absque ulla
  reservatione"; §76 a garrison in Philippsburg "protectionis ergo"; §87 the ten towns keep their
  immediacy, "Ita tamen, ut praesenti hac declaratione nihil detractum intelligatur" of the King's
  rights; §88 "tres Milliones Librarum Turonensium" to Archduke Ferdinand Charles, in thirds in
  1649–1651, paid at Basel. All read in the Latin (R). **H**
- The fief: in its reply of 7 January 1646 France itself asked for Alsace as an imperial fief with a
  seat and vote; from 17 May 1646 the Imperial side offered sovereignty instead, which France took,
  though it reconsidered into 1647 (Repgen). So `alsace-fief` is France's early demand, which the
  Emperor did not want (France at the Diet); the game weighs it so. **H**
- Preliminary agreement on France's satisfaction, 13 September 1646 (Repgen; ADB). **H**
- `alsace-habsburg`, `breisach-razed`, `breisach-empire`, `decapole-free`, `decapole-france`,
  `philippsburg-restored` are game alternatives. Spain's aim against a French Alsace (the "Spanish
  Road") is the standard reading of Spain's interest (Dickmann, C). **M**

## W-FRONTIER: Metz, Pinerolo, Lorraine

- IPM §70 (Metz, Toul and Verdun, French since 1552); §72 (Pinerolo); §§92–98 confirm the Treaty of
  Cherasco of 1631 for Mantua and Savoy, except Pinerolo (R). **H**
- IPM §4: "Controversia Lotharingica vel arbitris utrimque nominandis submittatur, vel Tractatu
  Gallo-Hispanico [componatur]" (R): the Lorraine question was left out. **H**
- Charles IV of Lorraine, his duchy occupied by France, fought in Spanish service until the 1650s
  (general knowledge, C); in the game he is `seated = false` (his envoys were kept out by France: **M**)
  and may refuse the treaty (`lorraine-refuses`).
- `metz-protectorate`, `lorraine-restored`, `lorraine-france` are game alternatives.

## W-SPAIN: the war of France and Spain

- IPM §3: no aid to the other's enemies, "Circulus quidem Burgundicus sit maneatque membrum Imperii.
  Bellis tamen in eo iam vertentibus, nec Imperator nec ullus Imperii Status se immisceat" (R). **H**
- The Franco-Spanish war went on until the Peace of the Pyrenees (1659), which gave France Roussillon
  and most of Artois; `fs-peace` and `fs-truce` are game clauses, not 1648 history. **H** (for 1659)
- Mazarin's scheme of 1646 to exchange Catalonia for the Spanish Netherlands, and its becoming known
  to the Dutch early in 1646 (d'Estrades sent to The Hague in February 1646): secondary sources only,
  no exact date or channel found (C). **M/L**
- Catalonia in revolt and under French protection from 1641; OHM draws it inside France on 24
  October 1648 (see the map note). `catalonia-spain`, `catalonia-france`, `netherlands-exchange` are
  game clauses.

## W-DUTCH: the Republic and Spain

- Peace of Münster, 30 January 1648 (R, French text): art. 1 "libres & Souverains Estats"; art. 3
  each keeps what it holds, "Brabant, Flandres & ailleurs" (Overmaas to a mixed chamber); arts. 5–6
  the Indies; art. 14 the Scheldt, the Sas and the Zwin "tenues closes". Ratifications exchanged and
  sworn on 15 May 1648 (Repgen). **H**
- The treaty does not exclude the Republic from the Empire: art. 53 binds the King to procure the
  Empire's neutrality and friendship (R). The game makes no "exemption from the Empire" clause for the
  Dutch. **H**
- Spain's earlier offers (a truce, as in 1609) and the Republic's 1644 promise to France not to make
  a separate peace are the standard account (Dickmann, Croxton, C). **M**
- "France as a friend, not a neighbour" (`dut-no-neighbour`) is the game's phrasing of the Dutch fear
  of the exchange plan, not a quotation.

## W-SWEDEN: Sweden's satisfaction, Brandenburg's compensation

- IPO X §2: "Totam Pomeraniam Citeriorem … una cum insula Rugia", with "Stettinum, Gartz, Dam, Golnau
  et Insulam Wollin" and the Oder's three mouths; §6 Wismar with Poel and Neukloster; §7 the
  archbishopric of Bremen and bishopric of Verden; §9 Sweden "in immediatum Imperii Statum" (R). That
  the lands are imperial fiefs with Diet votes: wider text and secondary sources (C on wording). **H**
- The Swedish–Imperial agreement on Pomerania is dated 18 February 1647 (Repgen). **H**
- IPO XI: §1 Halberstadt, §4 Minden, §5 Kammin; §6 "expectantia in Archiepiscopatum
  Magdeburgensem" (R). That it fell due at the death of Administrator August of Saxony (1680): C. **H/M**
- `pomerania-sweden`, `pomerania-brandenburg`, `bremen-church`, `magdeburg-brandenburg`,
  `magdeburg-saxony` are game alternatives.

## W-ARMY: satisfying the soldiers

- IPO XVI §8: "quinque myriades Imperialium Thalerorum … tribus terminis" (five million) paid by seven
  circles; the estates fixed the sum on 12 June 1648 (Repgen, R; some give 13 June). **H**
- Sweden's demand of 10 million (May 1648) and the estates' first offer of about 1.3 million come
  from a chronology snippet and Meiern's index headings (C): the game's `army-high` and `army-low`.
  **M/L**. (A "20 million" figure seen in older summaries was not confirmed and is not used.)
- IPO XV: Hesse-Kassel gets "sexies centena millia thalerorum Imperialium" (600,000) from Mainz,
  Cologne, Paderborn, Münster and Fulda, and keeps the abbey of Hersfeld (R). **H**

## W-RELIGION: the normative year and the religious settlement

- IPO V §2: "sit dies prima Ianuarii anni [1624]" (R). **H**
- IPO V §34 private devotion at home "sine inquisitione aut turbatione"; §36 voluntary emigration;
  §37 at least five years for those without worship in 1624, three for later converts (R). **H**
- IPO V §§38–41: the Silesian dukes of Brieg, Liegnitz, Münsterberg and Oels and the city of Breslau
  keep their rights; Lutheran nobles in other Silesian duchies and Lower Austria not expelled; three
  churches outside Schweidnitz, Jauer and Glogau; more refused "ob Caesareanorum Plenipotentiariorum
  contradictiones" (R). **H**
- IPO V §52: in religious matters "sola amicabilis compositio lites dirimat, non attenta votorum
  pluralitate" (the phrase *itio in partes* is not in the text); §53 ff. parity of the Chamber Court
  (R). **H**
- IPO VII §1: the rights extend to "iis, qui inter illos Reformati vocantur" (R). **H**
- The Catholic date of 12 November 1627 from the Peace of Prague (1635), and the Protestant demand for
  1618, are the standard account (Dickmann, C). **M**
- Sensitive matter: the ruler's right to determine his subjects' religion, and the forced emigration
  it implied, are religious coercion. The clauses say so plainly (`reformandi-limited`,
  `cuius-regio`). `cuius-regio` (unbounded) is an aim only through the Emperor's and Bavaria's public
  view, as their historical position; no power is rewarded for persecution as such, and the debrief
  shows what was agreed: private worship and years to emigrate.

## W-CONSTITUTION: the Emperor and the estates

- IPO VIII §2: the estates' vote on "leges ferendae, vel interpretandae, bellum decernendum, tributa
  indicenda …" and peace and alliances; the right of alliance "ita tamen, ne eiusmodi foedera sint
  contra Imperatorem et Imperium, pacemque eius publicam" (R). **H**
- The Peace of Prague's ban on leagues and its single imperial army (1635) as the Emperor's position:
  standard account (C). **M**. `prague-army` and `alliances-free` are game alternatives.

## W-PALATINATE: the Palatinate and the electoral hat

- IPO IV §3: Bavaria keeps the electoral dignity and "Palatinatus Superior totus una cum comitatu
  Cham"; §5 "institutus sit Electoratus octavus" for Charles Louis; §6 the Lower Palatinate restored (R). **H**
- An alternation of the electorate between the two lines was **not** found in the sources read: the
  only alternation in the treaty is the bishopric of Osnabrück (IPO XIII). `electorate-alternate` is
  a game alternative. **game**
- The Palatine family's exile at The Hague (the "Winter Queen") is general knowledge (C): the Dutch
  aim `dut-palatine`.

## W-PEACE: amnesty, guarantee, protest

- IPO II: "Sit utrinque perpetua oblivio et amnestia" (R); IPO IV §§51–53: the full amnesty for those
  not Habsburg subjects; hereditary subjects pardoned "quoad personas, vitam, famam et honores", but
  property confiscated before is excluded (R). **H**
- IPO XVII §3: "Contra hanc Transactionem … nulla iura Canonica vel civilia …" nor protests or
  contradictions shall be admitted; the 1649 German print numbers it §2 (R). **H**
- IPO XVII §5 all parties defend the peace "contra quemcunque sine religionis distinctione"; §6 after
  three years without remedy all "arma sumere" (R). **H**
- `amnesty-full`, `amnesty-prague` are game alternatives (the latter after the Peace of Prague of
  1635, C).

## W-SWISS: the Swiss exemption

- IPM §61 and IPO VI: Basel and the cantons "in possessione vel quasi plenae libertatis et exemptionis
  ab Imperio" (R); IPO VI voids the related court processes. **H**
- `swiss-courts` (only Basel freed from the Chamber Court, Wettstein's first request) follows HLS (C). **M**

## W-REGIONS: places and the map

- Coordinates from Wikipedia. A town stands for its province: Ensisheim–Colmar for Alsace (placed
  between them), Hagenau for the ten towns, 's-Hertogenbosch for the Generality lands, Stade for
  Bremen-Verden, Halberstadt for Halberstadt and Minden, Barcelona for Catalonia, Perpignan for
  Roussillon, Brussels for the Spanish Netherlands.
- Occupation at the start (late 1643): France in Alsace, Breisach (1638), the Three Bishoprics,
  Lorraine, Pinerolo, Catalonia and Roussillon; Sweden in Pomerania and Wismar; the Dutch in
  's-Hertogenbosch, Breda, Maastricht; Bavaria in both Palatinates (with Spanish troops at
  Frankenthal). Philippsburg falls to France in September 1644 and Bremen-Verden to Sweden in 1645
  (events). **H/M**
- The map: Natural Earth land, lakes and rivers; OpenHistoricalMap states valid on 24 October 1648
  (CC0). OHM has no polygon for that date for Saxony, the Palatinate, Flanders or the Spanish
  Netherlands as a whole (its provinces are used); it draws Catalonia inside France. Coastlines are
  modern.

## W-EVENTS: events

| Event | Date | Source | Conf. |
|---|---|---|---|
| Torstensson invades Holstein; Danish mediation ends | 12 Dec 1643 | EN WP "Torstenson War"; Repgen | H |
| Philippsburg taken; Jankau | Sept 1644; 6 Mar 1645 | EN WP; Repgen ("6/7 March") | H |
| Peace of Brömsebro; Swedes in Bremen-Verden | 13/23 Aug 1645 (O.S./N.S.) | Repgen; EN WP | H |
| Trauttmansdorff arrives | 25 Nov 1645 | ADB | M |
| Mazarin's exchange plan known at The Hague | early 1646 | secondary only | L/M |
| France's satisfaction agreed | 13 Sept 1646 | Repgen; ADB | H |
| Truce of Ulm | 14 Mar 1647 | DE WP | H |
| Maximilian renounces it | 14 Sept 1647 | DE WP | H |
| Spain and the Dutch sign at Münster | 30 Jan 1648 (sworn 15 May) | treaty text; Repgen | H |
| Zusmarshausen; the Lesser Town of Prague taken | 17 May; 26 July 1648 | EN/CS WP | H |
| Day of the Barricades | 26–27 Aug 1648 | standard (C) | H |
| Quarrels over precedence and titles | throughout | standard account (C) | game |
| The armies forage while the talks drag | throughout | game event | game |
| Chigi's protests; *Zelo domus Dei* | 14 & 24/26 Oct 1648; brief dated 26 Nov 1648 | Jaitner; Repgen | H |
| Lorraine refuses | after 1648 | C | M |

Not used: Kötzschenbroda (6 September 1645, Saxony's truce with Sweden), checked but left out to
keep the events few; the Battle of Lens (20 August 1648).

## W-HISTORY: the outcome (the debrief)

The IPM and IPO of 24 October 1648 and the Spanish–Dutch peace of 30 January 1648, as in the
sections above. France: Alsace with the Landvogtei, Breisach, Philippsburg's garrison, the Three
Bishoprics, Pinerolo, the Emperor's neutrality in the Spanish war, the guarantee; the war with Spain
went on to 1659. Sweden: Western Pomerania, Wismar, Bremen-Verden, an estate of the Empire, five
million thalers. The Emperor: hereditary lands exempt, Bavaria kept in its electorate. Spain and the
Dutch: sovereignty, uti possidetis, the closed Scheldt, the Indies. Bavaria: the fifth electorate and
the Upper Palatinate; Charles Louis the eighth electorate and the Lower Palatinate. Brandenburg:
Eastern Pomerania, Halberstadt, Minden, Kammin, Magdeburg's reversion. **H**

## W-SIMPLIFICATIONS

1. Two instruments, one treaty. The IPM (Emperor–France, Münster) and the IPO (Emperor–Sweden,
   Osnabrück) were separate texts that repeated much of each other (amnesty, the Palatinate, the
   Swiss, the guarantee) and were signed together at Münster on 24 October 1648. The game keeps one
   treaty: each issue has the venue where it was negotiated (`[[venue]]`), a package may not mix the
   two tables, and the issues found in both instruments (the Palatinate, amnesty and guarantee) have
   no venue. The Spanish–Dutch peace, a third and separate treaty signed nine months earlier, is
   folded into the Münster table.
2. The Emperor stands for the House of Austria, for the Empire as a whole and, where the estates
   paid (the Swedish army's five million, Hesse's 600,000), for the circles and prince-bishoprics
   that paid. The estates' collective role (their admission in 1645, their deputations and votes) is
   reduced to Bavaria, Brandenburg and Saxony signing the clauses that touched them.
3. Sessions are stages of a five-year congress (nine, from December 1643 to August 1648), not
   meetings; the opening of 1643–44 is compressed into the first.
4. The mediators: Contarini (Venice, playable) tables compromises every two sessions, Chigi every
   three; the engine lets them table at either table, though in reality neither mediated at
   Osnabrück.
5. Numbers (money, forces, opinion, public values, weights) are game numbers. The Swedish army's
   high and low sums are the demand and offer of 1648 as cited, not read.
6. Clauses marked as game alternatives (each section names them) did not happen; `fs-peace` is the
   Pyrenees settlement of 1659 offered eleven years early.
7. The map's OHM states are those of 24 October 1648, shown after the congress; Saxony, the
   Palatinate and Flanders are blank for want of a polygon.

# Utrecht (January 1712 – March 1714)

Sources for Utrecht:

- [UK-FR] Treaty of Peace and Friendship between Great Britain and France, Utrecht, 11 April 1713,
  English text of the time, with the renunciations of Philip V (5 November 1712) and of the Dukes of
  Berry and Orléans, Wikisource (R): https://en.wikisource.org/wiki/Peace_and_Friendship_Treaty_of_Utrecht_between_France_and_Great_Britain
- [ES-UK] Tratado de paz y amistad entre España y Gran Bretaña, Utrecht, 13 July 1713, Spanish text,
  Wikisource (R): https://es.wikisource.org/wiki/Tratado_de_Paz_y_Amistad_de_Utrecht_entre_Espa%C3%B1a_y_Gran_Breta%C3%B1a ;
  the English text (only consulted, C): https://en.wikisource.org/wiki/Peace_and_Friendship_Treaty_of_Utrecht_between_Spain_and_Great_Britain
- Wikipedia, English (R): Peace of Utrecht; Treaty of Rastatt; Battle of Denain; Asiento de Negros.
  German (R): Friede von Utrecht; Friede von Rastatt.
- IEG Mainz, *Europäische Friedensverträge der Vormoderne* / FriVer+ (TU Darmstadt), the record of the
  Franco-Prussian treaty of 11 April 1713 and its ratification of 17 April (seen only in a search
  result, C): https://exist.ulb.tu-darmstadt.de/2/v/pa000299-1971
- Historisches Lexikon der Schweiz, "Neuenburg (Fürstentum)": France's recognition of the 1707
  succession at Utrecht (seen in a search result, C): https://hls-dhs-dss.ch/de/articles/026465/
- 18th- and 19th-century accounts of the quarrel between the servants of Ménager and of Count
  Rechteren (a letter from Utrecht of 1712; *Household Words* vol. XV), seen in search results only (C).
- Cited by these but not read (C): the other treaties of 11 April 1713 (France with the Dutch
  Republic, Savoy, Prussia, Portugal), the Asiento contract of Madrid (26 March 1713), the Rastatt and
  Baden texts; G. M. Trevelyan, *England under Queen Anne*, vol. III (1934); L. Bély, *Espions et
  ambassadeurs au temps de Louis XIV* (1990); L. and M. Frey (eds.), *The Treaties of the War of the
  Spanish Succession: An Historical and Critical Dictionary* (1995); J. Albareda, *La Guerra de
  Sucesión de España (1700–1714)* (2010).

Map: Natural Earth (as above) and OpenHistoricalMap admin_level 2 relations valid on 11 April 1713,
with a few level-3/4 ones (Savoyard state, Kingdom of Naples, Austrian Circle, Electorate of Bavaria,
Sardinia, Lorraine). Query and ids: `tools/maps/cfg_utrecht.py`, the scratch queries `utrecht-q*.txt`.


## U-POWERS: powers, plenipotentiaries, the congress's form

- The congress opened at Utrecht on 29 January 1712 (WP Peace of Utrecht; DE Friede von Utrecht). **H**
- Britain: Bolingbroke (Henry St John) and Oxford (Harley) for Queen Anne; at Utrecht John Robinson,
  Bishop of Bristol, and the Earl of Strafford, who signed both treaties (UK-FR, ES-UK signatures;
  WP). Matthew Prior's mission to Paris: **M** (WP, C Trevelyan).
- France: Torcy, foreign minister; Huxelles and Ménager signed UK-FR (signatures, R); Polignac was the
  third plenipotentiary (WP) but does not sign the text read. Villars at Rastatt (WP Rastatt). **H**
- Spain: the Duke of Osuna and the Marquis of Monteleón signed ES-UK (R). Philip's envoys were
  admitted late because the allies did not recognise him before the peace (WP). **H/M**
- The Emperor: Count Sinzendorf at Utrecht (C, Frey); Imperial representatives appeared in
  February 1712 after an assurance that the preliminaries were not binding (WP). Eugene at Rastatt
  (WP Rastatt). **H** for Eugene, **M** for Sinzendorf.
- The Dutch Republic: Willem Buys and Bruno van der Dussen among the deputies of the States General;
  Heinsius, Grand Pensionary (C, Frey; WP biographies). **M**
- Savoy (Maffei, del Borgo), Portugal (Tarouca, Luís da Cunha), Prussia (Dönhoff, Ernst von
  Metternich): names from Frey and the biographies (C). **M**
- The Catalans' envoy in London, Pau Ignasi de Dalmases (C, Albareda). **M**
- Utrecht was a set of bilateral treaties (WP lists five with France on 11 April 1713, then Spain's
  with Britain and Savoy on 13 July 1713, with the Dutch on 26 June 1714, with Portugal on 6 February
  1715). The game's sessions, packages and signatures model this. No one mediated: the scenario has no
  mediator. **H**
- The Dutch drawn aim "Peace at last" (a `progress` objective) stands for the Republic's exhaustion:
  "effectively bankrupt" at the end of the war (WP). **H** for the fact, the weight is the game's.
- Money, opinion, reputation and forces are game numbers, not historical figures.
- Spain is the scenario's underdog (`look.json`): Philip kept his crown but lost every European
  possession outside the peninsula, and in bot-against-bot congresses it scores lowest.

## U-SUCCESSION: the crown of Spain and the renunciations

- Joseph I died on 17 April 1711; Charles, the allies' candidate for Spain, became Emperor (DE). **H**
- Philip V recognised by the allies who made peace with him; the Emperor only in 1720 (Treaty of The
  Hague) (WP). **H**
- UK-FR art. VI and the annexed acts: Philip's renunciation of France (5 November 1712, before the
  Cortes) and the reciprocal renunciations of the Dukes of Berry and Orléans (Paris, 19 and 24
  November 1712), registered as a "pragmatic, fundamental, and inviolable law"; ES-UK art. II: the two
  crowns never united. **H** (R)
- The Duke of Orléans' act names the House of Savoy next in the Spanish succession after Philip's
  line (UK-FR annex, R); the Spain–Savoy treaty confirmed it: `savoy-spanish-succession`. **H**
- The deaths of the Duchess and Duke of Burgundy and of their elder son (February–March 1712): WP
  ("a series of deaths between 1712 and 1714"); the exact days are **M** (C).
- The "exchange" of 1712 (Philip to take Savoy, Piedmont and Sicily and keep his French rights,
  Victor Amadeus to have Spain), which Philip refused: C, Trevelyan and Frey. **M**. A game
  alternative, never signed.
- "No renunciation": Torcy's argument that the French law of succession could not be renounced is
  reflected in the treaty's own preamble to the acts ("despite some doubts as to the lawfulness",
  Wikisource editor's note, R). **M**; a game alternative.
- "No peace without Spain" (`charles-spain`): the Whig and Grand Alliance war aim of 1707–1711 (WP). **H**

## U-BRITAIN: the Protestant succession and Dunkirk

- UK-FR art. IV: Louis XIV acknowledges the limitation of the British succession to the Protestant
  line of Hanover and promises that the Pretender shall not return to France (R). **H**
- UK-FR art. IX: Dunkirk's fortifications razed, the harbour filled and the sluices levelled at the
  King's expense within five months, "never repaired again" (R). **H**
- `pretender-stays`, `dunkirk-kept`, `dunkirk-british`: game alternatives; Dunkirk was in British
  hands as a pledge from July 1712 (C, Trevelyan) **M**.
- James Francis Edward Stuart left France for Lorraine early in 1713 (C). **M**

## U-AMERICA: America and the fisheries

- UK-FR art. X: Hudson Bay and its straits restored to Britain; art. XI: damages to the Hudson's Bay
  Company; art. XII: St Christopher's (St Kitts) and Nova Scotia or Acadia with Port Royal to Britain;
  art. XIII: Newfoundland and Placentia to Britain, French fishing and drying of fish allowed from
  Cape Bonavista round the north to Point Riche, Cape Breton and the islands of the Gulf to France (R). **H**
- These lands are off the map: the clauses are of kind `principle` with no place (U-SIMPLIFICATIONS).
- Alternatives (`hudson-france`, `acadia-france`, `placentia-france`, `newfoundland-whole`) are the
  positions bargained over: France held Placentia and posts on the Bay during the war (WP). **M**

## U-ASIENTO: the asiento and trade

- ES-UK art. XII (R): Philip grants Britain and "la compañía de vasallos suyos formada para este fin"
  the faculty "para introducir negros" in Spanish America, "que vulgarmente se llama el *asiento de
  negros*", to the exclusion of Spaniards and all others, "por espacio de treinta años continuos" from
  1 May 1713, on the terms the French had enjoyed, with a territory on the Río de la Plata where the
  company's "negros" are to be "guardados … hasta el tiempo de su venta"; the details are in the
  contract made at Madrid on 26 March 1713, made part of the treaty. **H**
- The contract's figures, 144,000 people over thirty years at 4,800 a year, and one ship of at most
  500 tons a year (the *navío de permiso*): WP Asiento de Negros (R), from the contract (C). **M**
  The British asiento ended in practice with the 1739 war and was bought out by Spain in 1750 (WP). **M**
- ES-UK art. VIII (R): trade with the Indies as under Charles II; no licence to the French or any
  other nation; no land in Spanish America ceded; British help to restore the old limits. **H**
- The Anglo-French treaty of commerce signed on 11 April 1713 (WP list, R); its articles VIII and IX
  were rejected by the Commons in June 1713 (C, Trevelyan). **M** on the vote.
- The Dutch tariff of 1664, restored by the Franco-Dutch commerce treaty of 1713 (C, Frey). **M**

**Why the asiento is in the game, and how.** The asiento was a monopoly on selling enslaved Africans,
human beings counted as cargo. It is in the scenario because it was in the treaty and was one of the
British ministry's main aims (the South Sea Company of 1711 was floated on it). The game:

1. names it plainly in every text: the clause, the issue and the objective say "enslaved Africans"
   and "the trade in enslaved Africans"; the clause text gives the numbers of the contract and says
   that human beings were counted as cargo;
2. makes it only a *drawn* British aim (weight 6, draw 1), never a fixed one, so most British hands do
   not contain it, and Britain's fixed trade aim is the separate art. VIII (no French privileges in
   the Indies);
3. gives it no public-opinion bonus beyond +1 for Britain, no event, no achievement, no reward of any
   kind beyond the objective share; no other power is given an aim to obtain it;
4. keeps the alternatives a player might choose (the French company keeps it; no foreign company
   holds it) without presenting either as humane: in 1713 no negotiating power objected to the trade
   itself, and the game does not invent such an objection;
5. states it in the debrief (U-HISTORY) as what it was.

## U-MED: Gibraltar and Minorca

- ES-UK art. X (R): "la plena y entera propiedad de la ciudad y castillo de Gibraltar", with port and
  fortifications, without territorial jurisdiction or open land communication; Spain's right of
  first refusal; no Jews or Moors to reside; the Catholic religion free. Art. XI: Minorca and Port
  Mahon, the same right of first refusal. **H**
- Gibraltar taken in 1704, Minorca in 1708, both in Charles's name (WP). **H**

## U-BARRIER: the barrier and the Spanish Netherlands

- The Spanish Netherlands to the House of Austria (WP; DE); handed over through the Dutch after the
  Barrier Treaty of 15 November 1715, which gave Dutch garrisons (WP). **H**
- Lille, Aire, Béthune and Saint-Venant back to France; Tournai, Menin, Ypres and Furnes to the
  barrier (Franco-Dutch treaty, C Frey). **M**
- Max Emanuel held Luxembourg, Namur and Charleroi from Philip's cession of 1712 until 1713–14 (WP
  Maximilian II Emanuel: "Duke of Luxembourg, 1712 – 11 April 1713"). **M**
- The Princess des Ursins' principality: ES-UK second separate article, a sovereignty in Limburg with
  30,000 escudos a year, guaranteed by Britain (R); never carried out (C). **H** for the article.
- The Anglo-Dutch condominium in the Spanish Netherlands from 1706 (C). **M**

## U-SAVOY: Savoy, the Alps and Sicily

- ES-UK art. XIV (R): Sicily to the Duke of Savoy; reversion to Spain if his male line fails; never
  to be alienated. **H**
- Savoy received Sicily and parts of the Duchy of Milan (WP). Savoy and Nice restored; Exilles,
  Fenestrelle and Château-Dauphin to Savoy and Barcelonnette to France, along the watershed (C, Frey). **M**
- Victor Amadeus crowned at Palermo, 24 December 1713; Sicily exchanged for Sardinia in 1720 (WP;
  date of the coronation C). **H/M**
- Britain's interest in a Savoyard Sicily (Britain guarantees its non-alienation in art. XIV) gives
  the drawn British aim "Sicily for Savoy, not for the Emperor". **M**

## U-ITALY: Milan, Naples and Sardinia

- At Rastatt Austria received Naples, Milan and Sardinia and the Spanish Netherlands (WP Rastatt;
  DE Rastatt also names Mantua). The Tuscan presidios are added to Naples in the clause text (C). **H/M**
- Milan taken 1706, Naples 1707, Sardinia 1708 (WP). **H**
- `sardinia-bavaria`: a crown for the Elector was discussed in the French proposals (C); the game
  alternative is **L**. `milan-spain`, `naples-spain`: Philip's later wish to recover Italy (the war
  of 1717–1720) (WP). **M**

## U-RASTATT: the Emperor fights on; the Rhine

- Charles VI refused Utrecht; after the French Rhine campaign of 1713 (Kaiserslautern, Landau and the
  Breisgau) he reopened talks; Villars and Eugene met at Rastatt from 26 November 1713 and signed on 6
  March 1714 (other sources 7 March); the Empire's peace at Baden on 7 September 1714 (WP; DE). **H**
- France gave back Breisach, Freiburg and Kehl and its right-bank conquests, kept Landau (DE R). **H**
  Strasbourg stayed French; its return was an Imperial demand of the war years (C). **M**
- Landau fell on 20 August 1713 and Freiburg in November 1713 (C). **M** on the days.
- The treaty was drafted in French (DE R). **H**
- **The venue.** Utrecht and Rastatt are two `[[venue]]`s: the Rhine, the Wittelsbach electors and
  the Emperor's Italian lands are negotiated at Rastatt and cannot be packed with Utrecht clauses.

## U-ELECTORS: the Wittelsbach electors

- Max Emanuel of Bavaria and Joseph Clemens of Cologne, France's allies, were restored to their
  status and possessions at Rastatt (DE R). **H** Their imperial ban (1706) and the Imperial
  occupation of Bavaria (C). **H/M**
- Bonn held by a Dutch garrison (C). **M**

## U-CATALANS: the Catalans

- ES-UK art. XIII (R): Queen Anne "no cesa de instar" that the Catalans keep their property and
  "sus antiguos privilegios"; Philip grants the amnesty and their property, and "todos aquellos
  privilegios que poseen y gozan … los habitadores de las dos castillas". In plain words: **the
  Catalans were abandoned.** Their own constitutions were not kept; Britain accepted it. **H**
- The convention of 14 March 1713 for the evacuation of Catalonia and the armistice in Italy (WP). **H**
- The War of the Catalans (1713–1714) followed (WP); the Junta de Braços voted to resist in July 1713
  and Barcelona fell on 11 September 1714; the constitutions were then abolished (C, Albareda). **H**
- "The Case of the Catalans" (London, 1714), a pamphlet against the ministry (C). **M**
- The Catalans are a power **not at the table** (`seated = false`, tolerance 3): at the end they
  receive the treaty; abandoned (−6 for `catalan-castile`, −2 for the evacuation), they refuse, and
  the event "Barcelona resists" costs Britain opinion and reputation. They have no hand and score
  nothing; they are not a great power and do not count for the durable peace.

## U-PORTUGAL: Portugal

- Franco-Portuguese treaty of 11 April 1713: France recognises Portugal's lands between the Amazon
  and the Oyapock; Spain returns Colonia del Sacramento (6 February 1715) (WP). **H**
- Badajoz: the Methuen treaty of 1703 promised Portugal Spanish frontier towns (C). **M**; never given.

## U-PRUSSIA: Prussia

- France recognised Frederick I's royal title and his claim to Neuchâtel and south-eastern Gelderland,
  and received Orange (C, Britannica summary via search; HLS). **H/M**
- The Guelders treaty of 2 April 1713 between the Emperor and Prussia (WP list, R). **H**
- `guelders-dutch` and `orange-prussia`: game alternatives.

## U-SEPARATE: the separate peace and the betrayal

- The preliminaries of London, 8 October 1711 (DE R; WP "October 1711"). **H**
- Bolingbroke secretly ordered Ormonde to withdraw from the allied effort before Denain, informing
  the French but not the allies (WP Peace of Utrecht, R); during the siege of Le Quesnoy (June 1712)
  Ormonde withdrew towards Dunkirk by a prior agreement with France (WP Denain, R). The date of the
  "restraining orders" (10/21 May 1712) is **M** (C, Trevelyan).
- Denain, 24 July 1712: Villars over the Dutch and Imperials under Eugene, Albemarle taken; Douai
  retaken 31 July, Le Quesnoy 8 October, Bouchain 19 October; the losses "mostly borne by the Dutch"
  (WP Denain, R). **H**
- A suspension of arms covering Spain, 19 August 1712, Paris (WP). **H**
- **How the game models it.** The clause `separate-peace` (Britain and France only sign) is tabled at
  the first session. If it passes, the event `restraining-orders` fires (on the `passed` hook, when
  `treaty.has.separate-peace` is 1): British forces leave the Flanders front and the Netherlands,
  Britain occupies Dunkirk, affinity Britain–Dutch −4 and Britain–Emperor −4, Dutch opinion −5 and
  the Emperor's −4, Britain's reputation −4 (and opinion +2 at home, where the Tories wanted peace).
  Then `denain` reinforces France on the Flanders front and costs the Dutch money and opinion. The
  Dutch and the Emperor have drawn aims that this clause spoils ("No separate peace"), and may try to
  lock it out with `no-separate-peace`. The issue has its own toggle (`separate_peace`).

## U-REGIONS: places and occupations in January 1712

- Allied occupation of Lille (1708), Tournai (1709) and the Spanish Netherlands; Imperial occupation
  of Milan, Naples, Sardinia, Bavaria and Barcelona; British Gibraltar and Minorca; Prussian troops in
  Geldern; French occupation of Savoy and Nice; Savoyard Exilles and Fenestrelle (1708); Max Emanuel in
  Luxembourg and Namur (WP articles cited above; C Frey). **H** for the holders, the force numbers are
  the game's.

## U-EVENTS: events

| Event | Date | Source | Conf. |
|---|---|---|---|
| Joseph I dies; Charles Emperor | 17 Apr 1711 | DE Friede von Utrecht | H |
| The congress opens on the London preliminaries | 29 Jan 1712; 8 Oct 1711 | WP; DE | H |
| Deaths of the Burgundies and their elder son | Feb–Mar 1712 | WP (general); C | M |
| The restraining orders; the British leave Eugene; Dunkirk a pledge | May–Jul 1712 | WP Utrecht, Denain; C Trevelyan | H/M |
| Denain; Douai, Le Quesnoy, Bouchain retaken | 24 Jul; 31 Jul, 8 Oct, 19 Oct 1712 | WP Denain | H |
| The Pretender leaves France | early 1713 | C | M |
| Convention for the evacuation of Catalonia | 14 Mar 1713 | WP | H |
| The Commons reject the commerce articles | Jun 1713 | C Trevelyan | M |
| Villars on the Rhine: Landau, Freiburg | Aug–Nov 1713 | WP; DE; C | H/M |
| Villars and Eugene meet at Rastatt | 26 Nov 1713 | DE Rastatt | H |
| The Junta de Braços votes to resist | Jul 1713 | WP War of the Catalans; C Albareda | H |
| Barcelona resists until 11 Sep 1714; "The Case of the Catalans" | 1714 | WP; C | H/M |
| The lackeys' quarrel (Ménager / Rechteren) | 1712 (sources differ on the month) | C, period accounts | M/L |
| Swift's *The Conduct of the Allies* | Nov 1711 | C | H |
| The Dutch debt | | WP ("effectively bankrupt"); a game event | game |

## U-HISTORY: the outcome (the debrief)

Britain: the Protestant succession recognised, Dunkirk razed, Hudson Bay, Acadia, Newfoundland (with a
French fishing shore) and St Kitts; Gibraltar and Minorca; the asiento, the thirty-year contract to
ship enslaved Africans to Spanish America; the Catalans abandoned. France: Philip on the Spanish
throne, Lille, Orange, Barcelonnette; Landau and Strasbourg at Rastatt; the electors restored. The
Emperor: the Netherlands, Milan, Naples, Sardinia, not Spain, recognised Philip in 1720. The Dutch: the
barrier (1715) and the tariff of 1664. Spain: Spain and the Indies, everything else lost; Barcelona
taken on 11 September 1714. Savoy: Sicily and a crown (exchanged for Sardinia in 1720), the Alps,
Montferrat. Prussia: the crown, Upper Guelders, Neuchâtel. Portugal: the Amazon frontier, Sacramento.
(UK-FR; ES-UK; WP; DE.) **H**

## U-SIMPLIFICATIONS

1. One congress in sessions with packages and signatures, instead of separate bilateral treaties
   signed on different days (Utrecht, 11 April and 13 July 1713; Rastatt, 6 March 1714; Baden, 7
   September 1714; Spain's treaties of 1714–1715). The two tables of Utrecht and Rastatt are two
   venues; the Rhine, the electors and the Emperor's Italy can be settled only at Rastatt.
2. **The Emperor holding out.** Charles VI sat at Utrecht through Sinzendorf but did not sign. The game
   lets him negotiate throughout, but (toggle `rhine_war`) if the Rhine is still open in the seventh
   session (July 1713) Villars' campaign opens the Rhine front with French reinforcements and costs
   the Emperor money; in the eighth (November 1713) the Rastatt terms (Landau to France, Freiburg back,
   the electors restored) are tabled. No deadline is imposed: holding out simply costs.
3. Spain's plenipotentiaries came late (1713); the game seats Spain from the first session.
4. The American lands (Hudson Bay, Acadia, Newfoundland, St Kitts), Brazil's frontiers and
   Sacramento are off the map: their clauses have no place.
5. A town stands for a province: Tournai for the barrier towns, Lille for Lille, Aire, Béthune and
   Saint-Venant, Exilles for the Alpine valleys, Munich and Bonn for the two Wittelsbach electorates
   (both held by "the Elector of Bavaria" in the game).
6. "War" and its fronts are the game's way of pricing delay; the forces are game numbers.
7. The Catalans are a party not at the table (`seated = false`) and are shown as one power; the
   Principality's institutions (the Generalitat, the Junta de Braços, the Consell de Cent) are not
   distinguished.
8. The OpenHistoricalMap states shown in the debrief are those of 11 April 1713. OHM has no polygon
   of the Spanish Netherlands for that date and only a point for Gibraltar; the Holy Roman Empire is
   drawn in outline only; coastlines are modern (the Zuiderzee is a lake).

# Berlin (13 June – 13 July 1878)

Sources for the Berlin scenario (`game/berlin/`, keys `B-…`):

- [TB] Treaty between Great Britain, Germany, Austria, France, Italy, Russia and Turkey for the
  Settlement of Affairs in the East, Berlin, 13 July 1878, English text as printed in the *American
  Journal of International Law*, Supplement vol. 2 (1908), "Official Documents", pp. 401–424, read in
  OCR (R): https://archive.org/details/jstor-2212670 . All article numbers and quoted treaty wording
  below come from this text.
- [Hertslet] E. Hertslet, *The Map of Europe by Treaty*, vol. IV (1891), read in OCR (R):
  https://archive.org/details/mapofeuropebytre04hert — No. 524, Convention of Defensive Alliance
  between Great Britain and Turkey (Cyprus), 4 June 1878, pp. 2722–2723; No. 528, abstract of the
  twenty Protocols of the Congress with their dates, pp. 2735–2757; No. 529, Salisbury–Shuvalov
  agreement on the Alashkerd line, 12 July 1878, p. 2758; the volume's table of contents (Nos.
  517–535). The full French protocols (*British and Foreign State Papers* vol. 69, p. 862) were not
  read (C).
- [Hansard] House of Lords, 26 July 1878, vol. 242 cc. 344–385, Rosebery's question on the
  Salisbury–Shuvalov memorandum (R): https://api.parliament.uk/historic-hansard/lords/1878/jul/26/question-observations
- [Fink] C. Fink, *Defending the Rights of Others: The Great Powers, the Jews, and International
  Minority Protection, 1878–1938* (Cambridge, 2004), Prologue, pp. 3–6, read in the publisher's excerpt
  (R); the rest of chapter 1 only seen cited (C).
- [EJ] "Berlin, Congress of", *Encyclopaedia Judaica* (2007), on the Jewish Virtual Library (R):
  https://www.jewishvirtuallibrary.org/berlin-congress-of
- Wikipedia (R): EN "Congress of Berlin", "Austro-Hungarian campaign in Bosnia and Herzegovina in
  1878", "Ivan Aksakov"; DE "Berliner Kongress" (DE-BK); IT "Congresso di Berlino" (IT-CB); RU "Аксаков,
  Иван Сергеевич".
- Cited by these but not read (C): W. N. Medlicott, *The Congress of Berlin and After* (1938); A. J. P.
  Taylor, *The Struggle for Mastery in Europe 1848–1918* (1954), ch. XI; R. Blake, *Disraeli* (1966)
  (the special train); F. Stern, *Gold and Iron* (1977), ch. 14 (Bleichröder and Romania); C. Marvin,
  *Our Public Offices* (1879) (the leak to the *Globe*); W. L. Langer, *European Alliances and
  Alignments* (1931) (Tunis); C. Iancu, *Les Juifs en Roumanie 1866–1919* (1978).
- Maps: Natural Earth (public domain) as above; OpenHistoricalMap (CC0) admin_level 2–4 relations
  valid on 13 July 1878 (Ottoman Empire, Austria-Hungary, Russian Empire, Italy, Greece, the United
  Romanian Principalities, Serbia, Montenegro, Bulgaria, Eastern Rumelia, the Cyprus Protectorate,
  Malta, Persia). Config: `tools/maps/cfg_berlin.py`.

## B-POWERS: powers, envoys, the congress's form

- Plenipotentiaries as listed in the preamble [TB]: Germany: Bismarck, Bernhard Ernst von Bülow,
  Prince Hohenlohe-Schillingsfürst; Austria-Hungary: Andrássy, Count Károlyi, Baron Haymerle; France:
  Waddington, Count de Saint-Vallier, Félix Desprez; Britain: Beaconsfield, Salisbury, Lord Odo
  Russell; Italy: Count Corti, Count de Launay; Russia: Prince Gorchakov, Count Shuvalov, Paul d'Oubril;
  Ottoman Empire: Alexander Karatheodori Pasha, Mehmed Ali Pasha, Sadullah Bey. **H**
- Twenty sittings, 13 June – 13 July 1878, all presided by Bismarck (Protocol 1: "President: Prince
  Bismarck") [Hertslet No. 528]; French the congress's language, Disraeli speaking English (DE-BK). The
  game's eight sessions group the sittings by their dates (scenario.toml, `calendar`). **H**
- Bismarck's "honest broker" (*ehrlicher Makler*) is from his Reichstag speech of February 1878
  (DE-BK); the game uses the phrase as a name only, not as a quotation. He pressed for speed (Protocol
  7: "Desire of President to expedite business") and sent disputes into private talks (Protocol 2:
  "Prince Bismarck suggests Private Meetings of Russian and English Plenipotentiaries"). **H**
- Germany is both the mediator (tables a compromise each session from the second: a game convention
  for a president who did exactly that informally) and a player. Its fixed aims are measured: `peace`
  (no great power humiliated) and `progress` (clauses signed). Its drawn aims follow its votes in the
  protocols: Bismarck supported Salisbury's proposal on Bosnia (Protocol 8), "adheres to Russia's
  proposal" on Ottoman troops in Rumelia (Protocol 4), concurred "in Russian views" against
  Andrássy's European contingent (Protocol 5), and opposed reading Gorchakov's execution proposal as a
  duty to use force (Protocol 17). The German delegation was instructed to ask for equal civil rights
  for all religions after a petition of the Berlin Jewish community (EJ). **H** for the positions,
  game for the weights.
- Gorchakov was absent ill on 22 and 24 June (Protocols 4, 5); Shuvalov did most of the bargaining
  (EN-WP; Hansard). **H**
- France came on condition that Egypt, Syria, the Holy Places and anything not arising from the war
  be excluded (EN-WP; Medlicott, C). **M**
- Italy: Corti was instructed to keep Italy "libera da ogni impegno per l'avvenire" and friendly with
  all (IT-CB, citing Giordano). "Mani nette" (clean hands) is the usual description of the result
  (IT-CB), not a verified quotation of Corti: the game's objective name uses it as a description. **M**
- Persona fields describe manner and never quote. Money, opinion, reputation and forces are game numbers.

## B-MINORS: the lesser states

- Greece: Deligiannis and Rangavis (Rangabé) named Greek representatives on 28 June, admitted on 29 June
  to state their views, then withdrew (Protocols 8–9). A seated bot, playable at a table of eight. **H**
- Romania: Brătianu and Kogălniceanu admitted on 1 July, "state their views, and withdraw" (Protocol
  10). Serbia (Ristić) and Montenegro (Božo Petrović, Stanko Radonjić) were not heard (EN-WP). **H**
- In the game Romania, Serbia and Montenegro are `seated = false`: no hand, no signature; a cession of
  their land (southern Bessarabia) needs only the great powers'. This is the treaty's own logic: Art.
  XLV has Romania "restore" Bessarabia without Romania being a party. When the sessions end they
  receive the treaty; beyond a tolerance of net public loss (Romania 5, Serbia 4, Montenegro 3) they may
  refuse (`defiance` 0.6, 0.4, 0.5). A refusal is the game's counterfactual: historically all three
  complied, Romania after protest. **H** for the history, game for the numbers.
- Their public values: Romania loses with Bessarabia (−4) and the religious-equality clause (−2: the
  Romanian parliament and press opposed it, see B-RIGHTS), gains with the Dobruja (+2) and
  independence (+3). **M** (the direction is documented, the numbers are the game's).

## B-REGIONS: places and forces in June 1878

- Russian troops held Bulgaria and Eastern Rumelia (the occupation is the subject of Art. XXII),
  Kars and Ardahan (taken in the war; Kars fell in November 1877), Bayazid, and the Dobruja; the Russian
  army stood at San Stefano and the British fleet in the Sea of Marmara (Protocol 1: "Russian Troops near
  Constantinople… Movements of Russian Army and British Fleet"). **H**
- Batum was not taken in the war and stayed in Ottoman hands until it was handed over after the treaty
  (EN-WP "Congress of Berlin"; Medlicott, C). **M**
- Ottoman garrisons still held Shumla and Varna in Bulgaria (Art. XI mentions "the strongholds of
  Shumla and Varna"). **H**
- Serbian troops held Niš, Pirot and Vranje; Montenegrin troops Antivari, Dulcigno and Nikšić (EN-WP;
  Art. XLI on Serbian evacuations). Podgorica's occupier in June 1878 is **L** (the game puts both
  Montenegrin and Ottoman forces there).
- Bosnia-Herzegovina: Ottoman troops and insurgents; Austria-Hungary's army on the border (the
  occupation began on 29 July). **H**
- A town stands for its district: Tărnovo for the principality north of the Balkans, Philippopolis for
  Eastern Rumelia, Üsküb (Skopje) for Macedonia, Kars for Kars and Ardahan, Larissa for Thessaly, Janina
  for Epirus, Trento for the Trentino. Coordinates from Wikipedia. Region values (public weight of a
  cession) and forces are game numbers.

## B-BULGARIA: Bulgaria and Eastern Rumelia

- San Stefano's Bulgaria ran from the Danube to the Aegean (Fink p. 4: "a huge Bulgarian client state
  that stretched from the Danube to the Aegean and from the Black Sea to Albania"). **H**
- Salisbury's proposals of 17 June: a tributary principality "restricted to the North of the Balkans"
  and the province south of them "under direct Political and Military authority of Sultan" (Protocol
  2). On 22 June the British proposals were adopted, including the "Right of Sultan to defend its Land
  and Sea Frontiers"; Shuvalov's amendments (a European commission to fix where Ottoman troops stand)
  were opposed by Beaconsfield and Andrássy and supported by Bismarck (Protocol 4); Russia gave up the
  idea of controlling the strategic points on 25 June (Protocol 6). **H**
- The sanjak of Sofia: Britain offered it to Bulgaria either for Varna kept by the Turks or for leaving
  the Mesta and Struma basins out of Eastern Rumelia; Russia refused Varna and accepted the second
  (Protocol 4). Game: `sofia-bulgaria` (historical) and `sofia-varna`. **H**
- Outcome: Arts. I–XXII: an autonomous, tributary principality with a Christian government (I), a
  prince freely elected, none from a great power's dynasty (III), an Assembly of Notables at Tirnovo
  (IV), a Russian commissary for the provisional regime with Ottoman and consular assessors (VI), at
  most nine months (VII); Eastern Rumelia "under the direct political and military authority" of the
  Sultan with a Christian governor-general (XIII), the Sultan's right to fortify and garrison its
  frontiers (XV); Russian occupation of at most 50,000 men for nine months, and three more for Romania
  (XXII). Macedonia returned to the Porte, with organic laws on the Cretan model promised (XXIII). **H**
- The occupation: Andrássy proposed six months and a European contingent of 10,000–15,000 men;
  Beaconsfield concurred; Bismarck sided with Russia; Russia accepted nine months (Protocol 5). Austria's
  proposal to replace Russian commissaries by European ones was supported by Salisbury and refused by
  Russia (Protocols 5–6). These are `occupation-six`, `occupation-two-years` (San Stefano) and
  `prince-european`. **H**
- `bulgaria-two` (Bulgaria and Rumelia united, as happened in 1885) and `bulgaria-reforms` (no
  Bulgarian state, the Ottoman position) are the alternatives. **H** for the 1885 union; the clauses are
  game.
- The special train: Beaconsfield let it be known that he had ordered a special train to leave if
  Russia did not yield on Eastern Rumelia (Blake, C; press accounts). The exact day is **M**: the game
  puts it between the third and fourth sittings (19–22 June), before the British proposals were adopted
  on 22 June.

## B-ROMANIA: Bessarabia, the Dobruja and Romanian independence

- Beaconsfield protested on 29 June against the retrocession of Bessarabia; the Russian plenipotentiaries
  declared they could not give way, "it being a point of honour with them" (Protocol 9). **H**
- 1 July: the Romanian delegates heard; the congress recognised Romania's independence on the terms
  imposed on Serbia, "on condition that she accepts the Dobrutscha in exchange for Bessarabia"; the
  Serpents' Island added at Salisbury's suggestion (Protocol 10). **H**
- Outcome: independence "subject to the conditions" of Arts. XLIV–XLV (XLIII); southern Bessarabia
  "restored" to Russia, to the Pruth and the Kilia mouth (XLV); the Delta, the Isle of Serpents and the
  sanjak of Tulcea, with a line from east of Silistria to south of Mangalia, to Romania (XLVI). **H**
- The Salisbury–Shuvalov memorandum of 30 May had already conceded Bessarabia (Hansard: Salisbury told
  the Lords that Britain would not go to war over Bessarabia or the Balkan frontier). **H**
- Russia's drawn aim "Pay Romania with the Dobruja": San Stefano gave Russia the Dobruja to exchange for
  Bessarabia (EN-WP; Fink p. 4 n. 5). **H**

## B-SERBMONT: Serbia and Montenegro

- Serbia: independence recognised on condition of religious liberty (Protocol 8; Arts. XXXIV–XXXV); Niš,
  Pirot and Vranje, with Mali Zvornik and Sakhar (XXXVI; Protocol 15: "Principle of assigning Pirot to
  Servia and Trn to Bulgaria accepted"; "Protest of Lord Salisbury against Cession of Vranja to
  Servia"); railway obligations towards Austria-Hungary (XXXVIII); a share of the Ottoman debt (XLII).
  San Stefano had given Pirot and Vranje to Bulgaria. **H**
- Austria-Hungary backed Serbia's south-eastern gains in return for railway and trade agreements
  (Hertslet's contents list an Austro-Serbian railway convention; EN-WP). **M** on the bargain.
- Montenegro: independence (XXVI), religious equality (XXVII), new frontiers with Nikšić and Podgorica
  (XXVIII), Antivari and its sea-board "under the following conditions": Dulcigno restored to Turkey,
  Spizza to Dalmatia, "neither ships of war nor flag of war", its waters "closed to the ships of war of
  all nations", Austrian maritime and sanitary police (XXIX; Protocols 10, 12), a share of the debt
  (XXXIII). Dulcigno was ceded to Montenegro in 1880 after a naval demonstration (EN-WP). **H**
- Montenegro's frontier was settled between Austria-Hungary and Russia (Protocol 10: "Agreement come to
  between Austria-Hungary and Russia"). **H**
- Recognitions of Serbia and Montenegro carry `compromise = true` so that Bismarck may table them; no
  power opposed them at Berlin. Game.

## B-BOSNIA: Bosnia-Herzegovina and the sanjak of Novi Pazar

- Russia promised Austria-Hungary Bosnia in the Budapest Convention of 1877 (EN-WP); Britain accepted
  Austria's proposals on Bosnia on 6 June 1878 (DE-BK; EN-WP; Fink p. 5 n. 9 quotes the 6 June accord on
  protecting the populations). **H**
- 28 June: Salisbury's proposal, "supported by Prince Bismarck and others"; Italian observations;
  Ottoman objections; Andrássy declares Austria-Hungary ready "to undertake the Occupation and
  Administration"; "Turkish Plenipotentiaries refuse to agree to it" (Protocol 8). 1 July: the Russian
  plenipotentiary withdraws his objection to Austrian garrisons in the sanjak (Protocol 10). **H**
- Art. XXV: "The Provinces of Bosnia and Herzegovina shall be occupied and administered by
  Austria-Hungary"; Ottoman administration continues in the sanjak of Novi Pazar, but Austria-Hungary
  "reserves the right of keeping garrisons and having military and commercial roads". **H**
- Andrássy gave the Ottomans a private assurance that the occupation was provisional (DE-BK). **M** on
  the exact date (the game puts it at the last session).
- The occupation campaign, 29 July – 20 October 1878; Sarajevo fell on 19 August; Austro-Hungarian
  losses given as about 5,200 in the article's text and 7,447 (with deaths from disease) in its infobox
  (EN-WP): the game says "some five thousand casualties". **M**
- Italy: opinion expected compensation (the Trentino) if Austria gained Bosnia; on 6 June the Cairoli
  cabinet told Corti to accept a temporary occupation and to consider asking for compensation only in
  case of annexation (IT-CB). Annexation came in 1908. **M**

## B-ASIA: Kars, Ardahan, Batum, Bayazid, the Armenian provinces

- Art. LVIII: Ardahan, Kars and Batum ceded to Russia; Art. LIX: the Tsar "declares that it is his
  intention to constitute Batoum a free port, essentially commercial"; Art. LX: the Alashkerd valley and
  Bayazid "restored to Turkey". **H**
- 6 July: Russia's concessions on Erzurum, Bayazid and the Alashkerd; Beaconsfield "expresses his desire
  that Batoum should remain under Sovereignty of the Porte" (Protocol 14). 9 July: Russia's declaration
  that Batum shall be "a Free Port and a Port essentially Commercial" (Protocol 16). **H**
- Art. LXI: the Porte undertakes "to carry out, without further delay, the improvements and reforms
  demanded by local requirements in the provinces inhabited by the Armenians, and to guarantee their
  security against the Circassians and Kurds", reporting to the powers, "who will superintend their
  application". San Stefano (Art. XVI) had tied the Russian evacuation to the reforms; Salisbury
  objected to that dependence (Protocol 12), and the British and Ottoman plenipotentiaries agreed the
  final draft (Protocol 15). An Armenian delegation led by Mkrtich Khrimian came to Berlin without a
  seat (EN-WP). The promised reforms were not carried out, and the powers' supervision came to nothing
  before the massacres of the 1890s (Taylor, C). The game includes the question because it was one, as a plain
  principle clause; no power gains points from blocking reforms except as the Ottoman objection to a
  Russian army staying on (`ott-armenia` avoids only `armenia-occupation`). **H** for the text and the
  positions.

## B-CYPRUS: the Cyprus Convention

- Convention of Defensive Alliance, Constantinople, 4 June 1878 (Layard and Safvet Pasha): "If Batoum,
  Ardahan, Kars, or any of them shall be retained by Russia" and Russia attempts more, "England engages
  to join His Imperial Majesty the Sultan in defending them by force of arms"; the Sultan promises
  reforms; and "consents to assign the Island of Cyprus to be occupied and administered by England"
  [Hertslet No. 524]. Annex of 1 July on the conditions of occupation (No. 525). **H**
- It was signed in secret before the congress and became known during it (DE-BK; EN-WP); French
  irritation followed, and Salisbury's assurances on Tunis (see B-COMPENSATIONS). The exact day it became
  public is **M** (the game: the seventh session, 8–10 July).
- In the game the convention is a bilateral clause signed by Britain and the Ottoman Empire only, put on
  the agenda by an event in the first session (toggle "The secret agreements"); it is marked historical
  though it is not part of the Treaty of Berlin. `asia-guarantee` (a guarantee without Cyprus) is the
  alternative. **H**

## B-GREECE: the Greek frontier and Crete

- The admission of Greek representatives was debated on 17–19 June (Protocols 2–3) and they were
  heard on 29 June (Protocol 9). On 5 July Waddington proposed a rectification of the frontier in Epirus
  and Thessaly and the mediation of the powers; the Italian plenipotentiaries concurred; all accepted
  except the Turkish (Protocol 13; Hertslet No. 526). **H**
- Art. XXIV: if the Porte and Greece cannot agree on the rectification "suggested in the 13th Protocol",
  the powers "reserve to themselves to offer their mediation". The Convention of Constantinople (1881)
  gave Greece Thessaly and the district of Arta (EN-WP; IT-CB). **H**
- Art. XXIII: the Organic Law of 1868 in Crete and similar laws elsewhere in Turkey in Europe. **H**
- `greek-thessaly` (the 1881 result now), `greek-kalamas` (Thessaly and Epirus to the Salamvrias–Kalamas
  line) and `crete-greece` are the alternatives. Game.

## B-STRAITS: the Straits and the Danube

- Art. LXIII: the Treaty of Paris (1856) and the Treaty of London (1871) "are maintained in all such of
  their provisions as are not abrogated or modified". Salisbury's declaration of 11 July on Britain's
  obligations "towards the Sultan relating to the closing of the Straits" (Protocol 18) and Shuvalov's
  counter-declaration of 12 July that "the principle of the closing is a European principle"
  (Protocol 19); Hertslet No. 527. **H**
- `straits-salisbury` makes Salisbury's reading binding (it was only a declaration in the protocol);
  `straits-open` is a counterfactual. Game.
- The Danube: Arts. LII–LVII: fortresses razed, no warships below the Iron Gates, the European
  Commission maintained, with Romania, "as far as Galatz in complete independence of the territorial
  authorities", the Iron Gates works "entrusted to Austria-Hungary" (Protocols 11–12). **H**

## B-RIGHTS: religious liberty, equal rights, the Holy Places

- Waddington proposed civil and religious equality in Bulgaria (24 June; Protocol 5) and the
  recognition of Romania on the terms imposed on Serbia, "equality of Rights and Freedom of Worship;
  Jews and others" (1 July; Protocol 10); Salisbury proposed the condition for Serbia (Protocol 8). The
  articles: V (Bulgaria), XXVII (Montenegro), XXXV (Serbia), XLIV (Romania): "the difference of
  religious creeds and confessions shall not be alleged against any person as a ground for exclusion or
  incapacity in matters relating to the enjoyment of civil and political rights…". **H**
- In Romania the clause was aimed above all at the Jews, most of whom were treated as foreigners and
  could not become citizens (the 1866 constitution restricted naturalisation to Christians: Fink ch. 1,
  C; EJ). Bismarck's support followed a petition of the Berlin Jewish community; Gerson von Bleichröder
  lobbied Bismarck and Shuvalov (EJ; Stern, C). Hertslet's abstract of Protocol 8 records Gorchakov's
  hostile remarks about the Jews of Serbia, Romania and Russia; the game does not repeat them. **H**
- Afterwards: Serbia declared it would remove the last restriction on the Jews "by legal means"
  (Protocol 12). In 1879 Romania revised its constitution so that non-Christians could be naturalised
  only individually, by vote of parliament; very few Jews were, and the powers recognised Romania's
  independence in 1880 all the same (Fink ch. 1, C; EJ: the struggle over Art. XLIV "extended over
  decades"). **M** (no figure is given in the game).
- The choice: religious equality is a historical clause and an aim of France (fixed), Germany, Italy
  and Austria-Hungary (drawn). **No power has an objective to block it**, though Russia opposed it for
  Serbia (Protocol 8): the game does not reward obstructing equal rights. The Romanian and Serbian
  public values (−2, −1) only record that their governments resisted it, and feed the absent states'
  acceptance of the treaty.
- Art. LXII: the Porte's declaration of religious liberty "taken note of"; evidence in court for all;
  "The rights possessed by France are expressly reserved… no alterations can be made in the status quo
  in the Holy Places"; the monks of Mount Athos. Corti's amendment to extend the reservation to all the
  powers was overruled (Protocol 17): `holy-all`. **H**

## B-MONEY: debt, tribute, indemnity

- Bulgaria's tribute and share of the debt (Art. IX; the Italian proposition adopted on 26 June,
  Protocol 7); Serbia's and Montenegro's shares (XLII, XXXIII). **H**
- 2 July: Salisbury refused Russia's indemnity precedence over the Porte's creditors; Russia declared
  that the indemnity would never be converted into territory and that it would not interfere with the
  guaranteed or ordinary loans (Protocol 11). The indemnity itself was fixed by the Russo-Turkish treaty
  of Constantinople, 8 February 1879, not at Berlin. **H**
- 11 July: the majority refused the compulsory capitalisation of the Serbian and Romanian tributes;
  Salisbury and Beaconsfield argued for the creditors (Protocol 18). France, Britain and Italy declared
  for a financial commission for the bondholders (Protocol 18). **H**

## B-COMPENSATIONS: Tunis, the Trentino, the treaty's guarantee

- Tunis: France was given "the green light to occupy Tunisia" (Fink p. 5); Waddington and Salisbury
  floated Tripoli for Italy and Corti refused; Bülow asked Corti why Italy did not consider Tunis with
  British agreement (IT-CB). France occupied Tunisia in 1881. The assurances were private (Langer, C):
  `tunisia-france` is marked historical as an understanding reached at Berlin, signed in the game by
  France, Britain and Germany only. **M**
- The Trentino was never put to the congress (IT-CB): `trentino-italy` is a counterfactual, Italy's
  drawn aim. Venice's demonstrations against Austria and Corti's resignation on 16 October 1878 (IT-CB). **M**
- Gorchakov's proposal that the powers guarantee the execution of the treaty, 8–11 July, rejected
  (Protocols 15–18): `execution-guarantee`. **H**

## B-EVENTS: events

| Event | Date | Source | Conf. |
|---|---|---|---|
| The Salisbury–Shuvalov memorandum (tabled as two packages in the first session) | 30 May 1878 | Hansard; DE-BK | H |
| The Cyprus Convention (tabled in the first session) | 4 June 1878 | Hertslet No. 524 | H |
| The Anglo-Austrian understanding | 6 June 1878 | DE-BK; Fink p. 5 n. 9 | H |
| The *Globe* prints the memorandum, leaked by a Foreign Office copying clerk (Charles Marvin) | 14 June 1878 | Hansard; Marvin (C) | H |
| Beaconsfield's special train | between 19 and 22 June | Blake (C); Protocol 4 | M |
| Gorchakov absent through illness | 22 and 24 June | Protocols 4–5 | H |
| Salisbury's proposal on Bosnia; Ottoman refusal | 28 June | Protocol 8 | H |
| The Romanian delegates heard | 1 July | Protocol 10 | H |
| Aksakov's speech in Moscow; his banishment | 22 June 1878 (RU-WP, presumably Old Style = 4 July New Style; EN-WP gives 22 July) | RU-WP; EN-WP | M |
| The Cyprus Convention known; assurances on Tunis | early July | DE-BK; Fink p. 5 | M |
| Andrássy's assurance that the occupation is provisional | July 1878 | DE-BK | M |
| The occupation campaign in Bosnia (at the end) | 29 July – 20 October 1878 | EN-WP | H (dates), M (losses) |
| The president expedites business | 26 June | Protocol 7 | H |
| Armies at San Stefano and in the Marmara | June 1878 | Protocol 1 | H |
| Petitions to the congress | throughout | Protocols 3–18 ("List of Petitions") | H |
| Romania, Serbia or Montenegro refuse the treaty | | game counterfactual | game |

## B-HISTORY: the outcome (the debrief)

The Treaty of Berlin [TB]: Bulgaria a tributary principality north of the Balkans; Eastern Rumelia
autonomous under the Sultan; Macedonia back to the Porte; Bosnia-Herzegovina occupied and administered
by Austria-Hungary, Austrian garrisons in Novi Pazar; independence of Montenegro, Serbia and Romania
with territory and conditions; southern Bessarabia to Russia, the Dobruja to Romania; Kars, Ardahan and
Batum to Russia, Bayazid back to the Porte; the Danube regime; a recommended Greek frontier; religious
liberty clauses; the treaties of 1856 and 1871 maintained. Beside it: Cyprus to British administration
(4 June) and the understanding on Tunis. "Peace with honour" is attributed to Beaconsfield on his return
(16 July 1878; widely reported, C); Gorchakov is reported to have called the treaty the darkest page of
his life (EN-WP, citing Russian sources). Afterwards: the Dual Alliance (October 1879), the Bulgarian
union (1885), Greece's Thessaly (1881), Montenegro's Dulcigno (1880), Romania's recognition (1880), the
annexation of Bosnia (1908) (EN-WP; DE-BK). **H**

## B-SIMPLIFICATIONS

1. The congress's twenty sittings, committees and private meetings become eight sessions with an agenda
   and signatures; much had been settled before it opened (Fink p. 4: "almost everything had been
   prepared in advance"). The secret agreements are events that table packages in the first session.
2. Agreements made beside the treaty (the Cyprus Convention, the assurances on Tunis, Andrássy's
   assurance to the Porte) and declarations entered only in the protocols (Salisbury's on the Straits,
   Russia's on the indemnity) are clauses of the game's treaty.
3. Bulgaria, Eastern Rumelia and Macedonia are not powers: their fate is a set of principle clauses.
   Romania, Serbia and Montenegro are not at the table; Greece is a bot. Persia (Khotour, Art. LX) and the
   Albanian, Armenian and other petitioners are left out as actors.
4. "War" is counterfactual: no shots were fired between the powers in 1878. The fronts (the Balkans and
   the Caucasus between Russia and the Ottoman–British side; Bosnia and Thessaly, inactive) and the war
   clock price delay, as at Vienna.
5. A town stands for its district; region values and forces are game numbers.
6. Public values are measured against San Stefano, which had already granted much of what Berlin
   confirmed (so Kars costs the Porte little at home, Macedonia's return gains it much).
7. The map: OpenHistoricalMap's states from 13 July 1878 (after the treaty) are shown only in the
   debrief; Bosnia-Herzegovina is inside the Ottoman polygon; the Principality of Bulgaria is left
   uncoloured; coastlines are modern.

# Paris (January – June 1919)

Sources for the Paris scenario (`P-…` keys):

- [TV] Treaty of Versailles, 28 June 1919, English text, Avalon Project, Yale Law School (R, the
  articles cited below: Part III arts. 31–117, Part IV arts. 119–158, Part V preamble and arts. 160,
  173, 198, Part VII art. 227, Part VIII arts. 231–235, Part XIV arts. 428–429):
  https://avalon.law.yale.edu/subject_menus/versailles_menu.asp
- [Cov] Covenant of the League of Nations, Avalon Project (R, arts. 8, 10, 16, 22):
  https://avalon.law.yale.edu/20th_century/leagcov.asp
- [14P] Wilson's Fourteen Points, 8 January 1918, Avalon Project (R, Points VIII, IX, XIII):
  https://avalon.law.yale.edu/20th_century/wilson14.asp
- [Keynes] J. M. Keynes, *The Economic Consequences of the Peace* (London, December 1919), Project
  Gutenberg no. 15776 (R, chs. III–IV for "Carthaginian Peace", ch. VII for his proposal to fix
  reparation and occupation costs "at $10,000,000,000"): https://www.gutenberg.org/ebooks/15776 .
  A contemporary polemic by a British Treasury official who resigned in protest: cited as a view,
  not as a verdict.
- [MacMillan] M. MacMillan, *Peacemakers: The Paris Conference of 1919 and Its Attempt to End War*
  (London: John Murray, 2001); US edition *Paris 1919: Six Months That Changed the World* (2002)
  (C: used for the course of the conference, the envoys, the Rhineland, Fiume, Shandong and the
  racial-equality vote; known to the author of this file, not re-read for it; page numbers not given).
- [Marks] S. Marks, "The Myths of Reparations", *Central European History* 11 (1978), 231–255; and
  "Mistakes and Myths: The Allies, Germany, and the Versailles Treaty, 1918–1921", *Journal of Modern
  History* 85 (2013), 632–659 (C: the counterpoint that Germany could have paid much of what was in
  the end demanded, and that the treaty was less harsh than its reputation).
- [Shimazu] N. Shimazu, *Japan, Race and Equality: The Racial Equality Proposal of 1919* (London:
  Routledge, 1998) (C, through WP-REP).
- Wikipedia, English (R): Racial Equality Proposal [WP-REP] (with its references to Shimazu,
  MacMillan, Lauren 1988 and Temperley 1924). Others consulted from memory, not re-read (C):
  Paris Peace Conference; Treaty of Versailles; Fontainebleau Memorandum; Shandong Problem; May
  Fourth Movement; Italian Regency of Carnaro; Treaty of Rapallo (1920); Upper Silesia plebiscite;
  1920 Schleswig plebiscites; Scuttling of the German fleet at Scapa Flow; Greater Poland uprising.
- OpenHistoricalMap (CC0), Overpass queries of December 2026 for the states valid on 28 June 1919
  (relations listed in P-REGIONS).

## P-POWERS: powers, envoys, the conference's form

- The Council of Ten (heads of government and foreign ministers of the United States, the British
  Empire, France, Italy and Japan) from January; from late March the Council of Four (Wilson, Lloyd
  George, Clemenceau, Orlando), without Japan, decided the German questions (MacMillan). **H**
- Envoys: Wilson in person with House, Lansing, White, Bliss; Wilson away from mid-February to mid-March
  1919. Lloyd George with Balfour; the Dominions' own delegates (Hughes, Smuts, Botha, Borden, Massey).
  Clemenceau, president of the conference, with Pichon and Tardieu; Foch on military terms. Orlando
  and Sonnino. Saionji, Makino and Chinda for Japan (MacMillan). **H**
- Lesser states: Poland (Dmowski, Paderewski), Serbia/the Kingdom of the Serbs, Croats and Slovenes
  (Pašić, Trumbić), China (Lu Zhengxiang, Wellington Koo), Belgium (Hymans) were among the delegations
  (MacMillan). Poland, the SHS Kingdom and China are playable at tables of 6–8 because each is the other
  party to an issue that a great power fought over (Danzig and Silesia; Fiume and Dalmatia; Shandong).
  Belgium is a bot. Greece, Czechoslovakia and others were at the conference but their questions
  belong to the other Paris treaties (Saint-Germain, Trianon, Neuilly, Sèvres) and are left out. **H**
- The order of the powers (rank 1–5) follows the treaty's preamble: the United States, the British
  Empire, France, Italy, Japan (TV). **H**
- Mediator: no one mediated. The game lets "the expert commissions" table compromises every two
  sessions: a convention for the many commissions whose reports the Council argued over. **M**
- Money, opinion, reputation, forces and the "war clock" are game numbers.

## P-GERMANY: Germany, not at the table

- Germany was not admitted to the negotiations. Its delegation under Brockdorff-Rantzau received the
  draft at the Trianon Palace Hotel, Versailles, on 7 May 1919; it replied in writing (the
  counter-proposals of 29 May); the Allies answered with an ultimatum on 16 June; Scheidemann's
  cabinet resigned; the National Assembly voted to sign on 22–23 June; Müller and Bell signed on
  28 June in the Hall of Mirrors (MacMillan). **H**
- Game: Germany is a great power with `seated = false`: it signs nothing during the sessions and
  receives the whole treaty at the end. It accepts a net public loss up to `tolerance` = 22; beyond
  it, it refuses with chance min(1, excess / 22) × `defiance` 0.5. The historical treaty costs it about
  36 points in the game's terms (P-DURABLE), so even the real treaty is refused about a third of the
  time: in 1919 the outcome was close (the Assembly vote, the army's advice that resistance was
  hopeless). The numbers are the game's, not a measure of German opinion. **L** (calibration)

## P-REGIONS: places on the map

- Coordinates from Wikipedia. Occupations in January 1919: Alsace-Lorraine and the Saar by France;
  the Rhineland in zones (British at Cologne, American at Koblenz, French at Mainz), with a Belgian zone
  in the north, here put at Eupen; Posen held by the Polish insurgents of the Greater Poland Uprising
  (from 27 December 1918; the Trier armistice of 16 February 1919 extended to that front); Fiume,
  Istria, South Tyrol and northern Dalmatia by Italian troops under the armistice with Austria-Hungary
  (Fiume nominally inter-Allied) (MacMillan; WP). **H** for the occupations, **M** for putting the Belgian
  zone at Eupen.
- Region values (the public weight of a cession) are the game's.
- The OHM states shown during play are those valid on 28 June 1919 (relations 2696519 German Reich,
  2696299 French Republic, 2828388 United Kingdom, 2696424 Italy, 2797729 Belgium, 2883430 Netherlands,
  2748545 Luxembourg, 2869935 Denmark, 2798802 Switzerland, 2747877 Czechoslovakia, 2693464 Romania,
  2858102 and 2858105 the SHS Kingdom's Bosnian and Croatian provinces, 2747891 Teschen, and
  neighbours). Since the treaty came into force on 10 January 1920, OHM's German Reich on that day has
  its pre-treaty frontiers, except Alsace-Lorraine, which OHM's French Republic includes from
  22 November 1918; Trieste, Istria and South Tyrol are not yet in OHM's Italy. OHM had no Poland, Austria, Hungary or SHS Kingdom (as a whole) valid on
  that day: those lands are blank.

## P-WEST: Alsace-Lorraine and the Saar

- Point VIII: "the wrong done to France by Prussia in 1871 in the matter of Alsace-Lorraine" should be
  righted (14P). Art. 51: the territories "are restored to French sovereignty as from the date of the
  Armistice of November 11, 1918", without plebiscite (TV). Germany asked for a vote in its
  counter-proposals (MacMillan). **H**
- Saar: France claimed the frontier of 1814 and the coal; Wilson refused annexation; compromise of
  April 1919: the mines to France "in full and absolute possession" (art. 45), the territory under a
  League commission, a plebiscite after fifteen years (art. 49 and annex) (TV; MacMillan). **H**
- Game: `alsace-france`, `saar-league` historical; `saar-annex`, `saar-mines`, `alsace-plebiscite`
  the positions argued. Objectives `fra-alsace`, `fra-saar`.

## P-RHINE: the Rhineland and the guarantee

- Foch's memoranda (January–March 1919) and Tardieu's note of 25 February asked for the left bank to be
  detached as autonomous states under lasting Allied occupation; Wilson and Lloyd George refused and
  offered treaties of guarantee instead (14 March); the compromise of April: occupation for fifteen
  years with evacuation by stages (arts. 428–429), permanent demilitarisation of the left bank and a
  50 km strip on the right (arts. 42–44), and the two guarantee treaties signed on 28 June 1919, which
  lapsed when the US Senate did not ratify (TV; MacMillan). **H** (the date of Tardieu's note **M**)
- Game: `rhine-occupation`, `rhine-demilitarised`, `guarantee-treaty` historical; `rhine-buffer` and
  `rhine-short` the French and the Anglo-American starting positions. Objectives `fra-rhine`,
  `fra-guarantee`, `fra-demil`, `usa-no-buffer`, `bri-no-buffer`, `bri-guarantee`.

## P-POLAND: Poland, Danzig, the corridor, Upper Silesia, Memel

- Point XIII: "An independent Polish state should be erected" with "free and secure access to the sea"
  (14P; the second phrase checked in the same point). Art. 87: Germany "recognises the complete
  independence of Poland" (TV). **H**
- The Polish commission (Jules Cambon) proposed Danzig and the Marienwerder district for Poland; Lloyd
  George objected (also in the Fontainebleau memorandum) and won Danzig as a Free City "placed under
  the protection of the League of Nations" (arts. 100–108) and plebiscites at Marienwerder and
  Allenstein (arts. 94–97) (TV; MacMillan). **H**
- Upper Silesia went to Poland in the draft of 7 May; after the German counter-proposals Lloyd George
  insisted on a plebiscite (art. 88) (TV; MacMillan). Memel was renounced "in favour of the Principal
  Allied and Associated Powers" (art. 99) without a named recipient (TV). **H**
- Game: `poland-recognised`, `posen-poland`, `corridor-poland`, `danzig-free`, `silesia-plebiscite`,
  `memel-allies` historical; the others are the positions argued (Polish maximal claims, German
  wishes). Objectives `pol-*`, `usa-sea`, `bri-danzig`, `bri-silesia`, `fra-poland`.

## P-REPARATIONS: reparations and Article 231

- Article 231 (TV, checked): "The Allied and Associated Governments affirm and Germany accepts the
  responsibility of Germany and her allies for causing all the loss and damage to which the Allied and
  Associated Governments and their nationals have been subjected as a consequence of the war imposed
  upon them by the aggression of Germany and her allies." Art. 232 recognises that Germany's
  resources "are not adequate … to make complete reparation". **H**
- The game quotes only these words. It says that the article was drafted as a legal basis for
  reparations (by the American lawyers John Foster Dulles and Norman Davis, as a compromise between
  the British and French demand for the full cost of the war and the American limit to civilian
  damage) and was read in Germany as a verdict of war guilt (MacMillan; Marks). **H** for the reading in
  Germany, **M** for the drafting history.
- No sum was fixed: the Reparation Commission was to notify it "on or before May 1, 1921" (art. 233);
  meanwhile "the equivalent of 20,000,000,000 gold marks" (art. 235) (TV). Pensions and separation
  allowances were counted after Smuts's opinion of late March 1919 (Annex I to Part VIII; MacMillan).
  Belgium's priority and the charging of its war debts to Germany (MacMillan; art. 232). **H**
- The Cunliffe committee's estimate of about £24 billion (some 480 billion gold marks) as the cost of
  the war (MacMillan) **M**; the American experts' wish for a fixed sum **H**; Keynes's proposal of
  $10 billion (Keynes ch. VII) **H**. The pre-armistice agreement (the Lansing note of 5 November 1918)
  limited compensation to damage to civilians and their property (MacMillan) **H**.
- Game: `rep-commission`, `rep-pensions`, `belgian-priority`, `art231` historical; `rep-full`,
  `rep-fixed`, `liability-civilian` the positions argued. The `amount` fields are billions of gold
  marks and only label the clause.

## P-COLONIES: the German colonies and the mandates

- Art. 119: Germany "renounces in favour of the Principal Allied and Associated Powers all her rights
  and titles over her oversea possessions" (TV). Covenant art. 22 (Cov, checked): to territories
  "inhabited by peoples not yet able to stand by themselves under the strenuous conditions of the
  modern world" applies "the principle that the well-being and development of such peoples form a
  sacred trust of civilisation"; their "tutelage" is "entrusted to advanced nations" as "Mandatories on
  behalf of the League". **H**
- The Dominions (Hughes, Smuts, Massey) demanded annexation of what they had conquered; Smuts's
  mandate idea was extended to the colonies as the compromise of January 1919 (A, B and C mandates);
  Japan received the islands north of the Equator (MacMillan). **H**
- The peoples of the colonies were not consulted, and the mandatories were the powers that had
  conquered them. The clause texts say so plainly; the game's language ("advanced nations",
  "tutelage") is the Covenant's, quoted as its words, not the game's judgement. **H**
- Britain's reparation aim (`bri-pay`) is fully met by the whole cost of the war (the election
  promise; Hughes and the Cunliffe committee) and at 0.7 by pensions, which secured Britain's share
  (MacMillan). **M**
- Choice: annexation is an objective of Britain (`bri-dominions`) and Japan (`jap-annex`) because it was
  their historical demand; no objective asks for anything to be done to the inhabitants. Germany's
  wish to keep its colonies as a mandatory (`colonies-returned`) is from its counter-proposals (M).
  Italy's colonial compensation under art. 13 of the Treaty of London (`italy-africa`) was settled
  later (Jubaland 1924) (WP Treaty of London 1915, C). **M**

## P-LEAGUE: the League of Nations

- The Covenant is Part I of the treaty (TV): Assembly, Council, Secretariat; art. 10 (mutual guarantee
  against aggression), art. 16 (sanctions), art. 21 (the Monroe Doctrine), art. 8 (reduction of
  armaments) (Cov). **H**
- Léon Bourgeois's proposal of an international force was rejected; Wilson had the Monroe Doctrine
  written in (art. 21) for the Senate in April 1919; Germany was admitted only in 1926 (MacMillan). **H**
- The International Labour Organisation: Part XIII (TV). **H**
- Game: `covenant`, `monroe-doctrine`, `ilo` historical; `league-army`, `covenant-separate`,
  `germany-admitted` the alternatives. Objectives `usa-covenant`, `usa-monroe`, `fra-league-force`,
  `fra-no-german-seat`, `jap-council`, `ita-equal`, `chi-league`, `bri-ilo`.

## P-EQUALITY: the racial equality proposal

- Japan first proposed (13 February 1919) an amendment on "equal and just treatment in every respect"
  for aliens of League members; on 11 April 1919 Makino moved a softer amendment to the preamble
  endorsing the equality of nations and the just treatment of their nationals. Eleven of the
  seventeen members present voted for it, none against; Wilson, in the chair, ruled that because of
  strong opposition it needed unanimity (WP-REP, citing Shimazu, MacMillan, Lauren and Temperley). **H**
- Australia's Hughes led the opposition (the White Australia policy); because of the Dominions the
  British delegation would not support it (WP-REP; Shimazu). **H**
- How the game treats it: a clause (`racial-equality`) that Japan and China want (`jap-equality`,
  `chi-equality`). No objective of any power is served by its rejection: the game does not turn the
  historical rejection into points for anyone. Its `public` values record how it was seen at home:
  welcome in Japan and China, hostile in Australia (hence Britain −2, the Dominions' opinion) and
  among American opponents of Asian immigration in the Senate and on the West Coast (−1). Those
  values make bots reluctant to sign, as the delegations were, but they score nothing; the debrief
  and the event `equality-vote` report the vote and the ruling in plain words. **H** for the
  positions, **L** for the numbers.

## P-ADRIATIC: Fiume, Dalmatia, Istria, the Brenner, the SHS Kingdom

- The Treaty of London (26 April 1915) promised Italy the Brenner, Trieste, Istria and northern
  Dalmatia, not Fiume; Italy claimed Fiume as well. Point IX: "A readjustment of the frontiers of Italy
  should be effected along clearly recognizable lines of nationality" (14P). Wilson accepted the
  Brenner early, with about a quarter of a million German speakers (MacMillan). **H**
- 23 April 1919: Wilson's public appeal over Fiume; Orlando and Sonnino left Paris (24 April) and came
  back on 5–7 May; Orlando's government fell in June (MacMillan). **H**
- Afterwards: D'Annunzio seized Fiume (12 September 1919); the Treaty of Rapallo (12 November 1920)
  made Fiume a free state and gave Italy Zara and Istria; Italy annexed Fiume in 1924; the Brenner and
  Trieste came through Saint-Germain (10 September 1919) (WP, C). **H**
- The United States recognised the SHS Kingdom in February 1919, Britain and France in June (WP, C). **M**
- Game: `istria-italy`, `brenner-italy`, `scs-recognised` historical; `fiume-free` and `dalmatia-zara`
  are marked historical as the settlement of 1920 (Paris left them open: P-SIMPLIFICATIONS). The
  Italian "mutilated victory" is in the history text as a slogan, not a quotation of anyone. The
  SHS Kingdom sat at the conference as Serbia.

## P-SHANDONG: Shandong and China

- Japan took the German leasehold of Jiaozhou and the Shandong railway in 1914; it held British and
  French promises of 1917 and China's agreements of 1915 (after the Twenty-One Demands) and of 1918.
  China, at war with Germany since August 1917, asked for Shandong and the cancellation of the 1915
  agreements. On 30 April 1919 the Council of Three gave Japan Germany's rights (art. 156: Germany
  "renounces, in favour of Japan, all her rights, title and privileges") on Japan's oral promise to
  return sovereignty; Japan had threatened not to sign (TV; MacMillan). **H**
- 4 May 1919: student protest in Beijing, the May Fourth Movement; China did not sign the treaty; the
  Washington conference (1922) returned Shandong to China. Art. 128: Germany renounces its Boxer
  Protocol rights in China (TV; MacMillan). **H**
- Game: `shandong-japan`, `boxer-china` historical; `shandong-china`, `shandong-league` (the
  American idea of holding it in trust), `china-1915-void` the alternatives. China is not a signer
  of `shandong-japan`: the decision was made over its head. Wilson's reluctance (he gave way to
  keep Japan in the League) is a fixed aim of the United States, `usa-china`, which only partly
  spoils if Shandong goes to Japan (MacMillan). **H** for the position, the weights are the game's.

## P-ARMS: disarming Germany

- Part V preamble: the limits are imposed "In order to render possible the initiation of a general
  limitation of the armaments of all nations"; art. 160: the army "must not exceed one hundred thousand
  men"; art. 173: "Universal compulsory military service shall be abolished in Germany"; art. 198:
  "The armed forces of Germany must not include any military or naval air forces"; the fleet limits
  (arts. 181–190) (TV, checked). **H**
- Foch wanted a short-service conscript army; Lloyd George a small long-service army, which prevailed
  (MacMillan). **M** for the figure of 200,000 in the alternative clause.
- The scuttling at Scapa Flow on 21 June 1919. France and Italy wanted shares of the interned German
  fleet, Britain and the United States preferred it sunk (MacMillan) **M**; the surviving German
  warships were later distributed among the Allies, Japan included (WP, C) **M**: `fleet-shared`,
  `fra-fleet`, `ita-fleet`, `jap-fleet`.

## P-BORDERS: Schleswig, Belgium, Austria

- Art. 109: "The frontier between Germany and Denmark shall be fixed in conformity with the wishes of
  the population" (TV); the third zone was dropped at Denmark's request; the votes of February and
  March 1920 (WP, C). **H**
- Art. 34: Eupen and Malmedy to Belgium; "registers will be opened by the Belgian authority at Eupen
  and Malmedy" for six months for those who wished to stay German, an open, not secret, consultation
  (TV). Art. 31: the treaties of 1839 on Belgian neutrality abrogated (TV). **H**
- Art. 80: Austria's independence "shall be inalienable, except with the consent of the Council of the
  League of Nations" (TV); the Austrian assembly had declared German Austria part of the German
  Republic on 12 November 1918 (WP, C). **H**

## P-BELGIUM: Belgium

- Hymans's claims: reparations priority, Eupen-Malmedy, the end of neutrality; larger claims on Dutch
  Limburg and the Scheldt are left out (MacMillan). **H**

## P-TRIALS: the Kaiser and war criminals

- Art. 227: William II arraigned "for a supreme offence against international morality and the
  sanctity of treaties" before five judges of the five powers; the Netherlands to be asked to surrender
  him (TV). It refused (1920). Art. 228: persons accused of war crimes handed to Allied military
  tribunals; in the end a few were tried at Leipzig in 1921 (WP, C). **H**
- "Hang the Kaiser" in the British election of December 1918 is a slogan of the campaign, not
  quoted in the game (MacMillan). The American and Japanese members of the Commission on
  Responsibilities reserved their positions on trying a head of state (MacMillan, C): the basis of
  `jap-no-trial`. **M**

## P-EVENTS: events

| Event | Date | Source | Conf. |
|---|---|---|---|
| Opening at the Quai d'Orsay; the Council of Ten | 18 Jan 1919 | MacMillan | H |
| The Trier armistice extended to the Polish front | 16 Feb 1919 | WP Greater Poland uprising (C) | M |
| Wilson in America; House in charge | 14/15 Feb – 14 Mar 1919 | MacMillan | H |
| Lloyd George's Fontainebleau memorandum | 25 Mar 1919 | MacMillan | H |
| Soviet republics in Budapest and Munich | 21 Mar; Apr 1919 | WP (C) | H |
| Wilson ill; the George Washington ordered to Brest | 3–7 Apr 1919 | MacMillan | H |
| The vote on Japan's amendment; Wilson's ruling | 11 Apr 1919 | WP-REP | H |
| Wilson's Fiume appeal; the Italian walkout | 23–24 Apr; return 5–7 May 1919 | MacMillan | H |
| The May Fourth protest | 4 May 1919 | MacMillan | H |
| The draft handed to the Germans; Brockdorff-Rantzau speaks seated | 7 May 1919 | MacMillan | H |
| The German counter-proposals; the Upper Silesia plebiscite conceded | 29 May; June 1919 | MacMillan | H |
| The blockade continues; demobilisation; unrest | Jan–Jun 1919 | game events in the spirit of MacMillan | game |
| Germany refuses (counterfactual) | | P-REFUSAL | game |

## P-REFUSAL: what follows a German refusal (counterfactual)

- In June 1919 the Allies prepared for a refusal: Foch's plan to advance from the Rhine bridgeheads
  into Germany, and the blockade, still in force, would be tightened; the German army command told
  the government that resistance could not succeed (MacMillan). **H** for the plans.
- The game's counterfactual (toggle `ultimatum`): a refusal costs every great power at the table
  opinion (−8), money (−10) and exhaustion (+2), because renewed war was unpopular with exhausted
  publics; and if the war clock already stood at 6 or more, or otherwise with chance 0.25, the
  armistice breaks down and the congress collapses (its treaty lost, each region to whoever holds
  it). We judge that a refusal would most likely have ended in a peace imposed by occupation rather
  than a long war, so a collapse is a risk, not a certainty. These numbers are a judgement, not a
  finding. In the Salon preset the toggle is off: Germany may still refuse, without consequences
  beyond the lost durable-peace bonus. **L**

## P-DURABLE: a harsh peace and the next war (the debrief)

- The game's lesson: a treaty that humiliates a great power (here any power whose net public loss
  reaches 10, Germany included, though it is not at the table) forfeits the durable-peace bonus,
  which is worth 10 points to every seat here, more than at Vienna or Lodi. The historical treaty
  costs Germany about 36 in the game's terms and so earns no bonus; a peace that scores high now by
  taking everything can cost every power the bonus, and risks a German refusal.
- This is a debated question, not a settled verdict:
  - Keynes (1919) called it a "Carthaginian Peace" that would ruin Europe's economy and with it the
    peace (Keynes chs. III–IV, VI).
  - MacMillan (2001) argues that the treaty was not the cause of the Second World War: the failures
    were more of enforcement, of the 1930s and of Hitler's choices; the peacemakers faced limits not of
    their making (MacMillan, conclusion; C).
  - Marks (1978, 2013) argues that the reparations Germany was finally asked to pay (the "C bonds"
    aside) were within its capacity and that the myth of an unpayable, unbearable treaty served German
    revisionism (Marks; C).
  - The game rewards the durable peace because the humiliation felt in Germany (and in Italy, and in
    China) is a fact about 1919 politics on which these historians agree, whatever they conclude about
    the treaty's terms.
- The game's `public` values for Germany are calibrations, not a measure of the treaty's real
  burden. **L** (calibration); **H** for the existence and positions of the debate.

## P-HISTORY: the outcome (the debrief)

United States: the Covenant in the treaty, mandates, the Monroe Doctrine, plebiscites; concessions on
the Saar, the Rhineland, pensions, Shandong, the Brenner; the Senate rejected the treaty (19 November
1919, 19 March 1920). Britain: the fleet (scuttled 21 June), colonies as mandates, pensions, the
Kaiser's arraignment; Danzig and the Silesian plebiscite. France: Alsace-Lorraine, the Saar regime,
the Rhineland occupation and demilitarisation, art. 231, reparations without a ceiling, the
guarantee that lapsed; Foch's "armistice for twenty years" is *attributed* (L for the exact words).
Italy: Brenner, Trieste, Istria (Saint-Germain, Rapallo), Fiume a free state (1920), Zara; the
walkout; D'Annunzio. Japan: Shandong (arts. 156–158), the northern Pacific islands; the equality
amendment set aside; China did not sign; Shandong returned in 1922. Germany: the draft of 7 May, the
counter-proposals, the ultimatum of 16 June, the vote of 22–23 June, the signature of 28 June 1919.
(TV; MacMillan; WP.) **H**

## P-SIMPLIFICATIONS

1. One congress in eight sessions with an agenda and signatures, instead of the Council of Ten, the
   Council of Four, some fifty commissions and a plenary that mostly ratified.
2. Questions settled elsewhere or later are on the table: Fiume and Dalmatia (Rapallo, 1920),
   Istria and the Brenner (Saint-Germain, 1919), Italy's colonial compensation (1919–1924), the SHS
   Kingdom's recognition. The other Paris treaties (Austria, Hungary, Bulgaria, Turkey) are left out.
3. "War" is counterfactual: the armistice held. The war clock prices delay, unrest and demobilisation;
   the Posen front is the Greater Poland Uprising until the Trier armistice.
4. A city stands for a province; the Belgian occupation zone is put at Eupen; the lands of the fallen
   Habsburg monarchy have no sovereign power at the table.
5. Shandong, the German colonies and the Pacific islands are clauses without a place on the map.
6. Germany is a great power not at the table; its acceptance and the durable-peace bonus depend on
   the game's public values (P-GERMANY, P-DURABLE). The plebiscites are clauses, not votes played out.
7. Coastlines are modern; OHM has no Poland, Austria, Hungary or whole SHS Kingdom for 28 June 1919
   (P-REGIONS).

<!-- appendix: written by tools/data-appendix.mjs; do not edit below -->

# Appendix: The Peace of Westphalia, objectives

| Objective | Power | Weight | Fixed | Achieved by (share) / spoiled by | Source |
|---|---|---|---|---|---|
| `emp-hereditary` | The Emperor | 4 | yes | hereditary-exempt (1) | [W-RELIGION](#w-religion) |
| `emp-authority` | The Emperor | 14 | yes | prague-army (1), ius-foederis (0.25) | [W-CONSTITUTION](#w-constitution) |
| `emp-alsace` | The Emperor | 16 | yes | alsace-habsburg (1), alsace-france (0.2), alsace-fief (0.15) | [W-ALSACE](#w-alsace) |
| `emp-breisach` | The Emperor | 6 | draw 2 | breisach-empire (1), breisach-razed (0.56) | [W-ALSACE](#w-alsace) |
| `emp-spain` | The Emperor | 7 | draw 2.5 | −emperor-no-aid (1) | [W-SPAIN](#w-spain) |
| `emp-army-money` | The Emperor | 6 | draw 1.5 | army-low (1), army-5m (0.4) | [W-ARMY](#w-army) |
| `emp-bavaria` | The Emperor | 4 | draw 1 | electorate-eighth (1), electorate-bavaria (1), electorate-alternate (0.4) | [W-PALATINATE](#w-palatinate) |
| `emp-normative` | The Emperor | 7 | draw 1.5 | normative-1627 (1), normative-1624 (0.48) | [W-RELIGION](#w-religion) |
| `emp-amnesty` | The Emperor | 6 | draw 1.5 | amnesty-prague (1), amnesty-general (0.56) | [W-PEACE](#w-peace) |
| `emp-guarantee` | The Emperor | 4 | draw 1 | −guarantee-crowns (1) | [W-PEACE](#w-peace) |
| `emp-majority` | The Emperor | 5 | draw 1 | majority (1), parity (0.32) | [W-RELIGION](#w-religion) |
| `emp-payment` | The Emperor | 4 | draw 1 | alsace-payment (1) | [W-ALSACE](#w-alsace) |
| `emp-lorraine` | The Emperor | 4 | draw 0.5 | lorraine-restored (1), lorraine-deferred (0.32) | [W-FRONTIER](#w-frontier) |
| `emp-pomerania` | The Emperor | 3 | draw 0.5 | pomerania-split (1), pomerania-sweden (0.24) | [W-SWEDEN](#w-sweden) |
| `emp-metz` | The Emperor | 5 | draw 1 | metz-protectorate (1) | [W-FRONTIER](#w-frontier) |
| `emp-decapole` | The Emperor | 4 | draw 1 | decapole-free (1), decapole-ambiguous (0.4) | [W-ALSACE](#w-alsace) |
| `emp-philippsburg` | The Emperor | 4 | draw 1 | philippsburg-restored (1) | [W-ALSACE](#w-alsace) |
| `fra-alsace` | France | 12 | yes | alsace-france (1), alsace-fief (0.48) | [W-ALSACE](#w-alsace) |
| `fra-separate` | France | 15 | yes | emperor-no-aid (1) | [W-SPAIN](#w-spain) |
| `fra-breisach` | France | 8 | draw 2 | breisach-france (1), breisach-razed (0.24) | [W-ALSACE](#w-alsace) |
| `fra-philippsburg` | France | 4 | draw 1.5 | philippsburg-france (1) | [W-ALSACE](#w-alsace) |
| `fra-metz` | France | 5 | draw 1.5 | metz-france (1) | [W-FRONTIER](#w-frontier) |
| `fra-pinerolo` | France | 3 | draw 1 | pinerolo-france (1) | [W-FRONTIER](#w-frontier) |
| `fra-decapole` | France | 4 | draw 1 | decapole-france (1), decapole-ambiguous (0.48) | [W-ALSACE](#w-alsace) |
| `fra-liberty` | France | 7 | draw 2 | alliances-free (1), ius-foederis (0.64), diet-rights (0.4) | [W-CONSTITUTION](#w-constitution) |
| `fra-guarantee` | France | 6 | draw 1.5 | guarantee-crowns (1) | [W-PEACE](#w-peace) |
| `fra-dutch` | France | 8 | draw 2 | dutch-france-joint (1) | [W-DUTCH](#w-dutch) |
| `fra-exchange` | France | 6 | draw 1 | netherlands-exchange (1) | [W-SPAIN](#w-spain) |
| `fra-bavaria` | France | 2 | draw 0.5 | electorate-eighth (1), electorate-bavaria (1) | [W-PALATINATE](#w-palatinate) |
| `fra-catalonia` | France | 5 | draw 1 | catalonia-france (1), fs-truce (0.4) | [W-SPAIN](#w-spain) |
| `fra-lorraine` | France | 6 | draw 1.5 | lorraine-france (1), lorraine-deferred (0.64) | [W-FRONTIER](#w-frontier) |
| `fra-swiss` | France | 3 | draw 1 | swiss-exempt (1) | [W-SWISS](#w-swiss) |
| `fra-spain-peace` | France | 4 | draw 1 | fs-peace (1), fs-truce (0.32) | [W-SPAIN](#w-spain) |
| `swe-pomerania` | Sweden | 14 | yes | pomerania-sweden (1), pomerania-split (0.7) | [W-SWEDEN](#w-sweden) |
| `swe-army` | Sweden | 14 | yes | army-high (1), army-5m (0.64), army-low (0.16) | [W-ARMY](#w-army) |
| `swe-bremen` | Sweden | 8 | draw 2 | bremen-sweden (1) | [W-SWEDEN](#w-sweden) |
| `swe-wismar` | Sweden | 4 | draw 1 | wismar-sweden (1) | [W-SWEDEN](#w-sweden) |
| `swe-estate` | Sweden | 6 | draw 1.5 | sweden-estate (1) | [W-SWEDEN](#w-sweden) |
| `swe-normative` | Sweden | 8 | draw 2 | normative-1618 (1), normative-1624 (0.64) | [W-RELIGION](#w-religion) |
| `swe-amnesty` | Sweden | 7 | draw 2 | amnesty-full (1), amnesty-general (0.48) | [W-PEACE](#w-peace) |
| `swe-tolerance` | Sweden | 4 | draw 0.5 | hereditary-tolerance (1) | [W-RELIGION](#w-religion) |
| `swe-palatine` | Sweden | 5 | draw 1 | electorate-restored (1), electorate-alternate (0.48), electorate-eighth (0.48) | [W-PALATINATE](#w-palatinate) |
| `swe-guarantee` | Sweden | 5 | draw 1.5 | guarantee-crowns (1) | [W-PEACE](#w-peace) |
| `swe-liberty` | Sweden | 5 | draw 1 | ius-foederis (1), alliances-free (1) | [W-CONSTITUTION](#w-constitution) |
| `swe-parity` | Sweden | 5 | draw 1 | parity (1) | [W-RELIGION](#w-religion) |
| `swe-reformandi` | Sweden | 4 | draw 1 | reformandi-limited (1) | [W-RELIGION](#w-religion) |
| `swe-no-protest` | Sweden | 4 | draw 1 | anti-protest (1) | [W-PEACE](#w-peace) |
| `swe-allies` | Sweden | 4 | draw 1 | hesse-money (1) | [W-ARMY](#w-army) |
| `spa-emperor` | Spain | 12 | yes | −emperor-no-aid (1) | [W-SPAIN](#w-spain) |
| `spa-dutch-peace` | Spain | 9 | yes | dutch-truce (1), dutch-sovereign (0.68) | [W-DUTCH](#w-dutch) |
| `spa-generality` | Spain | 6 | draw 1.5 | generality-spain (1) | [W-DUTCH](#w-dutch) |
| `spa-scheldt` | Spain | 6 | draw 1.5 | scheldt-open (1) | [W-DUTCH](#w-dutch) |
| `spa-indies` | Spain | 5 | draw 1 | −indies-dutch (1) | [W-DUTCH](#w-dutch) |
| `spa-alsace` | Spain | 6 | draw 1.5 | −alsace-france (1), −breisach-france (0.48), −alsace-fief (0.4) | [W-ALSACE](#w-alsace) |
| `spa-lorraine` | Spain | 6 | draw 1.5 | lorraine-restored (1) | [W-FRONTIER](#w-frontier) |
| `spa-catalonia` | Spain | 8 | draw 2 | catalonia-spain (1), fs-peace (0.48) | [W-SPAIN](#w-spain) |
| `spa-exchange` | Spain | 3 | draw 0.5 | −netherlands-exchange (1) | [W-SPAIN](#w-spain) |
| `spa-truce` | Spain | 4 | draw 1 | fs-truce (1), fs-peace (0.4) | [W-SPAIN](#w-spain) |
| `dut-sovereign` | The Dutch Republic | 18 | yes | dutch-sovereign (1), dutch-truce (0.32) | [W-DUTCH](#w-dutch) |
| `dut-scheldt` | The Dutch Republic | 12 | yes | scheldt-closed (1) | [W-DUTCH](#w-dutch) |
| `dut-generality` | The Dutch Republic | 8 | draw 2 | generality-dutch (1) | [W-DUTCH](#w-dutch) |
| `dut-indies` | The Dutch Republic | 8 | draw 2 | indies-dutch (1) | [W-DUTCH](#w-dutch) |
| `dut-no-neighbour` | The Dutch Republic | 4 | draw 0.5 | −netherlands-exchange (1) | [W-DUTCH](#w-dutch) |
| `dut-free-hand` | The Dutch Republic | 4 | draw 1.5 | −dutch-france-joint (1) | [W-DUTCH](#w-dutch) |
| `dut-palatine` | The Dutch Republic | 4 | draw 1 | electorate-restored (1), lowerpal-palatine (0.56) | [W-PALATINATE](#w-palatinate) |
| `dut-calvinists` | The Dutch Republic | 4 | draw 1 | calvinists (1) | [W-RELIGION](#w-religion) |
| `dut-liberty` | The Dutch Republic | 3 | draw 0.5 | ius-foederis (1), alliances-free (1) | [W-CONSTITUTION](#w-constitution) |
| `ven-peace` | Venice | 12 | yes |  | [W-VENUES](#w-venues) |
| `ven-progress` | Venice | 10 | yes |  | [W-VENUES](#w-venues) |
| `ven-candia` | Venice | 8 | draw 2 | candia-aid (1) | [W-VENUES](#w-venues) |
| `ven-catholic-peace` | Venice | 6 | draw 1 | fs-peace (1), fs-truce (0.7) | [W-VENUES](#w-venues) |
| `bav-electorate` | Bavaria | 15 | yes | electorate-bavaria (1), electorate-eighth (1), electorate-alternate (0.4) | [W-PALATINATE](#w-palatinate) |
| `bav-upperpal` | Bavaria | 12 | yes | upperpal-bavaria (1) | [W-PALATINATE](#w-palatinate) |
| `bav-lowerpal` | Bavaria | 6 | draw 1 | lowerpal-bavaria (1) | [W-PALATINATE](#w-palatinate) |
| `bav-catholic` | Bavaria | 6 | draw 1 | normative-1627 (1), normative-1624 (0.5) | [W-RELIGION](#w-religion) |
| `bav-alsace` | Bavaria | 5 | draw 1 | alsace-france (1), alsace-fief (1) | [W-ALSACE](#w-alsace) |
| `bav-liberty` | Bavaria | 5 | draw 1 | ius-foederis (1), alliances-free (1), diet-rights (0.6) | [W-CONSTITUTION](#w-constitution) |
| `bra-pomerania` | Brandenburg | 15 | yes | pomerania-brandenburg (1), pomerania-split (0.5) | [W-SWEDEN](#w-sweden) |
| `bra-compensation` | Brandenburg | 10 | yes | compensation-brandenburg (1) | [W-SWEDEN](#w-sweden) |
| `bra-magdeburg` | Brandenburg | 7 | draw 1 | magdeburg-brandenburg (1), magdeburg-expectancy (0.6) | [W-SWEDEN](#w-sweden) |
| `bra-calvinists` | Brandenburg | 8 | draw 1 | calvinists (1) | [W-RELIGION](#w-religion) |
| `bra-liberty` | Brandenburg | 4 | draw 1 | ius-foederis (1), alliances-free (1), diet-rights (0.6) | [W-CONSTITUTION](#w-constitution) |
| `bra-normative` | Brandenburg | 5 | draw 1 | normative-1618 (1), normative-1624 (0.7) | [W-RELIGION](#w-religion) |
| `sax-magdeburg` | Saxony | 15 | yes | magdeburg-saxony (1), magdeburg-expectancy (0.6) | [W-SWEDEN](#w-sweden) |
| `sax-lutheran` | Saxony | 10 | yes | −calvinists (1) | [W-RELIGION](#w-religion) |
| `sax-prague` | Saxony | 8 | yes | normative-1627 (1), normative-1624 (0.6) | [W-RELIGION](#w-religion) |
| `pal-electorate` | The Palatine heir | 15 | yes | electorate-restored (1), electorate-alternate (0.7), electorate-eighth (0.5) | [W-PALATINATE](#w-palatinate) |
| `pal-lowerpal` | The Palatine heir | 15 | yes | lowerpal-palatine (1) | [W-PALATINATE](#w-palatinate) |
| `pal-upperpal` | The Palatine heir | 6 | yes | upperpal-palatine (1) | [W-PALATINATE](#w-palatinate) |
| `pal-amnesty` | The Palatine heir | 6 | yes | amnesty-full (1), amnesty-general (0.7) | [W-PEACE](#w-peace) |
| `hes-calvinists` | Hesse-Kassel | 12 | yes | calvinists (1) | [W-RELIGION](#w-religion) |
| `hes-money` | Hesse-Kassel | 10 | yes | hesse-money (1) | [W-ARMY](#w-army) |
| `hes-normative` | Hesse-Kassel | 5 | yes | normative-1618 (1), normative-1624 (0.7) | [W-RELIGION](#w-religion) |
| `swi-exempt` | The Swiss Confederation | 20 | yes | swiss-exempt (1), swiss-courts (0.5) | [W-SWISS](#w-swiss) |

# Appendix: The Peace of Westphalia, historical clauses

- `alsace-france`: Alsace to France in full sovereignty [W-ALSACE]
- `breisach-france`: Breisach to France [W-ALSACE]
- `decapole-ambiguous`: The ten towns: France's Landvogtei, their liberties kept [W-ALSACE]
- `philippsburg-france`: A French garrison in Philippsburg for ever [W-ALSACE]
- `alsace-payment`: Three million livres to the Archduke for Alsace [W-ALSACE]
- `metz-france`: Metz, Toul and Verdun French in full sovereignty [W-FRONTIER]
- `pinerolo-france`: Pinerolo to France [W-FRONTIER]
- `lorraine-deferred`: Lorraine left out, for later settlement [W-FRONTIER]
- `emperor-no-aid`: The Empire stays out of the Spanish war [W-SPAIN]
- `dutch-sovereign`: Spain recognises the United Provinces as sovereign [W-DUTCH]
- `generality-dutch`: The Republic keeps its conquests in Brabant, Flanders and Limburg [W-DUTCH]
- `scheldt-closed`: The Scheldt stays closed [W-DUTCH]
- `indies-dutch`: Each keeps its forts and trade in the Indies [W-DUTCH]
- `pomerania-split`: Western Pomerania to Sweden, the east to Brandenburg [W-SWEDEN]
- `bremen-sweden`: Bremen and Verden to Sweden as duchies [W-SWEDEN]
- `wismar-sweden`: Wismar to Sweden [W-SWEDEN]
- `sweden-estate`: Sweden an estate of the Empire, with seats at the Diet [W-SWEDEN]
- `compensation-brandenburg`: Halberstadt, Minden and Kammin to Brandenburg [W-SWEDEN]
- `magdeburg-expectancy`: Magdeburg to Brandenburg when its Saxon administrator dies [W-SWEDEN]
- `army-5m`: Five million thalers for the Swedish soldiers [W-ARMY]
- `hesse-money`: 600,000 thalers for Hesse-Kassel [W-ARMY]
- `normative-1624`: The normative year 1624 [W-RELIGION]
- `reformandi-limited`: The ruler's right over religion bounded by 1624 [W-RELIGION]
- `calvinists`: The Reformed included in the religious peace [W-RELIGION]
- `parity`: Parity: no majority vote in matters of religion [W-RELIGION]
- `hereditary-exempt`: The Emperor's own lands exempt from the religious terms [W-RELIGION]
- `diet-rights`: The estates vote on laws, taxes, war and peace [W-CONSTITUTION]
- `ius-foederis`: The estates may make alliances, not against the Emperor [W-CONSTITUTION]
- `electorate-eighth`: Bavaria keeps its electorate; an eighth for the Palatine [W-PALATINATE]
- `upperpal-bavaria`: The Upper Palatinate stays Bavarian [W-PALATINATE]
- `lowerpal-palatine`: The Lower Palatinate back to Charles Louis [W-PALATINATE]
- `amnesty-general`: A general amnesty back to 1618, the Emperor's lands excepted [W-PEACE]
- `guarantee-crowns`: Every party guarantees the peace, France and Sweden included [W-PEACE]
- `anti-protest`: No protest, canon or appeal shall stand against the peace [W-PEACE]
- `swiss-exempt`: The Confederation exempt from the Empire [W-SWISS]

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

# Appendix: The Peace of Utrecht, objectives

| Objective | Power | Weight | Fixed | Achieved by (share) / spoiled by | Source |
|---|---|---|---|---|---|
| `bri-separation` | Great Britain | 12 | yes | renunciations (1); −renunciation-none (1) | [U-SUCCESSION](#u-succession) |
| `bri-succession` | Great Britain | 8 | yes | protestant-succession (1) | [U-BRITAIN](#u-britain) |
| `bri-gibraltar` | Great Britain | 9 | yes | gibraltar-britain (1) | [U-MED](#u-med) |
| `bri-trade` | Great Britain | 7 | yes | trade-1700 (1); −trade-french (1) | [U-ASIENTO](#u-asiento) |
| `bri-minorca` | Great Britain | 7 | draw 2 | minorca-britain (1) | [U-MED](#u-med) |
| `bri-dunkirk` | Great Britain | 8 | draw 2 | dunkirk-razed (1), dunkirk-british (1) | [U-BRITAIN](#u-britain) |
| `bri-asiento` | Great Britain | 6 | draw 1 | asiento-britain (1) | [U-ASIENTO](#u-asiento) |
| `bri-newfoundland` | Great Britain | 7 | draw 1.5 | newfoundland-whole (1), newfoundland-britain (0.8) | [U-AMERICA](#u-america) |
| `bri-hudson` | Great Britain | 6 | draw 1.5 | hudson-britain (1) | [U-AMERICA](#u-america) |
| `bri-acadia` | Great Britain | 6 | draw 1.5 | acadia-britain (1) | [U-AMERICA](#u-america) |
| `bri-stkitts` | Great Britain | 4 | draw 0.5 | stkitts-britain (1) | [U-AMERICA](#u-america) |
| `bri-separate` | Great Britain | 7 | draw 1 | separate-peace (1) | [U-SEPARATE](#u-separate) |
| `bri-commerce` | Great Britain | 4 | draw 0.5 | commerce-france (1) | [U-ASIENTO](#u-asiento) |
| `bri-sicily` | Great Britain | 5 | draw 2 | sicily-savoy (1); −sicily-austria (1) | [U-SAVOY](#u-savoy) |
| `bri-catalans` | Great Britain | 5 | draw 2 | catalan-constitutions (1), catalan-castile (0.3) | [U-CATALANS](#u-catalans) |
| `fra-philip` | France | 9 | yes | philip-spain (1), philip-exchange (0.6); −charles-spain (1) | [U-SUCCESSION](#u-succession) |
| `fra-lille` | France | 8 | yes | lille-france (1) | [U-BARRIER](#u-barrier) |
| `fra-electors` | France | 7 | draw 3 | electors-restored (1) | [U-ELECTORS](#u-electors) |
| `fra-fishery` | France | 8 | draw 3 | placentia-france (1), newfoundland-britain (0.8); −newfoundland-whole (1) | [U-AMERICA](#u-america) |
| `fra-dunkirk` | France | 7 | draw 2 | dunkirk-kept (1); −dunkirk-razed (1), −dunkirk-british (1) | [U-BRITAIN](#u-britain) |
| `fra-landau` | France | 7 | draw 2 | landau-france (1) | [U-RASTATT](#u-rastatt) |
| `fra-strasbourg` | France | 9 | draw 2 | strasbourg-france (1); −alsace-empire (1) | [U-RASTATT](#u-rastatt) |
| `fra-orange` | France | 4 | draw 1 | orange-france (1) | [U-PRUSSIA](#u-prussia) |
| `fra-pretender` | France | 5 | draw 1 | pretender-stays (1) | [U-BRITAIN](#u-britain) |
| `fra-law` | France | 5 | draw 1 | renunciation-none (1), renunciations (0.4) | [U-SUCCESSION](#u-succession) |
| `fra-indies` | France | 5 | draw 1 | trade-french (1) | [U-ASIENTO](#u-asiento) |
| `fra-tariff` | France | 4 | draw 1 | tariff-high (1); −tariff-1664 (1) | [U-ASIENTO](#u-asiento) |
| `fra-barrier` | France | 9 | yes | barrier-france (1), barrier-small (0.5) | [U-BARRIER](#u-barrier) |
| `fra-bavaria` | France | 5 | draw 1 | netherlands-bavaria (1), sardinia-bavaria (1), luxembourg-bavaria (0.4) | [U-ELECTORS](#u-electors) |
| `fra-alps` | France | 4 | draw 0.5 | alps-france (1) | [U-SAVOY](#u-savoy) |
| `aus-netherlands` | The Emperor | 10 | yes | netherlands-austria (1) | [U-BARRIER](#u-barrier) |
| `aus-milan` | The Emperor | 7 | yes | milan-austria (1) | [U-ITALY](#u-italy) |
| `aus-spain` | The Emperor | 7 | yes | charles-spain (1) | [U-SUCCESSION](#u-succession) |
| `aus-naples` | The Emperor | 8 | draw 3 | naples-austria (1) | [U-ITALY](#u-italy) |
| `aus-sardinia` | The Emperor | 4 | draw 1.5 | sardinia-austria (1) | [U-ITALY](#u-italy) |
| `aus-sicily` | The Emperor | 7 | draw 2 | sicily-austria (1) | [U-SAVOY](#u-savoy) |
| `aus-alsace` | The Emperor | 8 | draw 2.5 | alsace-empire (1) | [U-RASTATT](#u-rastatt) |
| `aus-landau` | The Emperor | 6 | draw 2 | landau-empire (1); −landau-france (1) | [U-RASTATT](#u-rastatt) |
| `aus-freiburg` | The Emperor | 5 | draw 1 | freiburg-austria (1); −freiburg-france (1) | [U-RASTATT](#u-rastatt) |
| `aus-electors` | The Emperor | 7 | draw 2.5 | electors-banned (1) | [U-ELECTORS](#u-electors) |
| `aus-catalans` | The Emperor | 5 | draw 1.5 | catalan-constitutions (1), barcelona-austria (0.6) | [U-CATALANS](#u-catalans) |
| `aus-no-separate` | The Emperor | 6 | draw 2 | −separate-peace (1) | [U-SEPARATE](#u-separate) |
| `aus-luxembourg` | The Emperor | 4 | draw 1 | luxembourg-austria (1) | [U-BARRIER](#u-barrier) |
| `aus-montferrat` | The Emperor | 3 | draw 0.5 | montferrat-austria (1) | [U-SAVOY](#u-savoy) |
| `dut-barrier` | The Dutch Republic | 15 | yes | barrier-towns (1), barrier-small (0.5) | [U-BARRIER](#u-barrier) |
| `dut-tariff` | The Dutch Republic | 8 | yes | tariff-1664 (1) | [U-ASIENTO](#u-asiento) |
| `dut-trade` | The Dutch Republic | 8 | yes | trade-1700 (1); −trade-french (1) | [U-ASIENTO](#u-asiento) |
| `dut-lille` | The Dutch Republic | 7 | draw 2 | lille-barrier (1) | [U-BARRIER](#u-barrier) |
| `dut-no-separate` | The Dutch Republic | 8 | draw 3 | −separate-peace (1) | [U-SEPARATE](#u-separate) |
| `dut-netherlands` | The Dutch Republic | 7 | draw 2 | netherlands-austria (1); −netherlands-bavaria (1) | [U-BARRIER](#u-barrier) |
| `dut-guelders` | The Dutch Republic | 5 | draw 1.5 | guelders-dutch (1) | [U-PRUSSIA](#u-prussia) |
| `dut-dunkirk` | The Dutch Republic | 5 | draw 1 | dunkirk-razed (1) | [U-BRITAIN](#u-britain) |
| `dut-ursins` | The Dutch Republic | 3 | draw 0.3 | −ursins-limburg (1) | [U-BARRIER](#u-barrier) |
| `dut-peace` | The Dutch Republic | 6 | draw 1.5 |  | [U-POWERS](#u-powers) |
| `spa-crown` | Spain | 13 | yes | philip-spain (1); −charles-spain (1), −philip-exchange (1) | [U-SUCCESSION](#u-succession) |
| `spa-gibraltar` | Spain | 9 | yes | −gibraltar-britain (1) | [U-MED](#u-med) |
| `spa-barcelona` | Spain | 10 | yes | catalonia-evacuation (1) | [U-CATALANS](#u-catalans) |
| `spa-minorca` | Spain | 7 | draw 2.5 | −minorca-britain (1) | [U-MED](#u-med) |
| `spa-catalans` | Spain | 6 | draw 2 | catalan-castile (1); −catalan-constitutions (1) | [U-CATALANS](#u-catalans) |
| `spa-naples` | Spain | 8 | draw 1 | naples-spain (1) | [U-ITALY](#u-italy) |
| `spa-sicily` | Spain | 6 | draw 2 | sicily-spain (1), sicily-savoy (0.5) | [U-SAVOY](#u-savoy) |
| `spa-ursins` | Spain | 4 | draw 1 | ursins-limburg (1) | [U-BARRIER](#u-barrier) |
| `spa-bavaria` | Spain | 5 | draw 1 | netherlands-bavaria (1), luxembourg-bavaria (0.6) | [U-ELECTORS](#u-electors) |
| `spa-portugal` | Spain | 5 | draw 1 | −badajoz-portugal (1), −sacramento-portugal (0.6) | [U-PORTUGAL](#u-portugal) |
| `spa-milan` | Spain | 6 | draw 0.5 | milan-spain (1) | [U-ITALY](#u-italy) |
| `spa-netherlands` | Spain | 4 | draw 0.5 | netherlands-spain (1) | [U-BARRIER](#u-barrier) |
| `sav-sicily` | Savoy | 20 | yes | sicily-savoy (1) | [U-SAVOY](#u-savoy) |
| `sav-restored` | Savoy | 12 | yes | savoy-restored (1) | [U-SAVOY](#u-savoy) |
| `sav-alps` | Savoy | 8 | draw 1 | alps-savoy (1) | [U-SAVOY](#u-savoy) |
| `sav-montferrat` | Savoy | 8 | draw 1 | montferrat-savoy (1) | [U-SAVOY](#u-savoy) |
| `sav-succession` | Savoy | 5 | draw 1 | savoy-spanish-succession (1) | [U-SUCCESSION](#u-succession) |
| `por-amazon` | Portugal | 15 | yes | amazon-portugal (1) | [U-PORTUGAL](#u-portugal) |
| `por-sacramento` | Portugal | 12 | yes | sacramento-portugal (1) | [U-PORTUGAL](#u-portugal) |
| `por-badajoz` | Portugal | 8 | draw 1 | badajoz-portugal (1) | [U-PORTUGAL](#u-portugal) |
| `por-philip` | Portugal | 5 | draw 1 | philip-spain (1) | [U-PORTUGAL](#u-portugal) |
| `pru-crown` | Prussia | 15 | yes | prussia-royal (1) | [U-PRUSSIA](#u-prussia) |
| `pru-guelders` | Prussia | 12 | yes | guelders-prussia (1) | [U-PRUSSIA](#u-prussia) |
| `pru-neuchatel` | Prussia | 8 | draw 1 | neuchatel-prussia (1) | [U-PRUSSIA](#u-prussia) |
| `pru-orange` | Prussia | 6 | draw 1 | orange-prussia (1) | [U-PRUSSIA](#u-prussia) |
| `bav-restored` | The Elector of Bavaria | 20 | yes | electors-restored (1) | [U-ELECTORS](#u-electors) |
| `bav-crown` | The Elector of Bavaria | 10 | yes | netherlands-bavaria (1), sardinia-bavaria (1), luxembourg-bavaria (0.5) | [U-ELECTORS](#u-electors) |

# Appendix: The Peace of Utrecht, historical clauses

- `philip-spain`: Philip V recognised as King of Spain and the Indies [U-SUCCESSION]
- `renunciations`: The renunciations: France and Spain never under one king [U-SUCCESSION]
- `savoy-spanish-succession`: If Philip's line fails, Spain passes to the House of Savoy [U-SUCCESSION]
- `protestant-succession`: The Hanoverian succession recognised; the Pretender leaves France [U-BRITAIN]
- `dunkirk-razed`: Dunkirk's fortifications razed and its harbour filled [U-BRITAIN]
- `hudson-britain`: Hudson Bay and its straits restored to Britain [U-AMERICA]
- `acadia-britain`: Nova Scotia or Acadia, with Port Royal, to Britain [U-AMERICA]
- `newfoundland-britain`: Newfoundland British; the French fish on its northern shore and keep Cape Breton [U-AMERICA]
- `stkitts-britain`: The French half of St Kitts to Britain [U-AMERICA]
- `asiento-britain`: The asiento to the South Sea Company: thirty years of shipping enslaved Africans to Spanish America [U-ASIENTO]
- `trade-1700`: The trade of the Indies as under Charles II; no French privileges [U-ASIENTO]
- `commerce-france`: An Anglo-French treaty of commerce, most favoured nation [U-ASIENTO]
- `tariff-1664`: France grants the Dutch the tariff of 1664 [U-ASIENTO]
- `gibraltar-britain`: Gibraltar ceded to Britain [U-MED]
- `minorca-britain`: Minorca and Port Mahon ceded to Britain [U-MED]
- `lille-france`: Lille, Aire, Béthune and Saint-Venant back to France [U-BARRIER]
- `barrier-towns`: Tournai, Menin, Ypres and Furnes for the barrier, with Dutch garrisons [U-BARRIER]
- `netherlands-austria`: The Spanish Netherlands to the Emperor, through the Dutch [U-BARRIER]
- `luxembourg-austria`: Max Emanuel gives up Luxembourg and Namur [U-BARRIER]
- `sicily-savoy`: Sicily, with a royal crown, to Victor Amadeus [U-SAVOY]
- `savoy-restored`: Savoy and Nice returned to the Duke [U-SAVOY]
- `alps-savoy`: The Alpine watershed: Exilles, Fenestrelle and Château-Dauphin to Savoy, Barcelonnette to France [U-SAVOY]
- `montferrat-savoy`: Montferrat, Alessandria, Valenza and the Lomellina stay with Savoy [U-SAVOY]
- `milan-austria`: Milan to the Emperor [U-ITALY]
- `naples-austria`: Naples and the Tuscan presidios to the Emperor [U-ITALY]
- `sardinia-austria`: Sardinia to the Emperor [U-ITALY]
- `landau-france`: Landau to France [U-RASTATT]
- `strasbourg-france`: Strasbourg and Alsace stay French [U-RASTATT]
- `freiburg-austria`: France gives back Freiburg, Breisach and Kehl [U-RASTATT]
- `electors-restored`: The Electors of Bavaria and Cologne restored to their lands and dignities [U-ELECTORS]
- `catalan-castile`: The Catalans abandoned: an amnesty, and only the privileges of Castilians [U-CATALANS]
- `catalonia-evacuation`: The Imperial troops leave Catalonia; truce in Italy [U-CATALANS]
- `amazon-portugal`: France gives up the lands between the Amazon and the Oyapock [U-PORTUGAL]
- `sacramento-portugal`: Colonia del Sacramento returned to Portugal [U-PORTUGAL]
- `prussia-royal`: France and Spain recognise the King in Prussia [U-PRUSSIA]
- `guelders-prussia`: Upper Guelders to Prussia [U-PRUSSIA]
- `neuchatel-prussia`: France recognises the King of Prussia in Neuchâtel [U-PRUSSIA]
- `orange-france`: Prussia gives up Orange to France [U-PRUSSIA]
- `separate-peace`: Britain and France settle apart: a suspension of arms, Dunkirk as a pledge [U-SEPARATE]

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

# Appendix: The Congress of Berlin, objectives

| Objective | Power | Weight | Fixed | Achieved by (share) / spoiled by | Source |
|---|---|---|---|---|---|
| `ger-peace` | Germany | 6 | yes | −bosnia-annex (0.5), −straits-open (0.5), −batum-russia (0.3) | [B-POWERS](#b-powers) |
| `ger-settlement` | Germany | 14 | yes |  | [B-POWERS](#b-powers) |
| `ger-bosnia` | Germany | 5 | draw 2 | bosnia-occupy (1), bosnia-annex (0.7) | [B-BOSNIA](#b-bosnia) |
| `ger-bessarabia` | Germany | 3 | draw 1 | bessarabia-russia (1) | [B-ROMANIA](#b-romania) |
| `ger-tunis` | Germany | 3 | draw 1.5 | tunisia-france (1), tunis-partition (0.7) | [B-COMPENSATIONS](#b-compensations) |
| `ger-religion` | Germany | 3 | draw 1 | religion-equality (1), religion-wish (0.3) | [B-RIGHTS](#b-rights) |
| `ger-rumelia` | Germany | 6 | draw 2 | rumelia-commission (1), rumelia-garrisons (0.5) | [B-BULGARIA](#b-bulgaria) |
| `ger-occupation` | Germany | 5 | draw 2 | occupation-nine (1), occupation-two-years (0.7) | [B-BULGARIA](#b-bulgaria) |
| `ger-no-policing` | Germany | 4 | draw 0.5 | −execution-guarantee (1) | [B-COMPENSATIONS](#b-compensations) |
| `ger-straits` | Germany | 4 | draw 1 | straits-1871 (1) | [B-STRAITS](#b-straits) |
| `ger-commissary` | Germany | 5 | draw 2 | prince-elected (1) | [B-BULGARIA](#b-bulgaria) |
| `aus-bosnia` | Austria-Hungary | 10 | yes | bosnia-occupy (1), bosnia-annex (0.8) | [B-BOSNIA](#b-bosnia) |
| `aus-bulgaria` | Austria-Hungary | 5 | yes | bulgaria-three (1), bulgaria-reforms (1), bulgaria-two (0.5) | [B-BULGARIA](#b-bulgaria) |
| `aus-novipazar` | Austria-Hungary | 6 | draw 2 | novipazar-garrisons (1) | [B-BOSNIA](#b-bosnia) |
| `aus-occupation` | Austria-Hungary | 7 | draw 2 | occupation-six (1), occupation-nine (0.7) | [B-BULGARIA](#b-bulgaria) |
| `aus-danube` | Austria-Hungary | 5 | draw 2 | danube-commission (1), danube-riparian (0.5) | [B-STRAITS](#b-straits) |
| `aus-antivari` | Austria-Hungary | 5 | draw 2 | antivari-montenegro (1), antivari-ottoman (0.7) | [B-SERBMONT](#b-serbmont) |
| `aus-commissioners` | Austria-Hungary | 5 | draw 2 | prince-european (1) | [B-BULGARIA](#b-bulgaria) |
| `aus-pirot` | Austria-Hungary | 5 | draw 2 | pirot-serbia (1) | [B-SERBMONT](#b-serbmont) |
| `aus-trentino` | Austria-Hungary | 4 | draw 0.5 | −trentino-italy (1) | [B-COMPENSATIONS](#b-compensations) |
| `aus-small-montenegro` | Austria-Hungary | 4 | draw 0.5 | −montenegro-big (1), −novipazar-split (1) | [B-SERBMONT](#b-serbmont) |
| `aus-religion` | Austria-Hungary | 3 | draw 0.5 | religion-equality (1) | [B-RIGHTS](#b-rights) |
| `fra-religion` | France | 7 | yes | religion-equality (1), religion-wish (0.3) | [B-RIGHTS](#b-rights) |
| `fra-holy` | France | 7 | draw 2.5 | holy-france (1), holy-all (0.3) | [B-RIGHTS](#b-rights) |
| `fra-greece` | France | 9 | yes | greek-thessaly (1), greek-kalamas (1), greek-mediation (0.6) | [B-GREECE](#b-greece) |
| `fra-tunis` | France | 9 | draw 2.5 | tunisia-france (1), tunis-partition (0.7) | [B-COMPENSATIONS](#b-compensations) |
| `fra-bondholders` | France | 6 | draw 2 | indemnity-bondholders (1) | [B-MONEY](#b-money) |
| `fra-debt` | France | 5 | draw 1.5 | debt-shares (1) | [B-MONEY](#b-money) |
| `fra-no-cyprus` | France | 5 | draw 1.5 | −cyprus-convention (1) | [B-CYPRUS](#b-cyprus) |
| `fra-ottoman-liberty` | France | 4 | draw 1 | ottoman-liberty (1) | [B-RIGHTS](#b-rights) |
| `fra-danube` | France | 4 | draw 1 | danube-commission (1) | [B-STRAITS](#b-straits) |
| `fra-peace` | France | 6 | draw 1 |  | [B-POWERS](#b-powers) |
| `bri-bulgaria` | Britain | 15 | yes | bulgaria-three (1), bulgaria-reforms (1), bulgaria-two (0.5) | [B-BULGARIA](#b-bulgaria) |
| `bri-rumelia` | Britain | 10 | yes | rumelia-garrisons (1) | [B-BULGARIA](#b-bulgaria) |
| `bri-cyprus` | Britain | 10 | yes | cyprus-convention (1), asia-guarantee (0.4) | [B-CYPRUS](#b-cyprus) |
| `bri-batum` | Britain | 7 | draw 2 | batum-ottoman (1), batum-freeport (0.6) | [B-ASIA](#b-asia) |
| `bri-bayazid` | Britain | 5 | draw 2 | bayazid-ottoman (1) | [B-ASIA](#b-asia) |
| `bri-straits` | Britain | 6 | draw 1.5 | straits-salisbury (1), straits-1871 (0.6) | [B-STRAITS](#b-straits) |
| `bri-bondholders` | Britain | 5 | draw 1.5 | indemnity-bondholders (1) | [B-MONEY](#b-money) |
| `bri-occupation` | Britain | 5 | draw 1.5 | occupation-six (1), occupation-nine (0.7) | [B-BULGARIA](#b-bulgaria) |
| `bri-commissioners` | Britain | 4 | draw 1 | prince-european (1) | [B-BULGARIA](#b-bulgaria) |
| `bri-armenia` | Britain | 4 | draw 1 | armenia-reforms (1) | [B-ASIA](#b-asia) |
| `bri-greeks` | Britain | 4 | draw 1 | greek-mediation (1) | [B-GREECE](#b-greece) |
| `bri-tribute` | Britain | 3 | draw 0.5 | tribute-capitalised (1) | [B-MONEY](#b-money) |
| `ita-hands` | Italy | 10 | yes |  | [B-POWERS](#b-powers) |
| `ita-greece` | Italy | 9 | yes | greek-thessaly (1), greek-kalamas (1), greek-mediation (0.7) | [B-GREECE](#b-greece) |
| `ita-no-annex` | Italy | 8 | draw 2 | −bosnia-annex (1), −bosnia-occupy (0.5) | [B-BOSNIA](#b-bosnia) |
| `ita-trentino` | Italy | 8 | draw 1.5 | trentino-italy (1) | [B-COMPENSATIONS](#b-compensations) |
| `ita-tunis` | Italy | 8 | draw 2 | −tunisia-france (1), −tunis-partition (0.3) | [B-COMPENSATIONS](#b-compensations) |
| `ita-holy` | Italy | 4 | draw 1.5 | holy-all (1) | [B-RIGHTS](#b-rights) |
| `ita-adriatic` | Italy | 5 | draw 1.5 | antivari-free (1), antivari-montenegro (0.4) | [B-SERBMONT](#b-serbmont) |
| `ita-religion` | Italy | 5 | draw 1.5 | religion-equality (1) | [B-RIGHTS](#b-rights) |
| `ita-debt` | Italy | 4 | draw 1 | debt-shares (1) | [B-MONEY](#b-money) |
| `ita-occupation` | Italy | 4 | draw 1 | occupation-nine (1), occupation-six (0.7) | [B-BULGARIA](#b-bulgaria) |
| `rus-bessarabia` | Russia | 14 | yes | bessarabia-russia (1) | [B-ROMANIA](#b-romania) |
| `rus-kars` | Russia | 12 | yes | kars-russia (1) | [B-ASIA](#b-asia) |
| `rus-bulgaria` | Russia | 14 | yes | bulgaria-big (1), bulgaria-two (0.75), bulgaria-three (0.5) | [B-BULGARIA](#b-bulgaria) |
| `rus-batum` | Russia | 8 | draw 3 | batum-russia (1), batum-freeport (0.8) | [B-ASIA](#b-asia) |
| `rus-bayazid` | Russia | 4 | draw 1 | bayazid-russia (1) | [B-ASIA](#b-asia) |
| `rus-rumelia` | Russia | 7 | draw 2 | rumelia-commission (1) | [B-BULGARIA](#b-bulgaria) |
| `rus-occupation` | Russia | 6 | draw 2 | occupation-two-years (1), occupation-nine (0.7) | [B-BULGARIA](#b-bulgaria) |
| `rus-commissary` | Russia | 5 | draw 2 | prince-elected (1) | [B-BULGARIA](#b-bulgaria) |
| `rus-slavs` | Russia | 6 | draw 2 | montenegro-big (1), novipazar-split (1), podgorica-montenegro (0.6) | [B-SERBMONT](#b-serbmont) |
| `rus-pirot` | Russia | 3 | draw 1 | pirot-bulgaria (1) | [B-SERBMONT](#b-serbmont) |
| `rus-straits` | Russia | 5 | draw 1.5 | straits-1871 (1), straits-open (0.8); −straits-salisbury (1) | [B-STRAITS](#b-straits) |
| `rus-indemnity` | Russia | 6 | draw 2 | indemnity-priority (1) | [B-MONEY](#b-money) |
| `rus-guarantee` | Russia | 4 | draw 1 | execution-guarantee (1) | [B-COMPENSATIONS](#b-compensations) |
| `rus-exchange` | Russia | 4 | draw 1 | dobruja-romania (1) | [B-ROMANIA](#b-romania) |
| `rus-serbia` | Russia | 4 | draw 1 | serbia-independence (1) | [B-SERBMONT](#b-serbmont) |
| `rus-montenegro` | Russia | 4 | draw 1 | montenegro-independence (1) | [B-SERBMONT](#b-serbmont) |
| `ott-macedonia` | The Ottoman Empire | 14 | yes | bulgaria-reforms (1), bulgaria-three (1), bulgaria-two (0.7) | [B-BULGARIA](#b-bulgaria) |
| `ott-rumelia` | The Ottoman Empire | 10 | yes | rumelia-garrisons (1) | [B-BULGARIA](#b-bulgaria) |
| `ott-bosnia` | The Ottoman Empire | 10 | yes | bosnia-ottoman (1), bosnia-autonomy (0.6), bosnia-occupy (0.25) | [B-BOSNIA](#b-bosnia) |
| `ott-bayazid` | The Ottoman Empire | 6 | draw 2 | bayazid-ottoman (1) | [B-ASIA](#b-asia) |
| `ott-batum` | The Ottoman Empire | 7 | draw 2 | batum-ottoman (1) | [B-ASIA](#b-asia) |
| `ott-kars` | The Ottoman Empire | 6 | draw 1 | kars-restored (1) | [B-ASIA](#b-asia) |
| `ott-greece` | The Ottoman Empire | 6 | draw 2 | −greek-kalamas (1), −greek-thessaly (0.7), −greek-mediation (0.3) | [B-GREECE](#b-greece) |
| `ott-crete` | The Ottoman Empire | 4 | draw 1 | −crete-greece (1) | [B-GREECE](#b-greece) |
| `ott-alliance` | The Ottoman Empire | 6 | draw 1.5 | asia-guarantee (1), cyprus-convention (0.7) | [B-CYPRUS](#b-cyprus) |
| `ott-debt` | The Ottoman Empire | 5 | draw 1.5 | debt-shares (1) | [B-MONEY](#b-money) |
| `ott-tribute` | The Ottoman Empire | 4 | draw 1 | tribute-capitalised (1) | [B-MONEY](#b-money) |
| `ott-armenia` | The Ottoman Empire | 4 | draw 1 | −armenia-occupation (1) | [B-ASIA](#b-asia) |
| `ott-indemnity` | The Ottoman Empire | 5 | draw 1 | indemnity-bondholders (1) | [B-MONEY](#b-money) |
| `gre-frontier` | Greece | 14 | yes | greek-kalamas (1), greek-thessaly (0.8), greek-mediation (0.3) | [B-GREECE](#b-greece) |
| `gre-crete` | Greece | 8 | draw 1 | crete-greece (1) | [B-GREECE](#b-greece) |
| `gre-macedonia` | Greece | 8 | draw 1 | −bulgaria-big (1), −bulgaria-two (0.3) | [B-GREECE](#b-greece) |

# Appendix: The Congress of Berlin, historical clauses

- `bulgaria-three`: Bulgaria cut in three: a principality, Eastern Rumelia, Macedonia back to the Sultan [B-BULGARIA]
- `sofia-bulgaria`: The sanjak of Sofia to Bulgaria, for a rectified western frontier [B-BULGARIA]
- `rumelia-garrisons`: The Sultan may fortify and garrison Rumelia's frontiers [B-BULGARIA]
- `occupation-nine`: Russian occupation for nine months, 50,000 men at most [B-BULGARIA]
- `prince-elected`: An elected prince; a Russian commissary until then [B-BULGARIA]
- `bessarabia-russia`: Southern Bessarabia back to Russia [B-ROMANIA]
- `dobruja-romania`: The Dobruja, the Delta and Snake Island to Romania [B-ROMANIA]
- `romania-independence`: Romania's independence recognised, on conditions [B-ROMANIA]
- `serbia-independence`: Serbia's independence recognised [B-SERBMONT]
- `nis-serbia`: Niš to Serbia [B-SERBMONT]
- `pirot-serbia`: Pirot and Vranje to Serbia [B-SERBMONT]
- `montenegro-independence`: Montenegro's independence recognised [B-SERBMONT]
- `antivari-montenegro`: Antivari to Montenegro, without warships; Austria polices the coast [B-SERBMONT]
- `podgorica-montenegro`: Montenegro doubled: Podgorica and Nikšić, but no common border with Serbia [B-SERBMONT]
- `bosnia-occupy`: Bosnia-Herzegovina occupied and administered by Austria-Hungary [B-BOSNIA]
- `novipazar-garrisons`: Austrian garrisons in the sanjak of Novi Pazar, Ottoman administration [B-BOSNIA]
- `kars-russia`: Kars and Ardahan to Russia [B-ASIA]
- `batum-freeport`: Batum to Russia, a free port 'essentially commercial' [B-ASIA]
- `bayazid-ottoman`: Bayazid and the Alashkerd valley back to the Porte [B-ASIA]
- `armenia-reforms`: Reforms in the Armenian provinces, under the powers' eye [B-ASIA]
- `cyprus-convention`: Cyprus occupied and administered by Britain, for a defensive alliance [B-CYPRUS]
- `greek-mediation`: A new Greek frontier recommended, with the powers' mediation [B-GREECE]
- `crete-law`: The Organic Law of 1868 for Crete, and like laws for the other provinces [B-GREECE]
- `straits-1871`: The treaties of 1856 and 1871 maintained [B-STRAITS]
- `danube-commission`: The Danube freed: fortresses razed, the European Commission to Galatz [B-STRAITS]
- `religion-equality`: Equal rights regardless of religion, as a condition of recognition [B-RIGHTS]
- `ottoman-liberty`: Religious liberty throughout the Ottoman Empire [B-RIGHTS]
- `holy-france`: France's rights in the Holy Places reserved; the status quo kept [B-RIGHTS]
- `debt-shares`: Bulgaria, Serbia and Montenegro take a share of the Ottoman debt [B-MONEY]
- `indemnity-bondholders`: Russia's indemnity never paid in land, and no prior claim over the bondholders [B-MONEY]
- `tribute-ended`: Serbia and Romania owe nothing for their old tribute [B-MONEY]
- `tunisia-france`: A free hand for France in Tunis [B-COMPENSATIONS]

# Appendix: The Paris Peace Conference, objectives

| Objective | Power | Weight | Fixed | Achieved by (share) / spoiled by | Source |
|---|---|---|---|---|---|
| `usa-covenant` | The United States | 18 | yes | covenant (1), league-army (0.6), covenant-separate (0.25) | [P-LEAGUE](#p-league) |
| `usa-just-peace` | The United States | 10 | yes | −rep-full (0.5), −rhine-buffer (0.5) | [P-DURABLE](#p-durable) |
| `usa-mandates` | The United States | 9 | draw 2 | mandates (1); −colonies-annexed (1) | [P-COLONIES](#p-colonies) |
| `usa-monroe` | The United States | 6 | draw 1 | monroe-doctrine (1) | [P-LEAGUE](#p-league) |
| `usa-fiume` | The United States | 8 | draw 2 | fiume-free (1), fiume-scs (0.8); −fiume-italy (1) | [P-ADRIATIC](#p-adriatic) |
| `usa-sea` | The United States | 7 | draw 1 | corridor-poland (1), corridor-wide (0.8), corridor-none (0.3) | [P-POLAND](#p-poland) |
| `usa-no-buffer` | The United States | 7 | draw 1.5 | rhine-occupation (1), rhine-short (1); −rhine-buffer (1), −saar-annex (0.6) | [P-RHINE](#p-rhine) |
| `usa-fixed-sum` | The United States | 7 | draw 1 | rep-fixed (1), rep-commission (0.5); −rep-full (1) | [P-REPARATIONS](#p-reparations) |
| `usa-disarm` | The United States | 5 | draw 1 | general-disarmament (1) | [P-ARMS](#p-arms) |
| `usa-civilian` | The United States | 5 | draw 1 | liability-civilian (1), art231 (0.5); −rep-pensions (0.5) | [P-REPARATIONS](#p-reparations) |
| `usa-china` | The United States | 6 | yes | shandong-league (1), shandong-china (1); −shandong-japan (0.5) | [P-SHANDONG](#p-shandong) |
| `usa-plebiscites` | The United States | 4 | draw 1 | schleswig-plebiscite (1), schleswig-three (0.8) | [P-BORDERS](#p-borders) |
| `usa-scs` | The United States | 4 | draw 0.5 | scs-recognised (1) | [P-ADRIATIC](#p-adriatic) |
| `bri-fleet` | The British Empire | 10 | yes | fleet-limits (1), fleet-shared (0.4) | [P-ARMS](#p-arms) |
| `bri-pay` | The British Empire | 13 | yes | rep-full (1), rep-pensions (0.7) | [P-REPARATIONS](#p-reparations) |
| `bri-dominions` | The British Empire | 12 | yes | colonies-annexed (1), mandates (0.6) | [P-COLONIES](#p-colonies) |
| `bri-fontainebleau` | The British Empire | 10 | draw 2 | −danzig-poland (0.5), −silesia-poland (0.5), −corridor-wide (0.5) | [P-DURABLE](#p-durable) |
| `bri-danzig` | The British Empire | 8 | draw 2 | danzig-free (1), danzig-germany (0.8); −danzig-poland (1), −corridor-wide (0.5) | [P-POLAND](#p-poland) |
| `bri-silesia` | The British Empire | 6 | draw 1 | silesia-plebiscite (1), silesia-germany (0.6); −silesia-poland (1) | [P-POLAND](#p-poland) |
| `bri-kaiser` | The British Empire | 6 | draw 1.5 | kaiser-trial (1) | [P-TRIALS](#p-trials) |
| `bri-no-buffer` | The British Empire | 7 | draw 1.5 | rhine-short (1), rhine-occupation (0.6); −rhine-buffer (1) | [P-RHINE](#p-rhine) |
| `bri-guarantee` | The British Empire | 5 | draw 1 | guarantee-treaty (1) | [P-RHINE](#p-rhine) |
| `bri-army` | The British Empire | 5 | draw 1 | army-100k (1) | [P-ARMS](#p-arms) |
| `bri-ilo` | The British Empire | 3 | draw 0.5 | ilo (1) | [P-LEAGUE](#p-league) |
| `fra-alsace` | France | 14 | yes | alsace-france (1) | [P-WEST](#p-west) |
| `fra-rhine` | France | 16 | yes | rhine-buffer (1), rhine-occupation (0.65), rhine-short (0.2) | [P-RHINE](#p-rhine) |
| `fra-reparations` | France | 13 | yes | rep-full (1), rep-commission (0.75), rep-fixed (0.35) | [P-REPARATIONS](#p-reparations) |
| `fra-saar` | France | 9 | draw 3 | saar-annex (1), saar-league (0.75), saar-mines (0.4) | [P-WEST](#p-west) |
| `fra-guarantee` | France | 9 | draw 2 | guarantee-treaty (1) | [P-RHINE](#p-rhine) |
| `fra-demil` | France | 7 | draw 2 | rhine-demilitarised (1) | [P-RHINE](#p-rhine) |
| `fra-army` | France | 7 | draw 2 | army-100k (1), army-200k (0.7) | [P-ARMS](#p-arms) |
| `fra-anschluss` | France | 7 | draw 1.5 | anschluss-banned (1); −anschluss-allowed (1) | [P-BORDERS](#p-borders) |
| `fra-poland` | France | 7 | draw 1.5 | silesia-poland (1), silesia-plebiscite (0.5) | [P-POLAND](#p-poland) |
| `fra-air` | France | 4 | draw 1 | no-airforce (1) | [P-ARMS](#p-arms) |
| `fra-fleet` | France | 5 | draw 1 | fleet-shared (1) | [P-ARMS](#p-arms) |
| `fra-guilt` | France | 5 | draw 1 | art231 (1) | [P-REPARATIONS](#p-reparations) |
| `fra-league-force` | France | 4 | draw 0.5 | league-army (1) | [P-LEAGUE](#p-league) |
| `fra-no-german-seat` | France | 4 | draw 1 | −germany-admitted (1) | [P-LEAGUE](#p-league) |
| `ita-dalmatia` | Italy | 12 | yes | dalmatia-london (1), dalmatia-zara (0.35) | [P-ADRIATIC](#p-adriatic) |
| `ita-fiume` | Italy | 13 | yes | fiume-italy (1), fiume-free (0.4) | [P-ADRIATIC](#p-adriatic) |
| `ita-brenner` | Italy | 11 | yes | brenner-italy (1) | [P-ADRIATIC](#p-adriatic) |
| `ita-istria` | Italy | 8 | draw 2 | istria-italy (1), istria-wilson (0.5) | [P-ADRIATIC](#p-adriatic) |
| `ita-no-scs` | Italy | 5 | draw 1 | −scs-recognised (1) | [P-ADRIATIC](#p-adriatic) |
| `ita-reparations` | Italy | 6 | draw 1 | rep-commission (1), rep-full (1), rep-fixed (0.5) | [P-REPARATIONS](#p-reparations) |
| `ita-africa` | Italy | 5 | draw 1 | italy-africa (1) | [P-COLONIES](#p-colonies) |
| `ita-anschluss` | Italy | 5 | draw 1 | anschluss-banned (1); −anschluss-allowed (1) | [P-BORDERS](#p-borders) |
| `ita-fleet` | Italy | 5 | draw 1 | fleet-shared (1) | [P-ARMS](#p-arms) |
| `ita-equal` | Italy | 4 | draw 0.5 | covenant (1), league-army (1) | [P-LEAGUE](#p-league) |
| `jap-shandong` | Japan | 14 | yes | shandong-japan (1), shandong-league (0.45) | [P-SHANDONG](#p-shandong) |
| `jap-pacific` | Japan | 9 | yes | japan-pacific (1) | [P-COLONIES](#p-colonies) |
| `jap-equality` | Japan | 9 | yes | racial-equality (1) | [P-EQUALITY](#p-equality) |
| `jap-council` | Japan | 7 | draw 1 | covenant (1), league-army (1) | [P-LEAGUE](#p-league) |
| `jap-1915` | Japan | 4 | draw 1 | −china-1915-void (1) | [P-SHANDONG](#p-shandong) |
| `jap-annex` | Japan | 5 | draw 1 | colonies-annexed (1), mandates (0.5) | [P-COLONIES](#p-colonies) |
| `jap-reparations` | Japan | 4 | draw 0.5 | rep-commission (1), rep-fixed (0.8) | [P-REPARATIONS](#p-reparations) |
| `jap-fleet` | Japan | 3 | draw 0.5 | fleet-shared (1) | [P-ARMS](#p-arms) |
| `jap-no-trial` | Japan | 4 | draw 0.5 | kaiser-none (1) | [P-TRIALS](#p-trials) |
| `pol-danzig` | Poland | 14 | yes | danzig-poland (1), danzig-free (0.6), danzig-germany (0.15) | [P-POLAND](#p-poland) |
| `pol-corridor` | Poland | 14 | yes | corridor-wide (1), corridor-poland (0.8), corridor-none (0.2) | [P-POLAND](#p-poland) |
| `pol-silesia` | Poland | 10 | draw 1 | silesia-poland (1), silesia-plebiscite (0.45) | [P-POLAND](#p-poland) |
| `pol-posen` | Poland | 9 | draw 1 | posen-poland (1) | [P-POLAND](#p-poland) |
| `pol-recognised` | Poland | 6 | draw 1 | poland-recognised (1) | [P-POLAND](#p-poland) |
| `scs-recognition` | The Kingdom of the Serbs, Croats and Slovenes | 12 | yes | scs-recognised (1) | [P-ADRIATIC](#p-adriatic) |
| `scs-fiume` | The Kingdom of the Serbs, Croats and Slovenes | 12 | yes | fiume-scs (1), fiume-free (0.6); −fiume-italy (1) | [P-ADRIATIC](#p-adriatic) |
| `scs-dalmatia` | The Kingdom of the Serbs, Croats and Slovenes | 10 | draw 1 | dalmatia-zara (1); −dalmatia-london (1) | [P-ADRIATIC](#p-adriatic) |
| `scs-istria` | The Kingdom of the Serbs, Croats and Slovenes | 6 | draw 1 | istria-wilson (1) | [P-ADRIATIC](#p-adriatic) |
| `scs-reparations` | The Kingdom of the Serbs, Croats and Slovenes | 4 | draw 1 | rep-commission (1), rep-full (1) | [P-REPARATIONS](#p-reparations) |
| `chi-shandong` | China | 20 | yes | shandong-china (1), shandong-league (0.6); −shandong-japan (1) | [P-SHANDONG](#p-shandong) |
| `chi-1915` | China | 8 | draw 1 | china-1915-void (1) | [P-SHANDONG](#p-shandong) |
| `chi-boxer` | China | 5 | draw 1 | boxer-china (1) | [P-SHANDONG](#p-shandong) |
| `chi-equality` | China | 5 | draw 1 | racial-equality (1) | [P-EQUALITY](#p-equality) |
| `chi-league` | China | 4 | draw 1 | covenant (1) | [P-LEAGUE](#p-league) |
| `bel-priority` | Belgium | 14 | yes | belgian-priority (1) | [P-BELGIUM](#p-belgium) |
| `bel-eupen` | Belgium | 10 | yes | eupen-belgium (1) | [P-BELGIUM](#p-belgium) |
| `bel-neutrality` | Belgium | 6 | yes | neutrality-ended (1) | [P-BELGIUM](#p-belgium) |
| `bel-justice` | Belgium | 5 | yes | war-criminals (1) | [P-TRIALS](#p-trials) |

# Appendix: The Paris Peace Conference, historical clauses

- `alsace-france`: Alsace-Lorraine restored to France [P-WEST]
- `saar-league`: Saar mines to France, the territory under the League, a plebiscite after fifteen years [P-WEST]
- `rhine-occupation`: Allied occupation of the left bank for fifteen years, evacuated in stages [P-RHINE]
- `rhine-demilitarised`: The Rhineland demilitarised for good [P-RHINE]
- `guarantee-treaty`: An Anglo-American guarantee to France [P-RHINE]
- `poland-recognised`: Germany recognises the complete independence of Poland [P-POLAND]
- `posen-poland`: Posen to Poland [P-POLAND]
- `corridor-poland`: The corridor to Poland, plebiscites at Marienwerder and Allenstein [P-POLAND]
- `danzig-free`: Danzig a Free City under the League, in the Polish customs area [P-POLAND]
- `silesia-plebiscite`: A plebiscite in Upper Silesia [P-POLAND]
- `memel-allies`: Memel renounced to the Principal Allied Powers [P-POLAND]
- `rep-commission`: No sum fixed: a Reparation Commission to set it by May 1921, 20 billion gold marks meanwhile [P-REPARATIONS]
- `rep-pensions`: War pensions and separation allowances counted as damage [P-REPARATIONS]
- `belgian-priority`: Belgium paid first, and its war debts charged to Germany [P-REPARATIONS]
- `art231`: Article 231: Germany accepts responsibility for all the loss and damage [P-REPARATIONS]
- `mandates`: The colonies renounced and governed as League mandates [P-COLONIES]
- `japan-pacific`: Japan the mandatory of the German islands north of the Equator [P-COLONIES]
- `covenant`: The Covenant of the League, Part I of the treaty [P-LEAGUE]
- `monroe-doctrine`: The Covenant leaves the Monroe Doctrine untouched [P-LEAGUE]
- `ilo`: An International Labour Organisation [P-LEAGUE]
- `fiume-free`: Fiume a free state [P-ADRIATIC]
- `dalmatia-zara`: Dalmatia to the Yugoslav kingdom, Zara alone to Italy [P-ADRIATIC]
- `istria-italy`: Trieste and all Istria to Italy [P-ADRIATIC]
- `brenner-italy`: The Brenner frontier: South Tyrol to Italy [P-ADRIATIC]
- `scs-recognised`: The Kingdom of the Serbs, Croats and Slovenes recognised [P-ADRIATIC]
- `shandong-japan`: Germany's rights in Shandong to Japan [P-SHANDONG]
- `boxer-china`: Germany gives up its Boxer indemnity and concessions in China [P-SHANDONG]
- `army-100k`: An army of 100,000 volunteers, no conscription, no general staff [P-ARMS]
- `no-airforce`: No military or naval air forces [P-ARMS]
- `fleet-limits`: The German fleet surrendered; six battleships and no submarines left [P-ARMS]
- `general-disarmament`: German disarmament as the first step to a general limitation of armaments [P-ARMS]
- `schleswig-plebiscite`: A plebiscite in two zones of Schleswig [P-BORDERS]
- `eupen-belgium`: Eupen and Malmedy to Belgium, after a public register [P-BORDERS]
- `neutrality-ended`: The treaties of 1839 on Belgian neutrality abrogated [P-BORDERS]
- `anschluss-banned`: Austria's independence inalienable without the League Council's consent [P-BORDERS]
- `kaiser-trial`: The Kaiser arraigned before an international tribunal [P-TRIALS]
- `war-criminals`: Germany hands over those accused of war crimes to Allied military tribunals [P-TRIALS]

