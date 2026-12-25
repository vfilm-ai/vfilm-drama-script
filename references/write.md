# write: one vertical episode

> Adapted from oleo17/story-to-script-en (MIT), zenstory-ai/drama-skills (MIT) and 0xsline/short-drama (MIT).
> See ../ATTRIBUTION.md.

## 1. Budget (English)

| Length | Scene text (2.2 words/s) | Spoken cap (2.5 words/s) | Shots (3.5 s average) |
| --- | --- | --- | --- |
| 60 s | about 132 words | 150 words | about 17 |
| 90 s | about 198 words | 225 words | about 26 |
| 120 s | about 264 words | 300 words | about 34 |

* Scene text means action lines plus dialogue. The spoken cap is a ceiling, not a goal: vertical drama is 55-70% dialogue,
  so a 60-second episode normally speaks 75-95 words.
* 3.0 words per second is the fast-delivery limit. It is checked, never planned on.
* Over budget: cut repeated lines, then turn a line into a look, then cut a whole beat.
* Chinese: about 4 characters per second, so at most 240 characters in 60 seconds, normally 120-160.

## 2. Skeleton

```
OPENING HOOK  first 3 seconds, legible with the sound off
want          meets opposition straight away
leverage      the opponent answers with something real, not with volume
turn          a planted fact ruins a plan, an excuse or an advantage; give it more time than the lines around it
payoff        one visible result the audience wanted
END HOOK      one specific new fact that opens an urgent question
```

* Open on the previous hand-off state. No recap. One or two locations for 60 seconds.
* A reveal makes a hidden fact known; a reversal means someone can no longer do what they planned.
* **End hook test**: finish the sentence "the audience now knows that ...". If it can only be finished with a mood, rewrite.
* `PAYWALL` episode: pay off this episode, then cut on the last moment before the bigger answer.

## 3. Format

```
# EP003 Title
> Runtime target: 60 s | Previously: ... | Marks: ...
## EP003-SC001 INT. LOCATION - NIGHT
Action line, present tense, visible things only.
CHARACTER (short cue): line
[VO] CHARACTER: line      [SFX] sound      [ON-SCREEN TEXT] text      [CONTINUITY] a state already shown
END HOOK: fact, type, question it opens
PAYWALL BEAT: ... (only when marked)
```

Chinese uses the same structure: `## EP003-SC001 内 · 地点 · 夜`, `角色（提示）：台词`, markers `[VO] [OS] [SFX] [画面文字] [连续性]`.

## 4. Two dialogue passes

**Pass 1, remove filler.** Delete emotional filler questions, named feelings, facts both speakers know, and repeats.

| Filler | Instead |
| --- | --- |
| "How could you do this to me?" | "You signed it Tuesday." |
| "Why are you doing this?" | she takes the ring off and sets it on the altar |
| "What do you mean?" | silence, or the next fact |

A question stays only if it demands a fact ("Who signed it?"), forces a choice ("Her or the pack?") or carries a threat.

**Pass 2, separate the voices.** Cover the names. If two characters could swap lines, rewrite from their voice cards:
verbosity, register, directness, self-disclosure, interruption, forbidden words, signature move. Put the operative word
first, one idea per line, normally 8 words or fewer. Then read it aloud at 2.5 words per second.

## 5. Spoken lines

End the script with a code block marked `spoken-lines`: every voiced word, one line per row, in order, without names, cues or
sound effects. `scripts/check-episode.mjs` reads this block.

## 6. Review

Write findings as `Blocker | Major | Minor: location, evidence, effect, fix`, in the order in which problems do damage:

1. budget; 2. cause and effect, reversal, facts against the bible; 3. hook and end hook; 4. continuity with the hand-off
state; 5. dialogue; 6. format.

* **Blocker**: cannot be delivered (over the spoken cap, contradicts the bible, no end hook). **Major**: hurts understanding or
  continuity. **Minor**: taste or polish. Taste alone never blocks a script.
* Fix every Blocker and Major with the smallest change that works, and keep the strong lines around it.
* Then score pace, payoff, dialogue, format and continuity out of 10. Below 35 of 50: rewrite the weakest dimension.
