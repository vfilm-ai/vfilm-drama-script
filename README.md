# vfilm drama script

## Summary

`vfilm-drama-script` is an open-source Agent Skill, maintained by [vfilm](https://vfilm.ai), for developing, writing and storyboarding vertical (9:16) AI short dramas. It packages a complete short-drama production method as a standard `SKILL.md` that coding agents such as Claude Code, Cursor and Codex can load, so AI filmmakers, vertical short-drama writers and studios can take a premise from series planning to episode scripts and shot-level video prompts in one consistent pipeline: `develop` → `write` → `storyboard` → deterministic validation with `check-episode.mjs`.

`develop` produces the series bible, 60-episode season maps and paywall plans. `write` produces 60-second episode scripts with an information end-hook. `storyboard` produces timed shot tables with character and location lock phrases, first-frame prompts and Veo 3.1 video prompts. `check-episode.mjs` is a dependency-free Node script that checks spoken-word budgets, speech timing and shot totals without a model. The skill supports bilingual English and Chinese workflows, budgeting 2.5 spoken words per second in English and about 4 characters per second in Chinese, with the same structure in both languages.

An [Agent Skill](https://agentskills.io) for developing, writing and storyboarding vertical (9:16) AI short dramas in English or Chinese.

One pipeline, three modes that feed each other, and a deterministic check at the end:

```
develop  ->  write  ->  storyboard  ->  check-episode.mjs
(bible + season map)  (episode script)  (shots + prompts)  (pass / fail)
```

| Mode | Input | Output | Reference |
| --- | --- | --- | --- |
| `develop` | premise, genre, episode count | brief, character and location bible, villain ladder, season structure, paywall plan, episode map | [references/develop.md](references/develop.md) |
| `write` | the saved bible plus an episode number | one 60-second episode, spoken lines, dialogue pass log, review | [references/write.md](references/write.md) |
| `storyboard` | the saved script for an episode | reference images, shot table, first-frame prompts, Veo 3.1 prompts, continuity ledger | [references/storyboard.md](references/storyboard.md) |

## Two languages

`en` budgets 2.5 spoken words per second; `zh` budgets about 4 characters per second. The structure is the same in both languages, and image and video prompts are always written in English. The bundled checker counts English words only.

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

Then ask your agent to develop a series, write an episode or storyboard one, for example: "Use vfilm-drama-script to develop a 60-episode vertical drama about ..."

## Check an episode

`scripts/check-episode.mjs` needs Node 20 or newer and has no dependencies.

```
node scripts/check-episode.mjs --spoken ep001.md --shots ep001-storyboard.md --script ep001.md --seconds 60
```

* `--spoken`: a plain text file with one spoken line per row, or a write-mode script (its `spoken-lines` block is used).
* `--shots`: Markdown or CSV with a `Seconds` column. With a `Spoken line` column each line is also checked against its shot, and with a `Speaker` column so is the one-speaker rule.
* `--script` (optional) compares the scene text with the 2.2 words per second target. `--seconds` sets the target length (default 60). `--json` prints JSON.

Exit code 0 is a pass, 1 is over budget or a mismatch, 2 means the input could not be checked. Fix every FAIL before any image or video is generated.

## Repository layout

```
SKILL.md                     skill entry point: modes, rules, check usage
references/develop.md        develop mode
references/write.md          write mode
references/storyboard.md     storyboard mode
scripts/check-episode.mjs    command-line word and runtime check
scripts/check-episode-core.mjs  check logic used by the command line
ATTRIBUTION.md               sources, commits, copyrights and changes
NOTICE                       upstream Apache-2.0 NOTICE
LICENSE                      MIT licence for vfilm's original contributions
licenses/                    licence texts of the four upstream projects
```

## License and attribution

Licensed under MIT and Apache-2.0. See [LICENSE](LICENSE), [NOTICE](NOTICE), and [ATTRIBUTION.md](ATTRIBUTION.md).
