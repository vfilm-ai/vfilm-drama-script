---
name: vfilm-drama-script
description: Develop, write and storyboard vertical (9:16) AI short dramas in English or Chinese. Use for series bibles, 60-episode season maps and paywall plans (develop), 60-second episode scripts with a word budget, dialogue passes and an information end hook (write), and timed shot tables with reference images, first-frame prompts and Veo 3.1 prompts (storyboard). Includes a deterministic word and runtime check.
license: MIT AND Apache-2.0
---

<!--
  vfilm drama script skill. Adapted from oleo17/story-to-script-en (MIT), zenstory-ai/drama-skills (MIT),
  0xsline/short-drama (MIT) and eternityspring/shuohao-skills (Apache-2.0). Sources, changes and notices: ATTRIBUTION.md.
-->

# vfilm drama script

One pipeline for vertical short dramas, with three modes that feed each other.

```
develop  ->  write  ->  storyboard  ->  check-episode.mjs
(bible + season map)  (episode script)  (shots + prompts)  (pass / fail)
```

| Mode | Input | Output | Reference |
| --- | --- | --- | --- |
| `develop` | premise, genre, episode count | brief, character and location bible, villain ladder, season structure, paywall plan, episode map | [references/develop.md](references/develop.md) |
| `write` | the saved bible plus an episode number | one 60-second episode, spoken lines, dialogue pass log, review | [references/write.md](references/write.md) |
| `storyboard` | the saved script for an episode | reference images, shot table, first-frame prompts, Veo 3.1 prompts, continuity ledger | [references/storyboard.md](references/storyboard.md) |

## Rules for every mode

1. **Budget before craft.** Set words, shots and seconds first and write inside them. If it does not fit, cut material;
   do not plan on faster delivery.
2. **"Therefore" or "but", never "and then".** Every beat visibly changes a position, knowledge or a relationship.
3. **Write what can be recorded.** Feelings appear as behaviour, objects and choices.
4. **End on information.** The last beat discloses one specific new fact that opens an urgent question. A change of light,
   music or expression is not a hook by itself.
5. **Lock identity once.** Each character has a recognition anchor and a lock phrase, repeated word for word in every image
   prompt.
6. **Do not invent facts.** What the bible and notes leave undecided is marked OPEN.
7. **Two languages.** `en` budgets 2.5 spoken words per second, `zh` about 4 characters per second. The structure is the
   same; image and video prompts are always English.
8. Brand copy: **vfilm** is always lowercase.

## Check every English episode

A model cannot count its own words reliably, so its counts are estimates. Run the check (Node 20+, no dependencies):

```
node scripts/check-episode.mjs --spoken ep001.md --shots ep001-storyboard.md --script ep001.md --seconds 60
```

* `--spoken`: a plain text file with one spoken line per row, or a write-mode script (its `spoken-lines` block is used).
* `--shots`: Markdown or CSV with a `Seconds` column. With a `Spoken line` column each line is also checked against its
  shot, and with a `Speaker` column so is the one-speaker rule.
* `--script` (optional) compares the scene text with the 2.2 words per second target. `--json` prints JSON.

It reports spoken lines, spoken words, speech time at 2.5 and 3.0 words per second, shot count and shot total.
Exit code 0 is a pass, 1 is over budget or a mismatch, 2 means the input could not be checked. Fix every FAIL before any
image or video is generated. Chinese dialogue is not supported and stops with code 2.

## Licence

MIT and Apache-2.0 sources only. See [ATTRIBUTION.md](ATTRIBUTION.md) and [licenses/](licenses/).
