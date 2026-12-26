# vfilm drama script

## Summary

`vfilm-drama-script` is an open-source [Agent Skill](https://agentskills.io), maintained by [vfilm](https://vfilm.ai), for researching, developing, writing and storyboarding vertical (9:16) AI short dramas for overseas English audiences. It packages a complete short-drama production method as a standard `SKILL.md` that coding agents such as Claude Code, Cursor and Codex can load, so AI filmmakers, vertical short-drama writers and studios can take an idea from market scan to episode scripts and shot-level video prompts in one consistent pipeline: `scout` → `options` → `pilot` → `develop` → `write` → `storyboard` → `check`.

`scout` turns trend data into a Topic Data Brief and 3-5 premise cards, `options` gives a 3-5 engine shortlist compared in detail, the full A-N + Custom catalog of story-engine presets, and a selection record pending creator confirmation, and `pilot` tests three episodes before a full season. `develop` produces the series bible, 60-episode season maps and paywall plans. `write` produces 60-second episode scripts with a local payoff and an action end-hook. `storyboard` produces timed shot tables with character and location lock phrases, first-frame prompts and video prompts for Veo, Seedance and Kling. `check-episode.mjs` is a dependency-free Node script that checks spoken-word budgets, speech timing, shot length, speakers, lip-sync share and post-paywall payoff without a model. The skill supports bilingual English and Chinese workflows, budgeting 2.5 spoken words per second in English and about 4 characters per second in Chinese, with the same structure in both languages.

## Pipeline

```
1 scout -> 2 options -> 3 pilot -> 4 develop -> write -> storyboard -> 5 check
 (data +    (pick an     (EP1-3 +    (bible +    (60 s      (shots +      (pass /
  premises)  engine)      gates)      season)     script)    prompts)      fail)
```

| Stage | What you get | Reference |
| --- | --- | --- |
| 1 `scout` | Topic Data Brief, paid-acquisition filter, Opportunity Score, 3-5 premise cards | [scout.md](references/scout.md#stage-1-scout) |
| 2 `options` | a 3-5 engine shortlist compared in detail, the full A-N + Custom catalog, and a selection record pending creator confirmation. Story-engine presets: hidden identity, wronged wife, fated mate, family revenge, AI-native thriller, rebirth, secret baby, mafia protector, pro comeback, gothic curse, survival game, fake-dating rom-com, courtroom expose, period intrigue | [scout.md](references/scout.md#stage-2-options) |
| 3 `pilot` | EP1-3, the G0-G5 gates, a silent blind-read, an ad-hook test plan, a greenlight record | [scout.md](references/scout.md#stage-3-pilot) |
| 4 `develop` | series bible, control-based villain ladder, information ledger, paywall plan, episode map | [develop.md](references/develop.md) |
| 4 `write` | one 60-second episode on an eight-step causal chain, spoken lines, dialogue pass log, review | [write.md](references/write.md) |
| 4 `storyboard` | reference images, shot table, first-frame and video prompts, safe substitutes, state ledger | [storyboard.md](references/storyboard.md) |
| 5 `check` | PASS or FAIL per rule | [check-episode.mjs](#check-an-episode) |

You can enter at any stage: with a bible in hand, go straight to `write`. The skill waits for your choice after `scout`, `options` and `pilot`.

It is not a hit predictor. Market figures carry a source and an evidence grade, and working defaults are labelled as defaults.

## Two languages

Overseas English (`en`) is the default track and budgets 2.5 spoken words per second; Chinese (`zh`) budgets about 4 characters per second. The structure is the same in both languages, and image and video prompts are always written in English. The bundled checker counts English words only.

## Install

With the [skills CLI](https://github.com/vercel-labs/skills):

```
npx skills add vfilm-ai/vfilm-drama-script
```

Or clone the repository into your agent's skills folder. For Claude Code, in a project:

```
git clone https://github.com/vfilm-ai/vfilm-drama-script.git .claude/skills/vfilm-drama-script
```

Use `~/.claude/skills/vfilm-drama-script` to install it for every Claude Code project. Other agents that read the Agent Skills format, such as Cursor and Codex, load it from their own skills folder (for example `.agents/skills/` or `.codex/skills/`); check your agent's documentation for the exact location. Keep `SKILL.md` at the root of the installed folder.

Then ask your agent, for example:

* "Use vfilm-drama-script to scout vertical drama topics for the US and give me premise cards."
* "Shortlist the best engine options for this premise: ..."
* "Write the 3-episode pilot, then run the check."
* "Storyboard episode 10."

## Check an episode

`scripts/check-episode.mjs` needs Node 20 or newer and has no dependencies.

```
# the bundled example: a first paid episode that passes every rule
node scripts/check-episode.mjs --spoken scripts/fixtures/ep010.md --shots scripts/fixtures/ep010-storyboard.md --script scripts/fixtures/ep010.md --require-lipsync

# your own episode, with every option at its default
node scripts/check-episode.mjs --spoken ep001.md --shots ep001-storyboard.md --script ep001.md --seconds 60 --words-per-second 2.5 --max-shot-seconds 8 --max-lipsync-share 0.4

# the first paid episode, when the file has no POST-PAYWALL mark
node scripts/check-episode.mjs --spoken ep010.md --shots ep010-storyboard.md --post-paywall --json

# an older storyboard with deliberate long takes
node scripts/check-episode.mjs --spoken ep001.md --shots old-storyboard.md --max-shot-seconds 12
```

**Changed: a shot over 8 seconds now fails by default.** Earlier versions only warned. 8 seconds is this skill's production default for AI video across models; raise it with `--max-shot-seconds` for older boards.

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

Exit code 0 is a pass, 1 is over budget or a mismatch, 2 means the input could not be checked. Tables without the newer columns still work; a WARN names what was not checked. Tables inside code fences are skipped, and a Markdown table needs its `|---|` row. The check is mechanical: it sees that a marked payoff ends by second 30, not whether it answers the story's question. Fix every FAIL before any image or video is generated.

Run the tests with `node --test` from the repository root.

## Repository layout

```
SKILL.md                     skill entry point: stages, rules, check usage
references/scout.md          scout, options and pilot stages
references/develop.md        develop mode
references/write.md          write mode
references/storyboard.md     storyboard mode
scripts/check-episode.mjs    command-line word and runtime check
scripts/check-episode-core.mjs  check logic used by the command line
scripts/check-episode.test.mjs  tests
scripts/fixtures/            example episodes used by the tests
ATTRIBUTION.md               sources, commits, copyrights and changes
NOTICE                       upstream Apache-2.0 NOTICE
LICENSE                      MIT licence for vfilm's original contributions
licenses/                    licence texts of the four upstream projects
```

## License

Licensed under MIT and Apache-2.0. See [LICENSE](LICENSE), [NOTICE](NOTICE), and [ATTRIBUTION.md](ATTRIBUTION.md).
