# Attribution and licences

The vfilm drama script skill adapts methods from four open-source projects. Every source is licensed under MIT or
Apache-2.0, and both allow commercial use. The complete licence texts are in [licenses/](licenses/); keep that folder and
this file with every copy.

| Source | Licence | What was adapted |
| --- | --- | --- |
| [oleo17/story-to-script-en](https://github.com/oleo17/story-to-script-en), commit `b1f5485` | [MIT](licenses/story-to-script-en-LICENSE.txt), Copyright (c) 2026 story-to-script contributors | English budgets (2.2 words per second of script, 2.5 spoken, 3.0 fast limit; 132 and 150 words for 60 seconds); dialogue pass and voice cards; shot density, blocks and shot functions; `@img` reference-image lock and image budget; one speaker per shot; 9:16 framing; Veo 3.1 prompt order; start-frame chaining; continuity ledger |
| [zenstory-ai/drama-skills](https://github.com/zenstory-ai/drama-skills), commit `8c2f51d` | [MIT](licenses/drama-skills-LICENSE.txt), Copyright (c) 2026 drama-skills contributors | develop / write / storyboard split; episode skeleton; "therefore / but" beats; reveal versus reversal; hand-off state; screenplay markers; review findings and severity; measuring a script with a script; shot-by-shot start, action, end and seconds; first-frame prompt order; planned versus real reference files; lock phrases |
| [0xsline/short-drama](https://github.com/0xsline/short-drama), commit `8979a42` | [MIT](licenses/short-drama-LICENSE.txt), Copyright (c) 2025 0xsline | season phases (15/30/35/20) and their jobs; paywall positions, count and spacing; five end-hook types and the "disclose half of a specific fact" hook; share of key episodes; four-layer villain ladder; five-dimension score |
| [eternityspring/shuohao-skills](https://github.com/eternityspring/shuohao-skills), commit `6b00bd6` (`novel-characters`, `character-refs`, `novel-art`, `novel-storyboard`) | [Apache-2.0](licenses/shuohao-skills-LICENSE.txt), Copyright 2026 烁皓, [NOTICE](licenses/shuohao-skills-NOTICE.txt) | identity card and everyday look; recognition anchor; clothing described from garment type down; one root image per character with separately derived views; location anchors and variants; 2-5 second shots; visible identity instead of names in video prompts; one camera move per shot |

## Changes

The methods were selected, merged, translated, condensed and rewritten for vfilm. The original file layouts, command
workflows and scripts are not included. `scripts/check-episode.mjs` is original code. Where the sources disagree, the choice
made here is recorded in the reference files. This is not an endorsement by the original authors.

The upstream NOTICE is kept word for word. It mentions a sample story that is not part of this folder.
