# develop: series bible and season map

> Adapted from zenstory-ai/drama-skills (MIT), 0xsline/short-drama (MIT), oleo17/story-to-script-en (MIT) and
> eternityspring/shuohao-skills (Apache-2.0). See ../ATTRIBUTION.md.

Labels: **B** is a third-party count, **default** is a working number to replace with your own data. See [scout.md](scout.md).

## Entry rules

* Start from the selection record and greenlight record of [scout.md](scout.md). What the record allows:

  | Record | Write |
  | --- | --- |
  | no G3 pass | mini-bible and EP1-3 only |
  | `GO TO G4`: G3 passed and the creator's decision is recorded | the bible, the ending, and the map for the G4 range: up to the first paid episode (IAP), up to the first ad or paid unlock and the episode after it (hybrid), or EP4-10 (IAA). Later rows: one line per phase |
  | `GO SEASON` | the full map |
  | `OVERRIDE` | what the creator asked for, with the failed or unrun gates listed at the top |

  A creator who brings their own bible or asks for the full map directly is an override: do it, and list what is untested.
* Set the wall mode first: IAP, IAA or hybrid. IAA has no `PAYWALL` or `POST-PAYWALL` marks and its wall fields are `N/A`. Not decided: mark it OPEN, do not add
  a wall by default.
* A detailed premise: go deep in that direction. Ask only if a missing fact would flip the lead's stance, the core conflict
  or the ending.
* A vague idea: offer two or three different engines (another way out, another price, another pressure), not three titles
  for the same story.
* The creator decides genre, ending, content level and whether there are paywalls.

## Output, in this order

1. **Logline and three title options.**
2. **Creative brief**: facts that must not change, freedom, promise to the viewer, ending direction.
3. **Character bible**, per character:
   * id, role, want, flaw, change across the season, who has leverage over whom.
   * **Identity card**: age, build, face, then the everyday outfit in the order garment type, fabric, trim, at most one sign
     of wear with a known cause. The type comes first because the end of a prompt is what models drop. Outfits for one
     event (a wedding dress, a disguise) are separate looks. Inferred details are marked `(inferred)`. No art-style words.
   * **Recognition anchor**: one feature that can be drawn, recognised and checked, and belongs to nobody else ("silver
     crescent scar under the left collarbone"). "Elegant" is not an anchor.
   * **Lock phrase**: 4-10 words, a static noun phrase, copied word for word into later image prompts.
   * **Voice card**: verbosity, register, directness, self-disclosure, interruption; words this person never says; a
     signature move ("answers a question with a correction").
4. **Location bible**: name, architecture, light sources, 3-5 checkable anchors. Another time of day or state is a variant of
   the same location and keeps its anchors.
5. **Story props**: only objects that an event in the plot depends on. Name the event, size, material and state sequence.
   A season usually needs 3-8.
6. **Villain ladder** by control, not by biography (below).
7. **Information ledger**: who knows what, and what proves it (below).
8. **Season structure** and paywall plan (below). Write the ending first, then place the clues backwards.
9. **Episode map**, one row per episode, at most 35 words, so that a 60-episode map stays usable as context:
   `Ep | Title | Goal and opposition | Turn and local payoff | End hook: action in progress + the fact (+type) | Hand-off state | Marks`.
   Marks: `FIRE`, `PAYWALL`, `POST-PAYWALL`.

## Villain ladder: escalate control

Each layer takes away a different kind of choice. A louder, richer or crueller copy of the last villain is not a new layer.

| Layer | Episodes of 60 (default) | Controls | Typical tools |
| --- | --- | --- | --- |
| L1 small | 1-10 | access: doors, seats, badges | public humiliation; falls fast |
| L2 mid | 7-27 | rules and records: jobs, contracts, footage | makes each win cost something |
| L3 big | 22-44 | trust: a loved one, a witness, the original evidence | turns the outer conflict into an inner one |
| L4 hidden | 38-60 | the system: ownership, money, who gets blamed | explains the first injustice |

One row per villain:

`Layer | Name | Wants (a reason that makes sense to them) | Controls | Leverage over the lead | Limit: what they cannot do | On screen from | Falls in, because the lead ... | What the fall exposes: next layer`

* Scale the ranges for other run lengths. They overlap on purpose: L(n+1) is on screen before L(n) falls.
* The fall comes from the lead's action and a planted fact. Rescue by a more powerful friend does not count.
* A character who knows but does no harm is a witness, not a layer.

Example: `L2 | Victor's HR chief | keep her own forged hire out of sight | staff files, door logs | can void Maya's contract | cannot
delete the off-site backup | EP7 | EP24, because Maya asks for the backup by its tape number | the tape was signed out by Reed (L3)`

## Information ledger

A separate table; the episode map stays short. One row per secret that changes someone's action. Usually 6-12 per season.

`ID | Fact (true version) | Audience knows from | Lead believes | Opponent believes | Ally believes | Filmable proof, held by | Clue planted in | Revealed in, to whom | What they do differently next`

| Gap | Audience | Lead | Opponent | Feeling |
| --- | --- | --- | --- | --- |
| hidden card | knows | knows | does not | waiting for the payback |
| danger | knows | does not | knows | dread |
| misunderstanding | knows | does not | does not | ache; never two episodes in a row |
| mystery | does not | does not | knows | curiosity |

* At least one gap is open in every episode. Before one closes, the next is already planted.
* "The badge failed" does not prove "the director ordered it". Write down only what the evidence shows.
* If one honest sentence would clear up a misunderstanding, replace it.
* No behaviour changes after the reveal: delete the secret.
* Update the ledger after every episode. Nobody may act on a fact their column does not contain.

Example: `S3 | Maya owns the hotel | EP1 | knows | thinks the key was destroyed | Reed: knows, and hides it | scorched brass key, Maya |
EP2 | EP9, Victor | he attacks the filing, not the person`

## Season structure for 60 episodes

| Phase | Share | Episodes | Job | Payoffs |
| --- | --- | --- | --- | --- |
| Opening | 15% | 1-9 | the lead's trouble, core relationships, at least three open questions | small, every 2-3 episodes |
| Climb | 30% | 10-27 | conflict spreads, small villain falls, mid villain moves, romance starts | medium, every 5-7 |
| Storm | 35% | 28-48 | secrets come out one at a time, lowest point (2-3 episodes at most), counter-attack | large, every 3-5 |
| Finale | 20% | 49-60 | final confrontation over 2-3 episodes, hidden villain, all questions answered | the largest, then 1-2 episodes to close |

Key (`FIRE`) episodes are 25-35% of the run. For a different run length, scale these ranges to the requested run length.

## Paywalls (IAP or hybrid only)

`PAYWALL` and `FIRE` are different things. **`PAYWALL` is access**: what the viewer must do to continue. **`FIRE` is drama**: a peak of
the story. Plan them in separate columns. A wall needs a started action and a kept promise, not the season's biggest climax, and a
climax does not move because a wall is near.

**Observed** (evidence B: where platforms usually put the wall, not where it earns most). [GASP](https://gasptv.com/vertical-dramas/),
19,645 titles, does not say how "typical" was calculated:

| Platform | Typical free episodes | Typical run |
| --- | ---: | ---: |
| ReelShort | 9 | 50 |
| DramaBox | 9 | 50 |
| GoodShort | 9 | 60 |
| ShortMax | 8 | 27 |

**Working defaults** (chosen for this skill, no published test behind them; replace them with your own data):

| Field | Default |
| --- | --- |
| `last_free_ep` (mark `PAYWALL`) | the platform's rule. None known: EP9, following the observed norm; for runs far from 50-60 episodes, **16-20%** of the run |
| `first_paid_ep` (mark `POST-PAYWALL`) | the episode after `last_free_ep`, so EP10 |
| `second_wall` | the second strong push to pay, at **45-55%** (60 episodes: EP27-33); `N/A` with a single wall |
| `unlock_method` | per episode, bundle, subscription or ad; from the platform, else OPEN |
| `promise_paid_before_wall` | the local payoff the last free episode delivers |
| `wall_trigger` | the action already started when the wall appears |
| `answer_beat` | what the first paid episode shows, and at which second: at most **30** |

The two do not always agree. For 60 episodes 16-20% gives EP10-12, later than the observed 9; for 27 it gives EP4-5, earlier than ShortMax's
8. The platform's rule wins, then the observed norm, then the percentage.

**The 30-second rule.** The first paid episode shows a concrete result of `wall_trigger` **within its first 30 seconds**: the stamp is on
the paper, the bond is broken or not. A recap, a new misunderstanding or another delay does not count. Only then open the bigger
question. This is a default without published A/B data; the reason is trust, since the viewer has just paid. `write` marks it and
`check-episode.mjs` verifies only that the marked payoff ends by second 30. Whether it answers the question is for the review. An episode
after a second wall or another purchase push can carry the same `POST-PAYWALL` mark and is then checked the same way.

* Last free episode: pay off this episode first, then cut on the action one step before the bigger answer.
* Two walls in a row never use the same question.
* With episode-by-episode unlocking, everything after the first wall is locked already. Extra push points (for example at 18-25, 35-45 and 56-58 of 60)
  are only useful when the platform sells bundles or single episodes. Keep them at least 5 episodes apart.

## End hooks

Types: suspense, reversal, emotion, information, crisis. Do not use one type three episodes in a row. Whatever the type, the
hook column names a **fact** and the **action in progress** that brings it: "she is sliding the cover sheet off; the certificate carries
her stepsister's signature", not "a shadow falls over her". The episode's own promise is paid before the hook. No dream, fake death or
other reversal that is taken back later.
The last episode closes the story and has no hook.

## Checks before handing over

* Every episode has a row; phase ranges, marks and paywall numbers agree with the map.
* Delete an episode in your head: if nothing later breaks, merge it.
* `last_free_ep`, `first_paid_ep`, `answer_beat` and `second_wall` are each filled in or `N/A` with a reason: `second_wall` for a single
  wall, all four for IAA. No row uses `PAYWALL` to mean "climax".
* Four layers control four different things; each fall names the lead's action.
* Every secret has filmable proof and a changed action. Every big reversal has a clue in an earlier episode.
* Three neighbouring episodes never use the same cause, method and result.
* Hand-off states are physical facts ("she holds the forged ledger, he has locked the door").
* No scene action, dialogue or video prompts here.
