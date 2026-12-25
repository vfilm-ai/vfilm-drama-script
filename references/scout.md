# scout, options, pilot: choose what to make before writing a season

> Original vfilm material. Figures come from the public sources linked beside them, as collected on 2026-12-25; open the
> link again before quoting one. No source shows that a formula raises the hit rate. These stages remove weak ideas while they
> are still cheap.

**Evidence labels used in this file**

| Label | Meaning |
| --- | --- |
| **A** | official documentation, peer-reviewed research or a preprint (preprints are named as such) |
| **B** | third-party monitoring or catalogue counts; mostly estimates |
| **C** | a named practitioner or a single case |
| **D** | tutorials, vendor blogs, platform listings, industry habit |
| **default** | a working number chosen for this skill. Replace it with your own data as soon as you have some |

Contents: [Stage 1 scout](#stage-1-scout) · [Stage 2 options](#stage-2-options) · [Stage 3 pilot](#stage-3-pilot)

---

## Stage 1: scout

**In**: a brief, or just "find me something to make". **Out**: one Topic Data Brief, an Opportunity Score table, 3-5 premise
cards. Then stop and let the creator choose. No script text in this stage.

### 1.1 Fix the frame first

Ask once, in one message; write `Unknown` for anything unanswered and continue.

`English-speaking region | platform and entry path | IAP, IAA or hybrid | live action or AI | episodes x seconds | rights held`

* **IAP** (viewers pay to unlock) needs a wall plan. **IAA** (free with ads) has no wall: remove every `PAYWALL` item below and
  optimise watch time. **Hybrid** lists ad unlocks and paid unlocks separately.
* No web or dashboard access: say so, use what the user supplies, mark the rest `Unknown`. Never fill a gap from memory.

### 1.2 Scan, in this order

| Step | Where | Record | Does not tell you |
| --- | --- | --- | --- |
| 1 | [DataEye](https://www.dataeye.com/app.html) overseas short-drama charts, if the user has access | trope, first and last date seen, creative count, rank type and unit | spend, profit or ROI |
| 2 | [TikTok Creative Center, Top Ads](https://ads.tiktok.com/business/creativecenter/inspiration/topads/pc/en) | region, window, first frame, promise, landing title | the ads that failed; it only shows winners |
| 3 | English listings on [ReelShort](https://www.reelshort.com/), [DramaBox](https://www.dramabox.com/), [ShortMax](https://www.shortmax.com/), [FlickReels](https://www.flickreels.net/) | synopsis, episode count, free episodes, shelf position | organic demand; shelves are curated |
| 4 | Comments on 5-10 comparable titles | who viewers hate, what they wait for, where they quit | people who left silently |
| 5 | Ordinary and fallen titles from the same weeks | same fields | skip this and the brief has survivorship bias: write that down |

One title is one row; its ads, dubs and platforms are sub-rows. Never merge two rank types into one trend. Prefer a mechanism
that grew over the last 2-4 weeks and is still thinly supplied to the current number one (default).

### 1.3 Paid-UA distortion filter

A high chart rank may show advertising spend rather than a good story. Two estimates by Sensor Tower, with different samples:

| Sample | Share of **downloads** that came from paid acquisition | Source |
| --- | --- | --- |
| three apps, 2024 | DramaBox and ShortMax over 60% each, ReelShort 70% | [Sensor Tower](https://sensortower.com/blog/short-drama-redefines-mobile-entertainment-and-challenges-games), B |
| eight tracked US short-drama apps together, 2026 to date (report of November 2026) | 68% | [PPC Land citing Sensor Tower](https://ppc.land/ads-drive-68-of-us-short-drama-app-downloads-sensor-tower-finds/), B |

The eight are ReelShort, DramaBox, NetShort, GoodShort, PineDrama, DramaWave, StoryReel and VibeShort. Both rows describe how apps get
installed. They say nothing about how well a title retains viewers or what share of viewers pay, and the rows cannot be read as a trend.

Sort every signal into one column:

| Bought attention: never evidence of a good script | Structural retention: evidence, if the denominator is known |
| --- | --- |
| app download rank, ad heat, creative count, days an ad stayed live | EP1 to EP2 continuation in one cohort |
| shelf or banner position | share of starters who reach the wall |
| total views without starts | unlocks per viewer who reached the wall |
| ad click-through rate | continuation after the first paid episode, refunds |

Run these four questions on each reference title:

- [ ] Did the title and its ad volume rise in the same week? Tag it `UA-DRIVEN`.
- [ ] Does it hold its position after creatives fall? Tag it `HOLDS`. Dates unknown: `UNCLEAR`.
- [ ] Is there any retention number with a denominator? If not, trope efficiency is `Unknown`, not "high" and not the chart score.
- [ ] Is the ad's opening moment really in episode 1? If not, the click says nothing about the story.

A `UA-DRIVEN` title may inspire an ad hook. It may not raise the demand or the retention score.

### 1.4 Supply, chart score and efficiency are three different things

| Measure | Answers | Never use it as |
| --- | --- | --- |
| **Catalogue supply** | how many titles carry the label | demand or success |
| **Chart score** | how charted titles were rated in one chart | retention, unlocks or income |
| **Observed efficiency** | who continued or paid, out of how many | anything, unless the denominator is known. No data: `Unknown` |

**Catalogue supply**: titles carrying the label, of 19,645 on four apps ([GASP](https://gasptv.com/vertical-dramas/), B)

| Revenge | Underdog rise | Betrayal, infidelity | Billionaire | Hidden identity | Fantasy |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 9,130 | 8,381 | 7,400 | 6,399 | 5,666 | 5,301 |

**Chart score**: average score in one chart of 52 titles ([Vertical Charts](https://verticalcharts.com/micro-drama-tropes-vertical-52-billionaire-hidden-identity-werewolf-data/), B)

| Label in that chart | Titles | Average score |
| --- | ---: | ---: |
| Forced or contract marriage | 8 | 75.2 |
| Billionaire | 13 | 74.7 |
| Hidden identity | 7 | 72.6 |
| Revenge or underdog | 14 | 67.8 |
| Werewolf or fantasy | 10 | 67.6 |
| Love triangle or infidelity | 7 | 60.2 |

**Observed efficiency** per trope: `Unknown`. Neither source publishes retention or unlock rates.

Labels overlap, so do not add them up, and the two sources define labels differently, so do not divide one by the other. The chart is small
and mixes platforms. Fair reading: "revenge is the most supplied label in the catalogue; in a separate small chart it did not have the highest
average score". Unfair reading: "contract marriage earns more".

### 1.5 Topic Data Brief (copy and fill)

```
TOPIC DATA BRIEF            observed: YYYY-MM-DD   window: YYYY-MM-DD to YYYY-MM-DD
Frame:        region | language | platform and entry path | IAP/IAA/hybrid | live/AI | episodes x seconds
Sources:      # | URL | rank type | unit | sample size | evidence A/B/C/D
Supply:       trope | titles | of how many | labels overlap? | source #
Chart score:  trope | score | titles in chart | platform mix | source #          (context only)
Efficiency:   trope | observed retention or unlock rate | denominator | source #  (or Unknown)
Trend:        trope | earlier window | later window | same definition? (no = Unknown)
UA filter:    title | UA-DRIVEN / HOLDS / UNCLEAR | why
Localisation: jobs, law, money and family details to verify for the region
Counterexamples: ordinary or failed titles with the same trope
Rights:       IP, likeness, voice, music: cleared / OPEN
Gaps:         what could not be accessed
Hypothesis:   "For <audience>, <mechanism> beats <alternative> because ..."
Kill signal:  the cheapest result that would prove it wrong
```

- [ ] Every number has a URL, a date and a unit.
- [ ] Facts and story ideas are in separate lines.
- [ ] At least three counterexamples, or "survivorship bias" is written under Gaps.

### 1.6 Opportunity Score

Score each candidate 0-5 per row and cite the brief for each score. `total = sum(weight x score / 5)`, out of 100.
Weights are defaults.

| Dimension | Weight | 0-1 | 3 | 5 |
| --- | ---: | --- | --- | --- |
| Demand signal | 25 | one ad or one chart | same mechanism in two independent source types | three source types, at least one tagged `HOLDS` |
| Recent change | 20 | flat or falling | up in one comparable window | up in two comparable windows |
| Supply gap with observed efficiency | 20 | crowded, and retention or unlocks below the comparison | average supply and retention | thin supply, and retention or unlocks above the comparison |
| Real clips it can yield | 15 | needs explaining | one 9-15 s clip per episode | the clip reads with the sound off |
| AI production fit | 10 | crowds, fights, transformations | 2-3 risky shots per episode, all replaceable | 1-2 rooms, 2-3 faces, solid props |
| English localisation and difference | 10 | translated names only | credible job, law and speech | the conflict only works in this setting |

* The supply row needs both a supply count and an observed retention or unlock rate. Without the rate the row is `Unknown`; a chart score or a
  low title count does not replace it. With public sources only, this is the normal case.
* A row without evidence is `Unknown`. Then print **no total**, only the known rows and what is missing. Do not use 0 or an average.
* **Veto, whatever the score**: rights unclear; copies one title's relationships and event chain; the loss cannot be said in one
  sentence.
* The score orders what to test next. It is not a probability of success.

### 1.7 Candidate premise card (make 3-5, each with a different engine)

```
CARD P-_
Logline:        [undervalued lead] loses [concrete thing] through [visible injustice], holds [leverage the audience knows about],
                must [active goal] before [deadline], or [irreversible cost]; the main obstacle is [someone they are tied to].
Engine / Option: A | B | C | D | E          Audience: ... (or Unknown)
Data basis:     brief line and evidence label (supports the trope, not this plot)
Silent 3 s:     the first frame, described without dialogue
Still a story after the secret is out? why
Hardest shot:   ...        Safe substitute: ...
Rights / localisation risk: ...
Score:          known rows, total or "no total: X Unknown"
Kill signal:    ...
```

Example (original): "A dismissed hotel clerk finds the ownership key just as the heir orders her out of the building." Option A.
Data basis: the hidden-identity label exists at scale (B); demand for this plot is Unknown.

**Stop here.** Show the cards, recommend one with a reason, and wait for the choice.

---

## Stage 2: options

Five story engines, not five titles. Show the comparison and the matching presets, then let the creator pick one main engine and at
most one secondary. "Not picked yet" means no pilot.

| Option | Promise | AI-video fit (judgement) | Try to disprove first |
| --- | --- | --- | --- |
| **A** Hidden Identity / Secret Billionaire Payback | the humiliated person already holds the power | high | is there still a conflict once the identity is out? |
| **B** Wronged Wife / Contract Marriage Turnaround | the excluded wife takes back the decision | medium | does she act, or is she rescued? |
| **C** Alpha-Werewolf Fated Mate | the bond says yes, she may say no | medium | does it work without effects? |
| **D** Family Betrayal & Revenge | the family holds the proof, she takes it back piece by piece | medium | does anything change besides the will? |
| **E** AI-Native Lean-Cast Thriller / Mystery | what you just saw cannot be true | high | does the puzzle cost someone something? |

### Shared rhythm (defaults, all options)

* **Wall, IAP only**: EP1-9 free, EP10 is the first paid episode. In GASP's sample the typical free count is 9 on ReelShort,
  DramaBox and GoodShort and 8 on ShortMax ([source](https://gasptv.com/vertical-dramas/), B; it shows where walls are, not
  where they earn most). Other run lengths: see the paywall section of [develop.md](develop.md).
* **After the wall**: the first paid episode answers the last free episode within its first **30 seconds**.
* **Payoff**: something changes in every episode; one concrete promise is paid every 2-3 episodes; the lead has won something
  through their own action before the wall.
* **A payoff counts** only with all four parts: injustice seen on screen, the lead acts, the situation changes for good, someone
  visibly reacts.
* **Villain ladder**: each layer controls something different. The next layer appears before the current one falls.

### Option A: Hidden Identity / Secret Billionaire Payback

* **Pattern**: an undervalued worker holds a real, checkable right. Using it costs them the one person who liked them as nobody.
  Reveal in steps: skill, control, then price.
* **3-second visual hook**: status is taken away while the counter-proof is already in hand. "A guard tears up her badge. Her key
  opens the executive elevator."
* **Villain ladder**: L1 guard controls the door → L2 manager controls the employment record → L3 old friend controls the key
  testimony → L4 board member controls the ownership register.
* **Paywall rhythm**: EP9 pays: the guard's own access fails and he steps aside. Cut as the ownership change is being filed. EP10,
  by 0:30: the filing is accepted and we see who lost. Then open the cost to the relationship.
* **Payoff cadence**: every episode changes who may enter, sign or give orders; every 2-3 episodes someone who misjudged them pays
  in public.
* **AI-video production**: high. Keys, badges, doors and single reactions. Avoid proof that only exists as small print: use a door
  that opens and a guard who moves. Add text in post.

### Option B: Wronged Wife / Contract Marriage Turnaround

* **Pattern**: the wife holds an agreement that binds both sides and uses it, with her own profession, to change a family or
  company decision. Love counts only when both pay for it.
* **3-second visual hook**: she refuses the role during the loss. "He slides a divorce paper across the table. She returns the pen
  and takes the company seal." (Check what a seal means in law where the story is set.)
* **Villain ladder**: L1 husband controls her seat → L2 lawyer controls how the contract is read → L3 in-laws control money and
  home → L4 the true beneficiary controls the dated evidence.
* **Paywall rhythm**: EP9 pays: one specific vote is hers again. Cut as she is told to use it on her husband's future. EP10, by
  0:30: she votes and the result lands. Then show what the vote cost.
* **Payoff cadence**: every episode moves a right, a room or a sum of money; every 2-3 episodes one relationship debt is settled.
  Repeated humiliation is not a payoff.
* **AI-video production**: medium. Tables, papers and two people in depth work. Micro-expressions, handwriting and weddings do not:
  use a single decision shot plus the listener's reaction, and put contract text in post.

### Option C: Alpha-Werewolf Fated Mate

* **Pattern**: the pack's rule says they are bound. Her gift can save the pack and she keeps the right to refuse. When the rule
  starts to hurt people she changes the rule rather than finding a stronger mate. Fix the magic and its price in the bible.
* **3-second visual hook**: a broken rule, no transformation. "The pack mark appears on her wrist. She pulls her hand away as the
  alpha kneels."
* **Villain ladder**: L1 pack rival controls the gate → L2 enforcer controls medicine and shelter → L3 blood relative controls
  the truth about the bond → L4 keeper of the law controls how it is read. Not "a bigger alpha each time".
* **Paywall rhythm**: EP9 pays: she saves a patient we already know. Cut with the unbinding rite begun. EP10, by 0:30: we see
  whether the bond broke. Then open who wrote the rule.
* **Payoff cadence**: every episode spends or gains protection, trust or standing; every 2-3 episodes a planted ability or
  relationship pays out.
* **AI-video production**: medium. Marks, light and single reactions repeat well. Fur, packs and fights do not: use a shadow, a
  changed scar, an off-screen sound and the witness who sees the result. All romantic leads are adults and consent is explicit.

### Option D: Family Betrayal & Revenge

* **Pattern**: accused by the family in front of the will, the lead gets the property back, but the truth would ruin the person
  they love most. Revenge moves from "clear my name" to "decide who pays".
* **3-second visual hook**: the frame-up and its result in one picture. "Her brother burns the will. The executor places a second
  sealed copy in her hand."
* **Villain ladder**: L1 brother controls the belongings → L2 executor controls the procedure → L3 the helpful relative controls the
  original and the witness → L4 business partner controls the money behind it.
* **Paywall rhythm**: EP9 pays: one checkable accusation is disproved. Cut as the annex opens on a signature. EP10, by 0:30: the
  full signature and what that relative does next. Then open the money.
* **Payoff cadence**: every episode moves a piece of evidence or an ally; every 2-3 episodes one named person answers for one named
  act. No third DNA test.
* **AI-video production**: medium. Wills, photographs and security footage are good inserts. Family dinners and passed objects are
  not: one person with the evidence, an off-screen voice, before and after shots.
* Revenge is the most supplied label in the GASP sample (B), so difference must come from the evidence and the job, not the trope.

### Option E: AI-Native Lean-Cast Thriller / Mystery

* **Pattern**: a night worker finds a record that has been changed. Each correction puts a trusted person in real danger. Everything
  can be solved from things the viewer saw change.
* **3-second visual hook**: two states that cannot both be true. "The sealed drawer clicks open. The clerk sees her own photograph
  inside."
* **Villain ladder**: L1 colleague controls the key → L2 security chief controls the footage → L3 close witness controls whether the
  file is genuine → L4 the system's designer controls what is kept and who is blamed.
* **Paywall rhythm**: EP9 pays: one record is proven false. Cut with the cabinet open and her hand on the original. EP10, by 0:30:
  we see the original and what it has to do with her. Then: does she publish it?
* **Payoff cadence**: every episode one piece of evidence breaks the current plan; every 2-3 episodes one old question is closed. No
  dream or fake-death reversals.
* **AI-video production**: high. 2-3 faces, 1-2 rooms, objects with clear states. Do not tell it through screens of text: use a prop
  with a distinctive shape and a choice. Commercial demand is `Unknown`: neither chart above measures this category.

### Selection record

```
chosen_option | secondary (or none) | rejected and why | evidence used | rights: cleared/OPEN | wall_mode: IAP/IAA/hybrid
first_payoff_episode | hardest_shot | safe_substitute | chosen by, date
```

---

## Stage 3: pilot

**Never generate a 60-episode season from an untested premise.** Write a one-page mini-bible (leads, lock phrases, two locations,
ladder, ending direction), then EP1-3, and use the gates below. `write`, `storyboard` and the checker work the same way for a pilot.

### 3.1 G0-G5 funnel

Counts are defaults; scale them to the budget. Where a threshold is missing, use the median of your own account.

| Gate | Typical count | Do | Pass | Otherwise |
| --- | ---: | --- | --- | --- |
| **G0** mechanisms | 100 | reduce scouted titles to "emotion + information gap + relationship" | rights and platform rules clear, not a duplicate | drop, or HOLD if rights are open |
| **G1** loglines | 30 | write the logline formula from 1.7 | a stranger can repeat goal, obstacle and what they want to see next | rewrite if they only repeat the trope |
| **G2** hooks | 10 x 3 | three openings per premise as frames or 9-15 s clips | silent blind-read passes (3.3); the clip is really in EP1 | change the picture, not the narration |
| **G3** EP1-3 | 3-4 | scripts, storyboards, checker, finished cuts if the budget allows | checklist 3.2 and the blind-read pass | merge, rewrite or KILL |
| **G4** limited expansion | 1-2 | only after a G3 pass **and** a recorded creator decision `GO TO G4`; range and criteria by mode, below | the criteria for the mode | fix the promise before moving a wall or adding episodes |
| **G5** full season | 1 | only after `GO SEASON`: full season map, write in batches of 5-10 | ending planned, every villain layer controls something new, risky shots replaced | pause when real numbers disagree with the plan |

**G4 by mode.** Craft can be passed on paper. Audience needs a real release; without one it is `NOT RUN`, never `PASS`.

| Mode | Write | Craft criteria | Audience criteria |
| --- | --- | --- | --- |
| **IAP** | EP4 to the first paid episode | wall fields complete; checker passes with the payoff marker by 0:30; a reader confirms it answers the last free episode | wall reach, unlock, answer reached, next episode started |
| **Hybrid** | EP4 to the episode after the first ad or paid unlock | as IAP, for whichever unlock comes first; ad unlocks and paid unlocks planned separately | the IAP metrics, split into ad and paid unlocks |
| **IAA** | EP4-10 | no wall and no wall marks; every episode pays and hooks; one change of the whole situation by EP10 | episode-to-episode continuation and seconds watched over EP4-10 |

Compare audience numbers with the median of your own account, set before launch.

### 3.2 What each pilot episode must prove

- [ ] **EP1, whose side am I on?** Visible injustice, a wish, hidden leverage, one active choice. No background paragraph.
- [ ] **EP2, does it keep its word?** Answers EP1's question early, then shows what the opponent controls.
- [ ] **EP3, does it pay?** First four-part payoff, and a new pressure caused by it.
- [ ] Delete any episode: something later breaks. If not, merge it.
- [ ] Each episode ends on an action in progress and holds one real 9-15 s clip.
- [ ] `check-episode.mjs --require-lipsync` exits 0 for all three.
- [ ] The hardest shot (face, hand and prop together) was generated once, or its substitute is chosen.

### 3.3 Silent blind-read

Readers have not seen the premise. In an agent-only session use a fresh agent given only the frames or shot descriptions
without dialogue, and label the result `simulated`: it finds confusion, it does not measure demand.

1. Show the first 3 seconds of two openings in random order. No sound, title or explanation. Then the pilot, still silent.
2. Ask, and write down the answers word for word:
   1. Who is losing what, and who is causing it?
   2. Which object or fact changed the plan?
   3. Did the lead win anything? What?
   4. What exactly do you want to see next?
3. Compare with the script. **Pass (default)**: at least 4 of 5 readers get questions 1 and 2 right and name a concrete next event for
   4. "I want to know more" is a fail. "Looks good" is not data.
4. Fix the first point where readers go wrong. Test again with new readers.

### 3.4 Opening-evidence and ad-hook test

TikTok's own guidance is to give the proposition in the first 3 seconds and prefer a hook in the first 6
([source](https://ads.tiktok.com/help/article/creative-best-practices?lang=en), A for ads; it is not a law of episode retention).

**Spending money or publishing needs the user's explicit approval each time.** Without it, stop at the plan and mark `NOT RUN`.

- [ ] Variant 1 opens on the **act** (the badge is torn). Variant 2 opens on the **evidence** (the key opens the lift).
- [ ] Only that first beat differs: same lines, length, audience, hours, bid, copy and landing episode.
- [ ] Every frame of the clip exists in EP1 and is paid off there.
- [ ] Main metric, window, smallest useful difference and stop rule are written down before launch.
- [ ] Mutually exclusive groups ([TikTok split testing](https://ads.tiktok.com/help/article/split-testing?lang=en), A).
- [ ] Sample planned. At 80% power and 5% significance, telling 35% from 40% completion takes about 1,500 viewers per version;
      31% from 40% takes about 450 (calculated). Fewer: report `INCONCLUSIVE`.
- [ ] Versions of different length are compared on seconds watched and EP1→EP2, not on completion rate.

Events: `impression → click → landing → ep_start → ep_complete → next_engaged → wall_shown → unlock_success → answer_reached → refund`

| Metric | Numerator / denominator |
| --- | --- |
| EP1→EP2 | starters who really start EP2 / valid EP1 starters |
| EP3→EP4 | viewers who start EP4 / viewers who reach the end of EP3 (EP4 not made: `Unknown`, not 0) |
| wall reach | first-time wall viewers / starters who could reach it |
| unlock | first cash unlocks / unpaid viewers at the wall; ads, coins and members separately |
| answer reached | viewers who reach the first paid episode's payoff / viewers who unlocked and started it |

| Symptom | Look at |
| --- | --- |
| high clicks, fast exit | the ad promises something EP1 does not show |
| EP end reached, next episode not started | the unfinished action has no weight |
| good unlock, drop straight after | the payoff comes too late |

Outside reference points, only for a first launch without history (D, no published data behind them): 45% of EP1 starters past
15 s and 55% EP1→EP2 ([Axis AI Studios](https://www.axisaistudios.com/blog/the-concept-test-as-a-business-decision-how-to-validate-a-vertical-drama-premise-before-full-commission)).

### 3.5 Greenlight record (required before a full season)

```
GREENLIGHT   premise / option / mode: IAP | hybrid | IAA / date
Status per gate: PASS | FAIL | INCONCLUSIVE | NOT RUN

G0 rights and duplicates       ____   (open rights = HOLD, nothing continues)
G1 logline retold              ____   readers: n (human / simulated)
G2 silent hook                 ____   readers: n (human / simulated)
G2 ad-hook test                ____
G3 EP1-3 checklist + checker   ____   mechanical: ____  editorial: ____
   Decision after G3:  GO TO G4 | REWORK | KILL        by (creator), date
G4 craft, for this mode        ____   mechanical: ____  editorial: ____
G4 audience, for this mode     ____   denominator: ____
   Decision after G4:  GO SEASON | REWORK | KILL       by (creator), date

OVERRIDE (if any): gate | its status, unchanged | what the creator approved | reason | by, date
Untested:  ...
```

| Status | Meaning | Next step |
| --- | --- | --- |
| `FAIL` | the gate was run and missed its criterion | rework, or an explicit override |
| `NOT RUN` | no test took place; nothing is known | run it, or list it under Untested |
| `INCONCLUSIVE` | it ran with too little data | treat like `NOT RUN` |
| `OVERRIDE` | the creator goes on although a gate failed or was not run | allowed; the gate keeps its real status and never becomes `PASS` |

* **GO TO G4** needs G0-G3 `PASS` and the creator's recorded decision. The ad-hook test may be `NOT RUN`, and simulated readers are enough,
  if both are listed under Untested. It allows only the G4 range for the mode.
* **GO SEASON** needs G0-G4 `PASS`, in craft and audience, with human readers. This holds for IAP, hybrid and IAA alike; only the G4 criteria
  differ. Anything less needs an override.
* The creator decides, never the score. The agent recommends and records.

## Notes on the evidence

* **Cliffhangers**: in one lab study (N=133) they raised arousal but not enjoyment or the wish to continue
  ([Wirz et al.](https://sonar.ch/documents/319990/files/2022_Wirz_Role.pdf), A); studies with written stories found more interest in
  the next part ([University at Buffalo](https://www.buffalo.edu/news/releases/2023/06/hahn-cliffhangers.html), A). Neither tested
  paid vertical drama. That is why this skill demands a payoff with every hook.
* **Beat timings** such as "3 / 15 / 60 seconds" are habits (D), useful as review points.
* **`zh` projects**: the scan above is for overseas English. For release in mainland China check the current
  [NRTA rules](https://www.nrta.gov.cn/art/2026/7/31/art_113_73785.html) first; AI-generated micro-dramas must carry a visible notice
  in every episode (A).
