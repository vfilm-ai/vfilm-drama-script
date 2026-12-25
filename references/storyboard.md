# storyboard: reference images, timed shots, first frames, Veo 3.1 prompts

> Adapted from zenstory-ai/drama-skills (MIT), oleo17/story-to-script-en (MIT) and eternityspring/shuohao-skills
> (Apache-2.0). See ../ATTRIBUTION.md.

The unit is the **single shot**: one continuous take, 2-5 seconds, one main action. Spoken lines are copied from the script
word for word.

## 1. Reference-image lock

| Handle | Entity | Status | Purpose | Lock phrase | Do not change |
| --- | --- | --- | --- | --- | --- |
| @img-01 | ELENA, everyday look | PLAN | face and build | silver crescent scar under left collarbone | scar, hair length |

* **Status** is `PLAN` until a real file exists, then `REF` with its path. A written prompt is not an image.
* **One purpose per image**: face and build, outfit state, space, object, or style.
* **One root per character**: a full-body front view, everyday look, neutral pose, plain white background. A face portrait is
  derived from it as a separate image and does most of the work for likeness. Side or back views are added only when a shot
  needs them. Never put several views in one picture: with two people in frame, models read each view as another person.
* Locations are empty of people. Story props are alone in frame with a stated size. A new state is a new image from the root.
* A 60-second episode needs 6-10 new images. Everything else is reused or re-cropped.
* A shot with a recurring character and no `@img` handle will drift. Fix the table before generating.

## 2. Shot table

`Shot | Block | Seconds | Size | Function | Start -> action -> end | Camera | Speaker | Spoken line | Refs`

* **Seconds** is a plain number; the column adds up to the episode length. Average 3.5 seconds, about 17 shots per minute.
  Hook and last beat are shorter (2-2.5), the turn is longer (4 or more).
* **Block**: 4-8 shots sharing place and light. **Function**: hook, establish, action, reaction, reveal, transition or payoff.
  A shot without a function is cut.
* **One speaker per shot.** The line fits at 2.5 words per second and never needs more than 3.0. Split a long line at a natural
  break or play it over the listener's face; do not change the words.
* **An action happens once.** The next shot starts from its result. If a key was put down, it stays down.
* **One camera move at most.** Locked is the default and is required while an important line is spoken.

### 9:16 framing

* Medium close-up and close-up are the default. Stage two people in depth, one nearer the lens; no side-by-side profiles.
* Stack information vertically: face, hands, object. Sideways action reads poorly.
* A wide shot is a deliberate opening or closing choice.
* **Closing shot**: name its size and the reason. It shows the disclosed fact clearly: close-up or insert for a face, mark or
  document; one figure in a wide shot when the fact is who is standing there.

## 3. First-frame prompt

One English paragraph per shot, in this order:

1. 9:16, shot size, lens, camera height.
2. Room, fixed objects from left to right, depth layers.
3. Position of each person, body direction and head direction separately, hands and held objects, eyeline.
4. The expression visible at that instant.
5. Light source and direction, the shared style line, exclusions.

Only the starting state. If she reaches for the key during the shot, the key is still on the table. Copy the lock phrase of
everything visible, word for word; leave out what is not in frame. For the same setup as an earlier shot, derive the frame
from that one and describe only the change.

## 4. Veo 3.1 prompt

```
SHOT-004 | 3.5 s | start frame SHOT-004, @img-01 @img-05
Cinematography: medium close-up, eye level, locked camera, 50mm, shallow focus on her face.
Subject: a woman of 24 in an ivory lace gown, silver crescent scar under left collarbone.
Action: she lifts her chin and stops, eyes on the man in front of her.
Context: moonlit stone altar at night, torches behind her on the right.
Style and ambiance: <the same sentence in every shot>, 9:16 vertical.
Audio: low wind, torch crackle. The woman says: "Say it to my face." No music. No subtitles.
Avoid: on-screen text, extra people.
```

* Describe people by what is visible, not by name; the model does not know who Elena is. Names stay in the shot table.
* Generate from the first frame. Within a block, a shot that continues the same setup may start on the previous shot's last
  frame. Return to the root references at every new block, because chained frames accumulate drift.
* Copy style, light and lock phrases; do not paraphrase them.
* Clip lengths change between model versions. Check the vendor's current guide, generate the shortest clip that covers the
  shot and trim to the table. Test the hardest shot (face, hand and prop together) first.

## 5. Consistency across shots and episodes

* Identity, everyday look, recognition anchor and lock phrase come from the series bible and never change per episode.
* An outfit, wound or wet coat is a **state**, not a new character: same root image, new look entry, valid from the scene that
  causes it until the script shows it end.
* A location at another time of day is a variant with the same anchors and geometry.
* At the end of each block write the **continuity ledger**: outfit, wounds, wetness, held objects by hand, doors and lights,
  prop states, time. The last one is headed `Carry to next episode`, and the next storyboard starts from it.

## 6. Check

Run `scripts/check-episode.mjs` on the spoken lines and the shot table. It fails when speech does not fit, the total or shot
count misses the budget, a line is missing or changed, or a shot has two speakers. Then review by eye: actions repeated
across a cut, results shown too early in a first frame, missing lock phrases, props changing hands.
