# develop: series bible and season map

> Adapted from zenstory-ai/drama-skills (MIT), 0xsline/short-drama (MIT), oleo17/story-to-script-en (MIT) and
> eternityspring/shuohao-skills (Apache-2.0). See ../ATTRIBUTION.md.

## Entry rules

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
6. **Villain ladder**: small, mid, big, hidden; each with motive, method and downfall.
7. **Season structure** and paywall plan (below).
8. **Episode map**, one row per episode, at most 35 words, so that a 60-episode map stays usable as context:
   `Ep | Title | Goal and opposition | Turn | End hook: the fact disclosed (+type) | Hand-off state | Marks`.

## Season structure for 60 episodes

| Phase | Share | Episodes | Job | Payoffs |
| --- | --- | --- | --- | --- |
| Opening | 15% | 1-9 | the lead's trouble, core relationships, at least three open questions | small, every 2-3 episodes |
| Climb | 30% | 10-27 | conflict spreads, small villain falls, mid villain moves, romance starts | medium, every 5-7 |
| Storm | 35% | 28-48 | secrets come out one at a time, lowest point (2-3 episodes at most), counter-attack | large, every 3-5 |
| Finale | 20% | 49-60 | final confrontation over 2-3 episodes, hidden villain, all questions answered | the largest, then 1-2 episodes to close |

Key (`FIRE`) episodes are 25-35% of the run. For a different run length, scale these ranges to the requested run length.

## Paywalls (when the creator wants them)

| Position in 60 episodes | Question left open |
| --- | --- |
| 8-12 | the strongest question of the free part |
| 18-25 | an identity or a reversal |
| 35-45 | the peak of the romance |
| 56-58 | the moment before the final confrontation |

* 5-7 paywalls in 50-60 episodes, 7-10 in 61-80, 10-13 above that. At least 5 episodes apart, at most 2 in the first 10.
  Place the ones beyond the four fixed positions in the climb and storm phases.
* Pay off the episode first, then cut on the last moment before the bigger answer.
* The next episode answers the question at once and opens a different one. Two paywalls in a row never use the same question.
* Source conflict: 0xsline gives both "10-15% of the run" and "5-7 for 50-60 episodes". The count is used here.

## End hooks

Types: suspense, reversal, emotion, information, crisis. Do not use one type three episodes in a row. Whatever the type, the
hook column names a **fact**: "the marriage certificate carries her stepsister's signature", not "a shadow falls over her".
The last episode closes the story and has no hook.

## Checks before handing over

* Every episode has a row; phase ranges, marks and paywall numbers agree with the map.
* Delete an episode in your head: if nothing later breaks, merge it.
* Hand-off states are physical facts ("she holds the forged ledger, he has locked the door").
* No scene action, dialogue or video prompts here.
