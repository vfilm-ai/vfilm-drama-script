# write: one vertical episode

> Adapted from oleo17/story-to-script-en (MIT), zenstory-ai/drama-skills (MIT) and 0xsline/short-drama (MIT).
> See ../ATTRIBUTION.md.

## 1. Budget (English)

| Length | Scene text (2.2 words/s) | Spoken cap (2.5 words/s) | Shots (3.5 s average) |
| --- | --- | --- | --- |
| 60 s | about 132 words | 150 words | about 17 |
| 90 s | about 198 words | 225 words | about 26 |
| 120 s | about 264 words | 300 words | about 34 |

* **Hard budget: 2.5 spoken words per second.** In 60 seconds, 132 spoken words already fill 53 seconds and 150 fill all 60. Plan at
  most 132 spoken words, so that reactions and evidence have room; above 150 the check fails.
* Normal for a 60-second episode is 75-95 spoken words; an AI episode with much visual evidence may speak less.
* Do not mix up the two columns. Scene text means action lines plus dialogue. It has its own target of 132 words at 2.2 words per
  second, and the spoken words are part of it.
* 3.0 words per second is the fast-delivery limit. It is checked, never planned on.
* Over budget: cut repeated lines, then turn a line into a look, then cut a whole beat.
* Chinese: about 4 characters per second, so at most 240 characters in 60 seconds, normally 120-160.

## 2. The eight-step causal chain

Fill this in before writing a line. Each step happens **because of** the one before. The steps are not eight shots or fixed seconds:
two may share a shot, and the turn gets more time than the lines around it.

| # | Step | Answer this | Visible proof |
| --- | --- | --- | --- |
| 1 | **Visible Conflict** (opening hook, first 3 s) | what is being taken, right now? | person + action + loss, readable with the sound off |
| 2 | **Emotional Alignment** | why are we on the lead's side? | a goal, and a price for walking away |
| 3 | **Antagonist Pressure** | what does the opponent control? | a real permission, record or person; not volume |
| 4 | **Information Asymmetry** | who knows, or wrongly believes, what? | one row of the information ledger |
| 5 | **Leverage Reversal** (turn) | which planted fact ruins a plan? | someone can no longer do what they intended |
| 6 | **Local Payoff** | which promise of this episode is kept? | injustice seen → lead acts → situation changes → someone reacts |
| 7 | **New Fact Reveal** | what new fact now costs someone something? | an object, a mark, a person; it does not cancel step 6 |
| 8 | **Urgent Next-Ep Question** (end hook) | which action has started and is one step from done? | hand, door, document or person in motion |

* Open on the previous hand-off state, no recap. The previous episode's question is answered within 30 seconds. One or two locations
  for 60 seconds.
* A reveal makes a hidden fact known; a reversal means someone can no longer do what they planned.
* The lead makes at least one active choice.

### End hook: an action in progress

Cut **after the action has started and before it is complete**, on something the next episode's first shot can continue.

| Banned | Instead |
| --- | --- |
| her eyes widen; a tear; a dark look | her thumb is sliding the cover sheet off the signature: an R, an E |
| "You have no idea what's coming." | he has dialled; her phone, on his desk, lights up |
| a sudden gunshot, crash or stranger with no set-up | the witness we saw in EP2 is pushing the door open |
| cutting an ordinary sentence in half | the name is being read out, and the reader stops because it is their own |

* A face may show the reaction, but the hook is the action or the fact.
* **Test 1**: finish "the audience now knows that ...". Only a mood fits: rewrite.
* **Test 2**: finish "the next shot will show whether ...". Nothing concrete fits: rewrite.

### No cliffhanger without a local payoff

An episode that only opens questions is a **Blocker**. Step 6 must be on screen **before** step 8, and it must be a result, not a promise
of one. If there is no room for both, cut the hook down and keep the payoff. The last episode has no end hook.

### Around the paywall

| Mark | Episode | Rule |
| --- | --- | --- |
| `PAYWALL` | last free episode | keep this episode's promise, then cut on the action one step before the bigger answer |
| `POST-PAYWALL` | first paid episode | show the result of that action **within the first 30 seconds**, then open a bigger question |

## 3. Format

```
# EP010 Title
> Runtime target: 60 s | Previously: ... | Marks: FIRE, POST-PAYWALL
> POST-PAYWALL PAYOFF: 9 s | EP009-Q1 | the registrar stamps the filing and hands Maya the seal
## EP010-SC001 INT. LOCATION - NIGHT
Action line, present tense, visible things only.
CHARACTER (short cue): line
[VO] CHARACTER: line      [SFX] sound      [ON-SCREEN TEXT] text      [CONTINUITY] a state already shown
END HOOK: new fact (type) | action in progress | question it opens
PAYWALL BEAT: ... (only when marked)
```

The header above is for a first paid episode. Its two extra marks let `check-episode.mjs` test the 30-second rule:

* **Mark it** with `POST-PAYWALL` (or `FIRST-PAID`) in `Marks:`, or with frontmatter `post_paywall: true` at the top of the file. The flag
  `--post-paywall` does the same without editing the file. `PAYWALL` alone does not trigger the check.
* **Declare the payoff** on one line: `POST-PAYWALL PAYOFF: <second at which it is complete> | <question ID> | <what the viewer sees>`.
  `9 s`, `0:09` and `6-9 s` (start, then end) are accepted; the question ID is optional, the visible result is not.
* **Prove it** in the storyboard: the shot that shows the result has the Function `payoff` and ends by second 30. The declared second must
  fall inside that shot; if the two disagree the check fails and prints both. Without a `Function` column only the declaration is checked.
* `Marks:` entries are separated by commas and matched whole: `POST-PAYWALL-TEASER` is not a mark.
* An episode after a second wall or another purchase push may carry the same marks. Leave them out of every other episode.

The check sees that a payoff is marked and on time. Whether it truly answers the question is an editorial judgement: make it
in the review.

Chinese uses the same structure: `## EP010-SC001 内 · 地点 · 夜`, `角色（提示）：台词`, markers `[VO] [OS] [SFX] [画面文字] [连续性]`.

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
first, one idea per line, normally 8 words or fewer. Each line attacks, hides, demands, reveals or refuses; if it does none, cut it. One
line per episode should work alone as a clip title. Then read it aloud at 2.5 words per second.

## 5. Spoken lines

End the script with a code block marked `spoken-lines`: every voiced word, one line per row, in order, without names, cues or
sound effects. `scripts/check-episode.mjs` reads this block.

## 6. Review

Write findings as `Blocker | Major | Minor: location, evidence, effect, fix`, in the order in which problems do damage:

1. budget; 2. the eight steps, facts against the bible and the information ledger; 3. opening, local payoff, end hook, 30-second payoff; 4. continuity with the hand-off
state; 5. dialogue; 6. format.

* **Blocker**: cannot be delivered (over the spoken cap, contradicts the bible, no local payoff, no end hook except in the last
  episode, a first paid episode without an answer by 0:30). **Major**: hurts understanding or
  continuity. **Minor**: taste or polish. Taste alone never blocks a script.
* Fix every Blocker and Major with the smallest change that works, and keep the strong lines around it.
* Then score pace, payoff, dialogue, format and continuity out of 10. Below 35 of 50: rewrite the weakest dimension.
