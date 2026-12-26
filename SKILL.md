---
name: vfilm-drama-script
description: Research, develop, write and storyboard vertical (9:16) AI short dramas for overseas English audiences, also in Chinese. Use for topic and trend scans with premise cards (scout), choosing among 14 story-engine presets A-N plus Custom/Hybrid, shortlisting the best 3-5 (options), a 3-episode pilot with validation gates (pilot), series bibles, 60-episode season maps and paywall plans (develop), 60-second episode scripts with a word budget and end hook (write), and timed shot tables with first-frame and video prompts for Veo, Seedance or Kling (storyboard). Includes a deterministic check of words, runtime, shots, lip-sync share and post-paywall payoff.
license: MIT AND Apache-2.0
---

<!--
  vfilm drama script skill. Adapted from oleo17/story-to-script-en (MIT), zenstory-ai/drama-skills (MIT),
  0xsline/short-drama (MIT) and eternityspring/shuohao-skills (Apache-2.0). Sources, changes and notices: ATTRIBUTION.md.
-->

# vfilm drama script

From a trend scan to a checked, AI-ready storyboard, in five stages. The default track is **overseas English**. No formula guarantees a
hit: the format rules prevent weak episodes, and the early gates remove weak premises while that is cheap.

```
1 scout -> 2 options -> 3 pilot -> 4 develop -> write -> storyboard -> 5 check
 (data +    (pick an     (EP1-3 +    (bible +    (60 s      (shots +      (pass /
  premises)  engine)      gates)      season)     script)    prompts)      fail)
```

| Stage | Mode | Input | Output | Reference |
| --- | --- | --- | --- | --- |
| 1 | `scout` | brief, region, platform | Topic Data Brief, paid-UA filter, Opportunity Score, 3-5 premise cards | [references/scout.md](references/scout.md#stage-1-scout) |
| 2 | `options` | a premise card | a 3-5 engine shortlist compared in detail, the full A-N + Custom catalog, and a selection record pending creator confirmation | [references/scout.md](references/scout.md#stage-2-options) |
| 3 | `pilot` | premise + option | mini-bible, EP1-3, G0-G5 gates, silent blind-read, ad-hook test, greenlight record | [references/scout.md](references/scout.md#stage-3-pilot) |
| 4 | `develop` | greenlit premise, episode count | brief, bible, villain ladder, information ledger, paywall plan, episode map | [references/develop.md](references/develop.md) |
| 4 | `write` | the saved bible plus an episode number | one 60-second episode, spoken lines, dialogue pass log, review | [references/write.md](references/write.md) |
| 4 | `storyboard` | the saved script for an episode | reference images, shot table, first-frame and video prompts, state ledger | [references/storyboard.md](references/storyboard.md) |
| 5 | `check` | script + storyboard | PASS or FAIL per rule | [below](#stage-5-check-every-english-episode) |

## Where to start

| The user has | Start at |
| --- | --- |
| nothing, a genre or "find me a hit" | `scout` |
| a premise | `options`; offer `scout` in one line |
| a premise and an engine | `pilot` |
| a greenlit pilot, or their own bible | `develop` |
| a bible and an episode number, or a script | `write` or `storyboard`, directly |

Read only the reference for the current mode. **Stop and wait for the creator** after `scout` (choose a card), after `options` (choose an
engine) and after `pilot` (greenlight). After a passed G3 the creator can
approve a limited expansion (`GO TO G4`); a full season needs `GO SEASON`. If the creator insists on more, continue and record an override. The fourteen presets, A-N, plus Custom/Hybrid:

* **A** Hidden Identity / Secret Billionaire Payback
* **B** Wronged Wife / Contract Marriage Turnaround
* **C** Alpha-Werewolf Fated Mate
* **D** Family Betrayal & Revenge
* **E** AI-Native Lean-Cast Thriller / Mystery
* **F** Rebirth / Time-Loop Second Chance
* **G** Secret Baby / Runaway Heiress Return
* **H** Mafia / Forbidden Boss Protector
* **I** Underdog / Pro Comeback
* **J** Gothic / Supernatural Horror & Curse
* **K** Sci-Fi / Survival Game & Containment
* **L** Fake-Dating / Enemies-to-Lovers Rom-Com
* **M** Courtroom / Whistleblower Expose
* **N** Period / Regency Power Intrigue
* **Custom** User-defined / Hybrid engine

## Rules for every mode

1. **Budget before craft.** Set words, shots and seconds first and write inside them. If it does not fit, cut material;
   do not plan on faster delivery.
2. **"Therefore" or "but", never "and then".** Every beat visibly changes a position, knowledge or a relationship.
3. **Write what can be recorded.** Feelings appear as behaviour, objects and choices.
4. **Pay, then hook.** Every episode keeps one promise on screen before it ends on a specific new fact and an action already in progress.
   A change of light, music or expression is not a hook. The first paid episode, if there is one, answers the last free one within 30 seconds.
5. **Lock identity once.** Each character has a recognition anchor and a lock phrase, repeated word for word in every image
   prompt.
6. **Do not invent facts.** What the bible and notes leave undecided is marked OPEN. Market numbers need a URL and a date; without
   them write `Unknown`. Keep evidence and working defaults apart.
7. **Two languages.** `en` is the default and budgets 2.5 spoken words per second. `zh` budgets about 4 characters per second, with the same
   structure and gates; its spoken lines are counted by hand, because the check reads English only. Market data in `scout` is for
   overseas English. Image and video prompts are always English.
8. **Ask before spending or publishing.** Ads, releases and paid generation need the user's explicit approval.
9. Brand copy: **vfilm** is always lowercase.

## Stage 5: check every English episode

A model cannot count its own words reliably, so its counts are estimates. Run the check (Node 20+, no dependencies):

```
node scripts/check-episode.mjs --spoken ep010.md --shots ep010-storyboard.md --script ep010.md --seconds 60 --require-lipsync
```

* `--spoken`: a plain text file with one spoken line per row, or a write-mode script (its `spoken-lines` block is used).
* `--shots`: Markdown or CSV with a `Seconds` column. Other columns switch on more checks: `Spoken line` (each line against its shot),
  `Speaker` (one per shot), `Lip-sync` (`front`, `off`, `none`) and `Function` (`payoff`).
* `--script` (optional) compares the scene text with the 2.2 words per second target and reads its marks. `--json` prints JSON.

| Rule | Default | Option |
| --- | --- | --- |
| spoken words | 2.5 per second, 150 in 60 s | `--words-per-second` |
| episode length | 60 s, within 10% | `--seconds` |
| shot length | at most 8 s | `--max-shot-seconds` |
| speakers | one per shot | |
| front-facing lip-sync | at most 40% of all parsed shots, silent ones included | `--max-lipsync-share 0.4`; `--require-lipsync` fails tables without labels |
| post-paywall payoff | marked payoff ends by 30 s | `Marks: POST-PAYWALL` or `post_paywall: true` in the file, or `--post-paywall` |

Exit code 0 is a pass, 1 is over budget or a mismatch, 2 means the input could not be checked. Fix every FAIL before any image or video
is generated, and read each WARN: it names what was **not** checked. Older tables without the new columns still work, with one change:
**a shot over 8 seconds now fails by default** (it used to be a warning). For an older board use, for example, `--max-shot-seconds 12`.
Tables inside code fences are skipped and a Markdown table needs its `|---|` row. Chinese dialogue is
not supported and stops with code 2. A complete passing example is in [scripts/fixtures/](scripts/fixtures/) (`ep010.md`,
`ep010-storyboard.md`).

**The check is mechanical; the review is editorial. Do both and report them separately.**

| The check proves | Only a reader can judge |
| --- | --- |
| a marked first paid episode has a payoff marker that ends by second 30 | whether that payoff answers the previous episode's question |
| every shot is at most 8 s | whether each shot stands on its own dramatically |
| one name per `Speaker` cell, labels present, `front` share within 40% | whether the picture really hides the mouth in an `off` shot |
| words fit the seconds | whether the lines are worth saying |

Never report a passing check as "the payoff works". Neither one shows that a story will sell.

## Licence

MIT and Apache-2.0 sources only. See [ATTRIBUTION.md](ATTRIBUTION.md) and [licenses/](licenses/).
