---
title: "AI meer als jezelf laten klinken ipv als AI slop?"
date: 2026-12-06
lang: nl
kicker: "Experiment · tone of voice"
excerpt: "Zo train je gratis een model met jouw tone of voice. Met de prompt die het hele traject met je doorloopt: data ophalen, trainen en een blinde test."
tags: ["tone-of-voice", "fine-tuning", "tinker", "claude-code"]
draft: false
---

Zo train je gratis een model met jouw tone of voice.

Over het algemeen zie je die AI slop posts van een kilometer afstand. LinkedIn gebruikers worden er gek van (wist je dat je posts kan flaggen, klik op de 3 puntjes rechtsbovenaan een post). Onderzoek door Pangram gaf aan dat meer dan 40% van de posts hier door AI wordt gegenereerd. Deze post schreef ik met de hand btw.

Ik beschrijf hieronder hoe je je eigen model traint. Na een uurtje heb je een model dat teksten herschrijft (ja herschrijven, dus je moet zelf de input leveren). Ok is dat handig? Ja:

1. Als je om 5 uur ’s ochtends dronken in de kroeg staat en je baas wil mailen dat je ziek bent. Even dat bericht opfluffen voor je het verstuurt.
2. Als je in steno een LI post schrijft en het even wil ‘opkuisen’.
3. Als je meeting notes hebt gekrabbeld en er een mail van wil maken.

Ik heb zelf 2 experimenten gedaan:

1. LinkedIn posts herschrijven: in 50% van de gevallen in een blinde test vond ik het getrainde model beter dan Claude Opus 5.5. Voordeel: het getrainde model kan je lokaal op je computer draaien.
2. E-mails herschrijven van steno naar een echte mail: dit werkt heel goed, net alsof ik het zelf schreef.

In beide gevallen werden gegenereerde teksten door de Pangram AI detector gemarkeerd als 100% menselijk geschreven.

Al met al, dit is wel de moeite waard. LinkedIn posts herschrijven kan echt beter maar ik heb te weinig voorbeelden. Ik schat dat je minimaal zo een 500-750 posts nodig hebt om te zorgen dat de AI helemaal schrijft zoals jij schrijft.

Wat heb je nodig:

- Claude Code of Codex, gebruik Astra of Opus/Fable voor deze taak.
- 500+ e-mails of minimaal 200-300 LinkedIn posts (afhankelijk van wat voor herschrijf werk je hebt). LI data is eenvoudig te downloaden via Me > Settings & Privacy > Data Privacy > Download your data.
- Dit heb je niet van mij maar je kan ook andermans posts pakken natuurlijk ;) Met de hand doen? Nee, je hebt ook de Claude Chrome extensie. Open je LinkedIn tijdlijn, of een profiel die goed schrijft en vraag in de extensie om een extract met alle Nederlandse posts.
- Een account op Thinking Machines met $10 one-time payment (creditcard) als je in de cloud wilt trainen. Je moet dit $10 storten, maar het trainen van het model is gratis. Dus na het trainen heb je nog steeds je budget, tenzij je met een beter model wil trainen.

Als je dit hebt geregeld, gebruik dan de prompt onderaan deze pagina om het model te trainen.

Ik ben benieuwd naar je resultaten, laat het ons weten in de comments.

## Hoe het model je toon leert

Een model leert je toon van paren: een neutrale tekst als invoer, en jouw
echte tekst als doel. De inhoud van die twee is gelijk, alleen de toon
verschilt. Dat verschil leert het model.

Je echte teksten heb je al. De neutrale versie maakt de prompt in twee
stappen, met twee aparte agents.

![Rij 1: jouw mail, de feitenlijst die agent 1 ervan maakt, en het concept dat agent 2 alleen uit die feitenlijst schrijft. Rij 2: het model krijgt het concept, probeert jouw mail te schrijven, legt de poging naast je echte mail en past zich aan, honderden keren](van-tekst-naar-trainingspaar.svg)

*Agent 2 ziet alleen de feitenlijst, nooit jouw tekst.*

### Een voorbeeld

:::aside
Een verzonnen mail. Namen en details bestaan niet.
:::

Jouw echte mail, het doel:

> Hoi Lotte,
>
> Top dat je meedenkt. Donderdag lukt bij mij niet, vrijdag om 10.00 wel. Neem jij de cijfers van Q3 mee? Dan kijken we meteen of die 12% groei houdbaar is.
>
> Gr Jan

Agent 1 haalt daar alleen de inhoud uit, zonder stijl:

```text
- aan: Lotte
- bedankt Lotte voor het meedenken
- donderdag kan Jan niet, vrijdag om 10.00 wel
- vraag aan Lotte: de cijfers van Q3 meenemen
- doel: bekijken of de groei van 12% houdbaar is
```

Agent 2 ziet alleen die lijst, en schrijft er een neutrale kantoormail van.
Dat is het concept, de invoer:

> Beste Lotte,
>
> Dank voor je meedenken. Donderdag ben ik helaas niet beschikbaar, vrijdag om 10.00 wel. Zou je de cijfers van Q3 willen meenemen? Dan kunnen we beoordelen of de groei van 12% houdbaar is.
>
> Met vriendelijke groet,
> Jan

Het model leert zo van "Beste" naar "Hoi", van "Met vriendelijke groet" naar
"Gr Jan", en van "Zou je willen" naar "Neem jij". Na een paar honderd van
die paren herschrijft het een nieuw concept, of een gehaaste notitie, in
jouw toon.

### Waarom twee agents

Laat je één agent je mail direct neutraal herschrijven, dan blijven jouw
zinsbouw en volgorde in het concept staan. Het model hoeft dan bijna niets
te leren. Via een feitenlijst, door een agent die het origineel niet ziet,
verschilt het concept echt in vorm. Een script keurt daarna elk paar af
waarin een getal ontbreekt, of waarin het concept 8 of meer woorden letterlijk
overneemt.

## De prompt

Open Claude Code of Codex in een lege map en plak de prompt hieronder. De
agent loopt het hele traject met je door en wacht op je waar jij iets moet
doen of kiezen. De code staat op
[github.com/baswenneker/train-tone-of-voice](https://github.com/baswenneker/train-tone-of-voice).

```text
Help me een eigen model te trainen dat teksten herschrijft in mijn toon.
Gebruik de aanpak en scripts uit
https://github.com/baswenneker/train-tone-of-voice. Werk stap voor stap.
Waar ik iets moet doen of kiezen: leg kort uit wat en waarom, en wacht op
mij. Stel één vraag tegelijk; heb je een keuzedialoog, gebruik die dan.

Vaste regels:
- Vraag mijn API-key nooit in de chat, en lees of toon hem nooit.
- Mijn teksten blijven in de map data/. Ze gaan alleen naar de agents van
  deze sessie en naar Thinking Machines voor de training.
- Plaats, verstuur of like niets namens mij.
- Vraag toestemming voor je iets installeert.

STAP 0: CONTROLE
1. Zeg in welke tool je draait (Claude Code, Codex of iets anders) en welk
   model je bent. Ben je niet Claude Opus, Claude Fable of Astra, zeg dan
   dat de aanpak met die modellen getest is en hier anders kan uitpakken.
   Ga daarna gewoon door.
2. Controleer of git en uv er zijn. Ontbreekt uv, bied dan aan het te
   installeren (https://docs.astral.sh/uv/).
3. Clone de repo in de huidige map en draai `uv sync`. Lees README.md en de
   prompts in prompts/: die gebruik je in de stappen hieronder.

STAP 1: WAT WIL JE TRAINEN?
Vraag wat ik wil herschrijven:
  1. LinkedIn-posts
  2. E-mails
  3. Iets anders: een map met eigen teksten (blogs, nieuwsbrieven,
     Slack-berichten)
Vraag ook de naam van de auteur (meestal ik) en de taal van de teksten.
Bij e-mail: vraag mijn mailadres(sen), en of je de mails moet
pseudonimiseren. Leg uit: echte namen, adressen en nummers van anderen
worden dan vervangen door verzonnen waarden voor er iets naar Thinking
Machines gaat. Raad ja aan. Draai daarna `uv run src/init_config.py` met
de antwoorden.

STAP 2: DATA OPHALEN
Alles komt in data/raw/ terecht.

LinkedIn: vraag of ik mijn eigen posts wil gebruiken, posts van een ander
profiel, of allebei.
- Eigen posts: leg uit hoe ik mijn data download: Me > Settings & Privacy
  > Data privacy > Get a copy of your data. Kies minstens Posts en
  Comments, of alles. LinkedIn mailt een link; dat duurt 10 minuten tot een
  dag. Vraag waar de zip staat. Draai
  `uv run src/extract_linkedin.py --zip <pad>`.
- Posts van een ander profiel: vraag welk profiel. Heb je de Claude
  Chrome-extensie als tool, volg dan prompts/collect_posts_chrome.md zelf.
  Anders: geef mij die prompt om in de extensie te plakken, en laat mij
  het resultaat opslaan als data/raw/others.md. Draai daarna
  `uv run src/extract_linkedin.py --others data/raw/others.md`
  (met --zip erbij als ik ook mijn eigen posts gebruik).

E-mail: kijk of je een mailconnector hebt (Gmail, Outlook).
- Zo ja: vraag of je mijn verzonden mail mag ophalen. Haal 600 tot 1000
  verzonden mails op, de recentste eerst. Schrijf ze als JSONL naar
  data/raw/mails.jsonl, per regel {"from", "to", "date", "subject",
  "body"}.
- Zo nee: leg uit hoe ik zelf exporteer. Gmail: Google Takeout, alleen
  Mail, alleen het label Verzonden; dat geeft een .mbox. Apple Mail:
  Postbus > Exporteer postbus; dat geeft een .mbox. Outlook: selecteer
  verzonden mails en sleep ze naar een map; dat geeft .eml-bestanden.
  Vraag waar het bestand of de map staat.
Draai `uv run src/extract_emails.py <bron>`.

Iets anders: vraag het pad naar de map. Staan er andere bestanden in dan
.txt of .md, zet die dan eerst om naar .txt (vraag het eerst). Draai
`uv run src/extract_texts.py <map>`.

Meld hoeveel teksten er zijn. Minder dan 200 posts of 300 mails? Zeg dat
het model dan minder op mij gaat lijken, en vraag of ik toch door wil.

STAP 3: TRAININGSDATA MAKEN
Leg in twee zinnen uit wat er nu gebeurt: per tekst een feitenlijst, en
daaruit een neutraal concept door een agent die mijn tekst niet ziet.
1. `uv run src/build.py batches`
2. Per batch één subagent met prompts/facts.md, of met
   prompts/pseudo_facts.md als de config pseudonimiseren aan heeft. Kies
   een goedkoper model voor de subagents als dat kan (Sonnet in Claude
   Code). Draai tot 10 batches tegelijk. Kun je geen subagents starten,
   doe de batches dan zelf na elkaar.
3. `uv run src/build.py assemble`. Los elk PROBLEM op. Bekijk bij
   pseudonimiseren elke CHECK-regel en vervang echte namen die zijn
   blijven staan. Draai opnieuw tot er geen problemen meer zijn.
4. Per batch één subagent met prompts/fresh.md.
5. `uv run src/check_pairs.py` tot er 0 zijn afgekeurd.
6. Alleen bij e-mail: `uv run src/blind_test.py sloppy-input`, dan één
   subagent met prompts/sloppy.md. Dat geeft slordige concepten voor de
   blinde test, zoals je het model straks echt gebruikt.

STAP 4: THINKING MACHINES
Leg uit:
- De training draait bij Thinking Machines, op hun dienst Tinker. Ik heb
  daar een account nodig: https://tinker-console.thinkingmachines.ai
- Ik moet eenmalig $10 storten. Trainen op het gratis model
  (Inkling-2-Mini) kost niets, maar zonder saldo weigert Tinker de
  training.
- Ik maak in de console een API-key aan.
Maak dan een bestand .env in de repo met precies deze regel:
  THINKING_MACHINES_API_KEY=
en open het in mijn teksteditor (macOS: `open -e .env`, Windows:
`notepad .env`, Linux: `xdg-open .env`). Vraag mij de key achter het =
te plakken, op te slaan en te zeggen wanneer ik klaar ben. Draai dan
`uv run src/check_key.py`. Dat script toont de key niet.

STAP 5: AKKOORD
Vat samen: hoeveel trainingsparen er zijn, wat er naar Thinking Machines
gaat (gepseudonimiseerd of niet), en dat de training 10 tot 60 minuten
duurt. Vraag: "Alle voorwaarden zijn vervuld. Zal ik beginnen met
trainen?" Begin pas na mijn ja.

STAP 6: TRAINEN
Draai `uv run src/train.py` op de achtergrond. Meld na elke epoch de dev
loss, en aan het eind welke epoch is gekozen.

STAP 7: BLINDE TEST
1. `uv run src/blind_test.py prepare`
2. Volg prompts/baseline.md zelf, in deze sessie, zonder subagent: jij
   bent het model waartegen het getrainde model het opneemt.
3. `uv run src/blind_test.py sample`
4. `uv run src/blind_test.py page --baseline-name "<jouw modelnaam>"`.
   Dat opent een HTML-pagina. Leg uit: per concept staan er twee versies,
   A en B, in willekeurige volgorde. Ik kies welke het meest als mij
   klinkt. Met het vinkje "Toon wie wat schreef" zie ik per versie welk
   model hem schreef, en de uitslag.

STAP 8: GEBRUIKEN
Laat zien hoe ik een concept herschrijf: `uv run src/rewrite.py
concept.txt`, of `pbpaste | uv run src/rewrite.py` op een Mac. Het model
draait bij Tinker. Wil ik de gewichten zelf hebben, draai dan
`uv run src/download.py`. Zeg erbij dat lokaal draaien wat omwegen vraagt,
en dat testen gewoon via de cloud kan.
```
