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
Engine / Option: A-N | Custom               Audience: ... (or Unknown)
                (a Custom card must state its loop in one sentence)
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

Story engines, not titles: 14 presets (A-N) plus Custom/Hybrid. Do not hand the creator 14 full write-ups. Do this:

Before shortlisting, read three frame fields from the creator's notes or the scout record: **platform**, **live action or AI**, and
**wall mode** (IAP, IAA or hybrid). Mark any missing field `Unknown`; do not guess it.

1. **Shortlist the 3-5 best-fit engines** for this premise. Judge fit by the premise's loss, leverage and obstacle, those three frame
   fields and what AI video can shoot. If the premise card already names an engine, include it, unless
   it is Custom and neither the creator nor the card supplied a concrete loop; then Custom stays a catalog choice and you say why
   it was not compared. Compare Custom in detail only when the creator or the card has supplied a concrete loop.
2. **Compare only the shortlist** in detail, and give every shortlisted engine: why it fits, its hook for this premise, its
   **hardest shot and the shootable substitute**, and what would disprove it. Recommend one.
3. **Show the whole catalog** below it, one line per engine (id, name, promise), so the creator can pick any preset A-N, ask for a
   primary + secondary hybrid, or define a Custom engine.
4. **Fill the selection record as pending.** The recommendation is not the creator's choice. `rejected and why` covers the shortlist
   candidates you considered, plus any catalog engine the creator raised, not a second comparison of the whole catalog.

Then let the creator pick one main engine and at most one secondary. The record stays `pending` until the creator explicitly confirms;
while it is pending there is no pilot. The shortlist is a judgement about fit, not about demand: market demand stays `Unknown` without
a source.

| Option | Promise | AI-video fit (judgement) | Try to disprove first |
| --- | --- | --- | --- |
| **A** Hidden Identity / Secret Billionaire Payback | the humiliated person already holds the power | high | is there still a conflict once the identity is out? |
| **B** Wronged Wife / Contract Marriage Turnaround | the excluded wife takes back the decision | medium | does she act, or is she rescued? |
| **C** Alpha-Werewolf Fated Mate | the bond says yes, she may say no | medium | does it work without effects? |
| **D** Family Betrayal & Revenge | the family holds the proof, she takes it back piece by piece | medium | does anything change besides the will? |
| **E** AI-Native Lean-Cast Thriller / Mystery | what you just saw cannot be true | high | does the puzzle cost someone something? |
| **F** Rebirth / Time-Loop Second Chance | this time the lead knows who will betray them | high | does foreknowledge ever fail or cost something? |
| **G** Secret Baby / Runaway Heiress Return | the one they drove out comes back with power and a child nobody knew about | medium | would anything happen if the lead simply told the truth? |
| **H** Mafia / Forbidden Boss Protector | the most dangerous person in the room is the only shield | medium | can the lead refuse, leave or act without the protector? |
| **I** Underdog / Pro Comeback | the written-off expert proves it under rules everyone can see | medium | can a viewer see the skill, or only hear it praised? |
| **J** Gothic / Supernatural Horror & Curse | the house has rules, and breaking one has a price | high | are the rules fixed, or changed whenever a scare is needed? |
| **K** Sci-Fi / Survival Game & Containment | the clock is running and the rules may be lying | high | does anyone care who survives once the spectacle is removed? |
| **L** Fake-Dating / Enemies-to-Lovers Rom-Com | the pretence works too well | medium | is there a real loss if the pretence is exposed? |
| **M** Courtroom / Whistleblower Expose | the receipt lands in public and the official story collapses | medium | can the proof be read without a page of text? |
| **N** Period / Regency Power Intrigue | one seal, title or marriage changes who must bow | medium | is there a conflict without the costumes? |
| **Custom** User-defined / Hybrid engine | the creator's own loop, stated in one sentence | judge per loop | does the loop still produce a new payoff by EP10? |

### Shared rhythm (defaults, all options)

* **Wall, IAP only** (illustrative default): EP1-9 free, EP10 is the first paid episode. In GASP's sample the typical free count is 9 on ReelShort,
  DramaBox and GoodShort and 8 on ShortMax ([source](https://gasptv.com/vertical-dramas/), B; it shows where walls are, not
  where they earn most). Other run lengths: see the paywall section of [develop.md](develop.md).
* **Actual wall**: it follows the paywall plan and `wall_mode`; EP9/EP10 in the write-ups are only the IAP default. Hybrid: the
  answer is due after the first ad **or** paid unlock, whichever comes first, and the two are tracked separately. IAA: no wall and no
  wall marks.
* **After the wall**: IAP: the first paid episode answers the last free episode within its first **30 seconds**. Hybrid: the
  episode at the first gated unlock (ad or paid, whichever comes first) answers the preceding hook within its first **30 seconds**;
  track ad and paid gates separately. IAA: no wall and no wall marks.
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

### Option F: Rebirth / Time-Loop Second Chance

* **Pattern**: the lead returns to a day before the betrayal knowing what happens next, and uses it to move first. Each change they
  make alters what follows, so their knowledge goes stale and they must win without it. Fix in the bible what resets, what is
  remembered and what it costs.
* **3-second visual hook**: they stop a disaster before it starts. "Her fiance hands her champagne as a spilled drop burns a black
  hole in the tablecloth. She pushes the glass back to the bridesmaid who filled it, who jerks away."
* **Villain ladder**: L1 jealous friend controls the trap the lead remembers → L2 fiance controls the money they are about to sign
  away → L3 relative controls the version of events the family believes → L4 a rival who also remembers controls what happens next.
* **Paywall rhythm** (illustrative IAP default: last free EP9, first paid EP10; follow the actual paywall plan):
  EP9 pays: the lead moves first and the remembered trap closes on its author. Cut as someone repeats a line heard only in the lead's
  first life and starts to burn the lead's only proof. EP10, by 0:30: the lead pulls the page out with the signature intact, and we
  see that this person remembers too. Then: which memories are now useless?
* **Payoff cadence**: every episode uses one memory to change a position; every 2-3 episodes one past injury is reversed and one new
  consequence appears.
* **AI-video production**: high. Repeat the same room, prop and framing, then change one thing. Avoid de-ageing and long montages:
  mark the return with one fixed object, such as a clock or a dress, and add dates in post.
  Cast/set budget (editable default): 5 recurring faces (lead and four ladder roles), at most 3 at once, 3 standing sets.
* **Best-fit audience and platform**: viewers who want a lead who is ahead of the villain; vertical drama apps, with side-by-side
  "first life / second life" clips for social ads (judgement; demand `Unknown`).
* **Failure mode to avoid**: the lead is never wrong. Perfect foreknowledge removes suspense and turns every episode into the same
  win.

### Option G: Secret Baby / Runaway Heiress Return

* **Pattern**: years after being driven out, the lead returns with a new status and a child they have kept private. They came for one
  concrete goal, and each step toward it brings the other parent or the family closer to the truth. The child is a person to
  protect, not a prize to reveal.
* **3-second visual hook**: the past and the new status collide. "The man at the head of the boardroom table stands and gives up his
  chair to her. He freezes: the small boy at her side holds the other half of the broken pendant around his neck."
* **Villain ladder**: L1 new fiancee controls access to the father → L2 family matriarch controls the story of why the lead left →
  L3 family lawyer controls the custody filing → L4 the relative who forged the reason for the break controls the only proof.
* **Paywall rhythm** (illustrative IAP default: last free EP9, first paid EP10; follow the actual paywall plan):
  EP9 pays: the lead uses new authority to take the boardroom key from the person who expelled them. Cut as the father is breaking
  the seal on the birth record. EP10, by 0:30: he reads it, tears up the family's custody filing and leaves the decision to the lead.
  Then: does he ask to meet the child, or try to take over?
* **Payoff cadence**: every episode moves status or a piece of the secret; every 2-3 episodes one lie about the past is corrected.
  Near misses alone are not a payoff.
* **AI-video production**: medium. Arrivals, doors, cars and keepsakes work. A consistent child face and family resemblance are hard:
  keep the child's shots few and simple, and carry the link with a prop. Verify custody law where the story is set.
  Cast/set budget (editable default): 7 recurring faces (lead, child, other parent and four ladder roles), at most 3 at once, 3 standing sets.
* **Best-fit audience and platform**: romance and family-drama viewers who want a return and vindication; vertical drama apps and
  short social clips of the reveal (judgement; demand `Unknown`).
* **Failure mode to avoid**: a secret that survives only because nobody finishes a sentence. Give the lead a concrete, fair reason to
  keep it, and let the reason change.

### Option H: Mafia / Forbidden Boss Protector

* **Pattern**: a threat forces the lead into an arranged alliance with a morally gray protector. Each protection has a price, and the
  lead uses their own skill or information to win back room to choose. Both are adults, consent is explicit, and control is never
  presented as proof of love.
* **3-second visual hook**: danger and shelter in one frame. "A red dot settles on her wedding veil. The man she refused to marry
  steps in front of it without looking at her."
* **Villain ladder**: L1 debt collector controls the lead's family → L2 rival boss controls the streets and safe places → L3 the
  protector's lieutenant controls the information reaching them both → L4 the head of the protector's own family controls whether
  the alliance stands.
* **Paywall rhythm** (illustrative IAP default: last free EP9, first paid EP10; follow the actual paywall plan):
  EP9 pays: the lead uses what they alone know to stop an ambush, then finds the protector's signed order from the night their family
  fell. Cut as the lieutenant drives off with the only witness and the lead is lowering the gate. EP10, by 0:30: the gate stops the
  car and the witness, now in the lead's hands, identifies who forced the order. Then: stay, leave or bargain?
* **Payoff cadence**: every episode trades safety, information or freedom; every 2-3 episodes one threat is removed and its price
  is shown.
* **AI-video production**: medium. Cars, rings, doorways and a single watchful face hold up. Gunfights and brawls do not, and
  platforms may restrict them: show the warning, the sound and the aftermath.
  Cast/set budget (editable default): 6 recurring faces (lead, protector and four ladder roles), at most 2 at once, 3 standing sets.
* **Best-fit audience and platform**: adult dark-romance viewers; vertical drama apps. Check ad policy before planning social clips
  with weapons or threats (judgement; demand `Unknown`).
* **Failure mode to avoid**: a lead who only waits to be rescued, or abuse played as romance. Keep a choice and a skill in their
  hands.

### Option I: Underdog / Pro Comeback

* **Pattern**: a disgraced prodigy, doctor, chef or athlete climbs back through elimination rounds. Every round tests one visible
  skill under a new constraint, while the lead collects proof of how they were brought down.
* **3-second visual hook**: contempt answered by craft. "The head chef drops her knife roll in the bin. Cut to a cleanly boned fish
  beside a butter knife, and the chef's smile stops."
* **Villain ladder**: L1 senior rival controls the station or slot → L2 coach or manager controls who may compete → L3 sponsor
  controls the money and the judges → L4 the old mentor controls the truth about the disgrace.
* **Paywall rhythm** (illustrative IAP default: last free EP9, first paid EP10; follow the actual paywall plan):
  EP9 pays: the lead wins the round meant to eliminate them. Cut as a judge is striking their name over the old disgrace file and the
  lead is matching the original sample tag against it. EP10, by 0:30: the tags do not match, the file's key entry is thrown out and
  the lead's name goes back up. Then: compete on, or go after who swapped it?
* **Payoff cadence**: every episode one task with a clear pass or fail; every 2-3 episodes a round is won or a part of the frame-up
  is proven.
* **AI-video production**: medium. Uniforms, tools, scoreboards and reaction faces work. Fine hand work and fast sport do not: show
  the setup, the finished result and the expert who goes silent. Check medical and competition details.
  Cast/set budget (editable default): 5 recurring faces (lead and four ladder roles), at most 3 at once, 3 standing sets.
* **Best-fit audience and platform**: viewers who like competence and fair-play stakes, with or without romance; vertical drama apps
  and "watch the expert's face" social clips (judgement; demand `Unknown`, although "underdog rise" is a heavily supplied label in
  the GASP sample (B)).
* **Failure mode to avoid**: skill that is only announced, or a ladder of identical contests. Each round must change the rule, the
  stake or the ally.

### Option J: Gothic / Supernatural Horror & Curse

* **Pattern**: the lead enters a house, job or family bound by written rules or a cursed object. Testing each rule reveals who made it
  and who pays for it. The rules are fixed in the bible and shown before they matter.
* **3-second visual hook**: an ordinary object disobeys. "She turns the last mirror to the wall. Her reflection is still looking into
  the room."
* **Villain ladder**: L1 housekeeper controls which rules the lead is told → L2 heir controls the keys and the locked rooms → L3
  family elder controls the record of who was offered before → L4 the one who made the bargain controls how it can end.
* **Paywall rhythm** (illustrative IAP default: last free EP9, first paid EP10; follow the actual paywall plan):
  EP9 pays: the lead uses a rule against the curse and saves one named person. Cut as their own name starts to appear on the object
  and they are opening the house ledger to match the handwriting. EP10, by 0:30: the writing matches the housekeeper's and the lead
  takes the keys. Then: what must be given up to remove the name?
* **Payoff cadence**: every episode confirms, breaks or explains one rule; every 2-3 episodes one person's fate or one piece of the
  origin is settled.
* **AI-video production**: high. Candlelight, mirrors, doors, one or two faces. Avoid complex creatures and gore: use a moved object,
  a delayed reflection and sound.
  Cast/set budget (editable default): 5 recurring faces (lead and four ladder roles), at most 2 at once, 3 standing sets in one house.
* **Best-fit audience and platform**: horror and dark-mystery viewers; vertical drama apps and "rule number one" social clips. Check
  platform limits on frightening imagery (judgement; demand `Unknown`).
* **Failure mode to avoid**: scares with no rule and no cost. If anything can happen, nothing the lead does matters.

### Option K: Sci-Fi / Survival Game & Containment

* **Pattern**: a small group is locked inside a system with a countdown and stated rules. Each round the lead reads a rule more
  closely than the others, and every exit found costs air, time, trust or a person.
* **3-second visual hook**: the rule and the choice are both visible. "Red gas creeps across a sealed lab. The hatch stays up only
  while someone stands on the lit floor plate. A limping man crawls toward it; she looks at the open way out, then steps back onto
  the plate."
* **Villain ladder**: L1 frightened player controls the supplies → L2 faction leader controls the vote → L3 planted insider controls
  what players believe the rules are → L4 the operator controls the system and the reason for the game.
* **Paywall rhythm** (illustrative IAP default: last free EP9, first paid EP10; follow the actual paywall plan):
  EP9 pays: the lead proves a posted rule false and wins back the group's air supply. Cut as they are dragging down the release lever
  on the sealed door with the timer running. EP10, by 0:30: the door opens and the trapped player gets through alive; only then do we
  see the timer restart on the far side. Then: who knew?
* **Payoff cadence**: every episode one countdown resolves with a visible result; every 2-3 episodes one fact about the facility or a
  player is proven.
* **AI-video production**: high. One sealed set, lit panels, wristbands, stylised spectacle. Avoid crowds and complex stunts: keep
  one to three faces per shot and add timers and labels in post.
  Cast/set budget (editable default): 6 recurring faces, one for each of the six players, plus 1 for the operator if shown; at most
  3 at once, 2 standing sets.
* **Best-fit audience and platform**: puzzle and survival-game viewers; vertical drama apps and "what would you choose" social clips
  (judgement; demand `Unknown`).
* **Failure mode to avoid**: new rules invented to escape a corner, or players nobody knows. Give each person a want before they are
  at risk.

### Option L: Fake-Dating / Enemies-to-Lovers Rom-Com

* **Pattern**: two adults who dislike each other fake a relationship for separate, concrete goals. Each public test forces them to
  cover for one another and learn something that changes the fight. The tone is light, and there is still a real thing to lose.
* **3-second visual hook**: the insult and the lie in one move. "She pours coffee on his contract. His grandmother walks in, and she
  kisses his cheek."
* **Villain ladder**: L1 ex controls the gossip → L2 office rival controls the promotion file → L3 relative controls the money and the
  family approval → L4 the person who profits from the breakup controls proof that the romance was staged.
* **Paywall rhythm** (illustrative IAP default: last free EP9, first paid EP10; follow the actual paywall plan):
  EP9 pays: one of them wins the other's job back by choosing them in public at a real cost. Cut as the ex is putting the signed
  fake-dating terms on the screen and the other is walking to the projector with their own copy. EP10, by 0:30: they tear it up,
  give up what the deal would have paid them, and the room sides with the couple. Then: is anything still fake?
* **Payoff cadence**: every episode one test is passed or failed and trust visibly shifts; every 2-3 episodes one goal in the deal is
  won or lost.
* **AI-video production**: medium. Two faces, props and reaction shots make good clips. Kisses, dancing and comic timing are harder:
  cut on the look before and the reaction after.
  Cast/set budget (editable default): 6 recurring faces (the couple and four ladder roles), at most 3 at once, 3 standing sets.
* **Best-fit audience and platform**: romance and comedy viewers; TikTok, Reels and Shorts clips that work as standalone jokes,
  feeding a vertical drama app. Shareability is a design aim, not a measured result (judgement; demand `Unknown`).
* **Failure mode to avoid**: bickering that repeats without changing anything, or cruelty that makes the couple unlikeable.

### Option M: Courtroom / Whistleblower Expose

* **Pattern**: an insider holds a receipt against an institution. Each time it is shown, the other side reframes it, and the lead
  must secure the next piece: a witness, a record or a chain of custody. The win is public and checkable.
* **3-second visual hook**: the official story breaks in the room. "The hearing screen shows the alarm with its red seal intact. The
  night nurse sets the snapped half of that seal on the table below it, and the director's face drops."
* **Villain ladder**: L1 supervisor controls the job and the logs → L2 company counsel controls what staff may say → L3 board or
  agency official controls the inquiry → L4 the person who ordered the cover-up controls the original record.
* **Paywall rhythm** (illustrative IAP default: last free EP9, first paid EP10; follow the actual paywall plan):
  EP9 pays: one sworn statement is disproved in public. Cut as counsel moves to strike the evidence over the lead's own signature and
  the lead is laying the source page over the disputed one. EP10, by 0:30: the two signatures line up exactly, showing a copy, and
  the evidence is admitted. Then: who had their signature?
* **Payoff cadence**: every episode a piece of evidence is admitted, blocked or reversed; every 2-3 episodes one official answers for
  one act.
* **AI-video production**: medium. A witness stand, one object and reactions work. Documents, screens and large galleries do not: use
  a physical receipt, short text added in post and tight frames. Verify court and whistleblower procedure for the region.
  Cast/set budget (editable default): 5 recurring faces (lead and four ladder roles), at most 3 at once, 3 standing sets.
* **Best-fit audience and platform**: justice and investigation viewers who accept more talk; vertical drama apps and "watch their
  face change" social clips. Watch the word budget (judgement; demand `Unknown`).
* **Failure mode to avoid**: speeches and document reading in place of action, or evidence nobody could lawfully obtain or use. Avoid
  resemblance to real people or cases.

### Option N: Period / Regency Power Intrigue

* **Pattern**: in a court or great house, rank decides who may speak, marry or inherit. The lead, placed low, uses the rules of rank
  to climb, and each rise makes them a target in the succession. Choose one period and fix its rules in the bible.
* **3-second visual hook**: status reverses in costume. "The duchess orders the maid to kneel. The maid raises the late duke's signet,
  and the duchess kneels first."
* **Villain ladder**: L1 senior servant controls access → L2 household mistress controls marriage and allowance → L3 heir or uncle
  controls the succession claim → L4 sovereign or council controls which document is law.
* **Paywall rhythm** (illustrative IAP default: last free EP9, first paid EP10; follow the actual paywall plan):
  EP9 pays: before witnesses the lead wins an order that bars the heir from using the family seal. Cut as a second claimant wearing
  the matching ring is pressing it to the deed and the lead is setting their own ring's print beside it. EP10, by 0:30: the second
  print fails to match and the council voids that signature. Then: who made the copy, and ally with the claimant or destroy them?
* **Payoff cadence**: every episode changes a rank, a seat or an alliance; every 2-3 episodes one claim or old wrong is decided in
  public.
* **AI-video production**: medium. AI can build halls and costumes that would be costly to shoot, but dress, jewellery and hair drift
  between shots: lock them word for word and keep two or three rooms. Avoid large balls and battles.
  Cast/set budget (editable default): 6 recurring faces (lead, four ladder roles and the second claimant), at most 3 at once, 3 standing sets.
* **Best-fit audience and platform**: historical-romance and palace-intrigue viewers; vertical drama apps and costume-reveal social
  clips (judgement; demand `Unknown`).
* **Failure mode to avoid**: titles and family trees the viewer cannot follow. Show rank through who sits, kneels or holds the object.

### Option Custom: User-defined / Hybrid engine

Use it when no preset fits, or when the creator wants a blend. **Define the loop in one sentence**: "[lead] repeatedly [does what]
to win [what], and each win causes [what new cost]." A **hybrid** names one primary and at most one secondary (any of A-N, or a loop
of the creator's own) and states which parts come from which. The primary supplies the pattern and payoff cadence unless the record
says otherwise. The confirmed selection record carries the loop sentence (`custom_loop`) and the part-by-part blend
(`hybrid_mapping`) into the pilot, and the pilot builds from them.

* **Pattern**: the sentence above and the fixed rules; for a hybrid, mark each of `pattern | hook | ladder | wall | cadence | tone`
  as primary or secondary.
* **3-second visual hook**: one original frame that shows the loss and the leverage without dialogue. Example, K primary with L
  secondary: "Two rivals wake handcuffed in a sealed room. The door bolt slides open only while they hold hands. One lets go, it
  slams shut, and the other grabs the hand back."
* **Villain ladder**: four layers, each named and controlling something different. The next appears before the current one falls.
* **Paywall rhythm**: write the earned local win, the visible action still underway at the cut, and the concrete result of that action
  within 30 seconds of the first unlock. EP9/EP10 (last free, first paid) are only the illustrative IAP default; follow the actual
  paywall plan and `wall_mode`. Hybrid: the first ad **or** paid unlock, whichever comes first, with the two tracked separately. IAA:
  no wall and no wall marks.
* **Payoff cadence**: what changes every episode and what is paid every 2-3 episodes.
* **AI-video production**: rate high, medium or low as a judgement; name the hardest shot and its safe substitute.
  Cast/set budget (editable default): 5 recurring faces, at most 3 at once, 3 standing sets.
* **Best-fit audience and platform**: who it is for and where it will be watched; demand is `Unknown` without a source.
* **Failure mode to avoid**: two engines competing for every episode, or a loop that needs a new rule each time. Name the specific
  way this one is likely to stall.

**Check before the pilot**: the loop fits in one sentence; EP1, EP3 and the episodes on each side of the planned wall can each be
described (EP9 and EP10 under the IAP default; IAA has no wall, so describe EP9 and EP10 as ordinary episodes); the loop can run at
least three times with a different result; removing the secondary would visibly change the story (if not, drop it).

### Selection record

```
status: pending | confirmed
recommendation (the agent's pick and reason; not a choice)
chosen_option (A-N | Custom | pending) | secondary (A-N | Custom | none | pending) | shortlist | rejected and why | evidence used | rights: cleared/OPEN | wall_mode: IAP/IAA/hybrid/Unknown
custom_loop (one sentence; only when chosen_option or secondary is Custom, else none) | hybrid_mapping (for a primary + secondary blend: which of pattern | hook | ladder | wall | cadence | tone comes from the primary and which from the secondary; else none)
first_payoff_episode | hardest_shot | safe_substitute | chosen by, date
```

`status` stays `pending`, and `chosen_option`, `secondary` and `chosen by` stay unfilled, until the creator explicitly confirms the
primary engine, any secondary engine, and, when applicable, the `custom_loop` sentence and the `hybrid_mapping`. If the creator
confirmed the engines but not the loop or mapping, keep `status` pending, propose it in that field and ask the creator to confirm
it. A recommendation or a premise-card engine is not confirmation. The pilot starts only from a `confirmed` record and carries its
`custom_loop` and `hybrid_mapping` unchanged.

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
