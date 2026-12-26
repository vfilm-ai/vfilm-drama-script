# storyboard: reference images, timed shots, first frames, Veo 3.1 prompts

> Adapted from zenstory-ai/drama-skills (MIT), oleo17/story-to-script-en (MIT) and eternityspring/shuohao-skills
> (Apache-2.0). See ../ATTRIBUTION.md.

The unit is the **single shot**: one continuous take, normally 2-5 seconds and by default at most 8, one main action. Spoken lines are
copied from the script word for word.

## 0. Production limits for AI video

| Limit | Value | Checked by |
| --- | --- | --- |
| Shot length | **at most 8 s** (default) | script |
| Standalone unit | the shot makes sense on its own | review |
| Action | **one subject, one action** per shot | review |
| Speaker | **at most one** per shot, at most two people talking in a scene | script (per shot) |
| Front-facing lip-sync | **at most 40%** of all shots in the table, silent ones included | script, from the `Lip-sync` column |
| Lock phrases | word for word for every visible character **and** location | review |
| Prop, wardrobe, injury | in the state ledger before and after each block | review |

8 seconds and 40% are this skill's production defaults, chosen so that one storyboard works across models. They are not limits of every
endpoint: as the next table shows, Seedance and Kling document longer clips. The check fails longer shots; for a deliberate long take on a
model that supports it, raise the limit with `--max-shot-seconds` and note why. The reason for the defaults is measured weakness: in a preprint benchmark of
automated short-drama pipelines ([DramaChain Bench](https://arxiv.org/abs/2609.00646)) audio-visual sync scored 1.49 out of 5, and
action consistency fell from 2.56 in single shots to 1.93 over an episode.

| Model | Documented clip length | Practical note |
| --- | --- | --- |
| Veo 3.1 | [4, 6 or 8 s](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/veo/3-1-generate); with reference images the only length is 8 s | render the next length up and trim; the Gemini API preview endpoint has been retired, see [Google AI Studio](https://aistudio.google.com/docs/video) |
| Seedance 2.0 | [4-15 s](https://docs.volcengine.com/docs/82379/2291680) | separate references for face and place |
| Kling 3.0 | [3-15 s](https://kling.ai/quickstart/klingai-video-3-model-user-guide) | name the speaker for each line; still one speaker per shot |

As documented in December 2026. Check the endpoint you will use; if it lacks a needed length, reference type or audio mode, mark the shot
`BLOCKED`. `Seconds` in the shot table is **edited** length; write a longer render length as `render 4 s, trim to 2.5 s` in the video prompt.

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

`Shot | Block | Seconds | Size | Function | Start -> action -> end | Camera | Speaker | Lip-sync | Spoken line | Refs`

```
| Shot | Block | Seconds | Size | Function | Start -> action -> end | Camera | Speaker | Lip-sync | Spoken line | Refs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | A | 3.5 | insert | payoff | seal by the registrar -> slides -> seal at Maya's hand | locked | REGISTRAR (O.S.) | off | Filing accepted. Maya Cole holds control. | @img-06 |
| 4 | A | 3 | MCU | action | Victor behind the chair -> grips it -> hand on chair | locked | VICTOR | front | That key was stolen. | @img-02 |
```

* **Seconds** is a plain number; the column adds up to the episode length. Average 3.5 seconds, about 17 shots per minute.
  Hook and last beat are shorter (2-2.5), the turn is longer (4 or more).
* **Block**: 4-8 shots sharing place and light. **Function**: hook, establish, action, reaction, reveal, transition or payoff.
  A shot without a function is cut. In a `POST-PAYWALL` episode the shot that answers the last free episode is a `payoff` and ends by second
  30. Repeat `> Marks: POST-PAYWALL` above the table.
* **Lip-sync** has exactly one of three values in every row:
  * `front`: the speaker's moving mouth is visible, from the front or three-quarter;
  * `off`: a line is heard but no moving mouth is seen (listener's face, back of the head, hands, prop, voice-over, phone);
  * `none`: nobody speaks.

  At most 40% are `front`, counted by shots, not seconds, over **all parsed shots** including silent ones: 6 of 17. An empty cell fails, and so
  does `front` or `off` without a spoken line, or `none` with one. A table with its own `Framing` column
  may write `MCU, lipsync:front` there instead. Tables without either are reported as not checked; `--require-lipsync` makes that a failure.
* **One speaker per shot.** `A & B`, `A / B`, `A, B`, `A + B` and `BOTH` fail; put notes in brackets: `ELENA (to MARCUS)`. `Dr. Smith, Jr.` counts as one. The line fits at 2.5 words per second and never needs more than 3.0. Split a long line at a natural
  break or play it over the listener's face; do not change the words.
* **An action happens once.** The next shot starts from its result. If a key was put down, it stays down.
* **One camera move at most.** Locked is the default and is required while an important line is spoken.

### 9:16 framing

* Medium close-up and close-up are the default. Stage two people in depth, one nearer the lens; no side-by-side profiles.
* Stack information vertically: face, hands, object. Sideways action reads poorly.
* Keep the lower quarter free for subtitles and app buttons. Hold a key prop beside the face to show both.
* Contracts, messages and signs are added in post. Never ask the model for readable text.
* A wide shot is a deliberate opening or closing choice.
* **Closing shot**: name its size and the reason. It shows the disclosed fact clearly: close-up or insert for a face, mark or
  document; one figure in a wide shot when the fact is who is standing there.

### High-risk shots: use the substitute

Choose the substitute in the shot table, before generating. It keeps the story fact and loses the difficult picture.

| Risky shot | Safe substitute |
| --- | --- |
| Fight choreography | three shots: the threat (fist closes) → the result (chair on the floor, cut lip) → a witness reacts |
| Crowd, wedding, board meeting | one or two people in the foreground, soft shapes behind, crowd in the sound |
| Overlapping dialogue, argument | one line per shot; the second voice starts `off` over the listener's face |
| Two people talking face to face in one take | speaker `front`, then the listener with the next line `off` |
| Handing over, signing, typing, opening a lock | before (hand near object) → after (object in the other hand, door open) |
| Three or more props handled | one prop per shot, the others out of frame |
| Transformation, magic, fire on a body | shadow, sound, changed mark, then the face of the person who sees it |
| Long walk and talk | a door opens → person already standing there; line `off` |
| Tears, slow emotional change | one visible act: puts the ring down, turns the photo over |
| Small print as evidence | an object with a distinctive shape or damage; text in post |
| Mirror, screen or window reflection | cut to the reflected thing itself |
| Embrace or kiss with moving faces | hands meet → still two-shot → what it changes. Adults only |

A substitute that loses the evidence is not a substitute: rewrite the beat. If the hardest shot fails after three attempts, use its
substitute (default).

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

Keep the prompt model-neutral: subject, action, place, light, line, exclusions. For Seedance or Kling keep the same text and lock phrases,
change only the syntax for references and speakers, and render one shot at a time even where multi-shot is offered.

## 5. Consistency across shots and episodes

* **Character lock phrase** and **location lock phrase**: one each per entity, 4-10 words, copied word for word. Example: `silver crescent
  scar under left collarbone`; `black marble table, brass lamp left, tall window right`. In DramaChain Bench, human raters scored scene
  consistency lowest of the four key-frame dimensions (2.42 of 5), so a location needs a real reference image as much as a face does.

* Identity, everyday look, recognition anchor and lock phrase come from the series bible and never change per episode.
* An outfit, wound or wet coat is a **state**, not a new character: same root image, new look entry, valid from the scene that
  causes it until the script shows it end.
* A location at another time of day is a variant with the same anchors and geometry.
* At the end of each block write the **state ledger**, one row per person, prop or place that is visible or changed:

  `After shot | Entity | Wardrobe | Injury, dirt, wet | Left hand | Right hand | Position | Prop, door, light state | Changed by shot`

  | After shot | Entity | Wardrobe | Injury, dirt, wet | Left hand | Right hand | Position | Prop, door, light state | Changed by shot |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | 11 | MAYA | grey uniform, badge torn off | none | empty | brass key | window side of table | - | 8 |
  | 11 | brass key | - | scorched on one side | - | - | Maya's right hand | scorched side up | 8 |
  | 11 | BOARDROOM | - | - | - | - | - | door closed, lamp on, head chair empty | 11 |

  Write "none" rather than leaving a cell out. The next shot starts from the last row. A change without a shot number is an error. The last
  ledger is headed `Carry to next episode`, and the next storyboard starts from it.

## 6. Check

Run `scripts/check-episode.mjs` on the spoken lines and the shot table. Add `--require-lipsync` for new storyboards.
It fails when speech does not fit, the total or shot count misses the budget, a line is missing or changed, a shot is over 8 seconds
or has two speakers, more than 40% of all parsed shots are `front`, a label contradicts its line, or a `POST-PAYWALL` episode has no
`payoff` marker ending by second 30.

It reads the table, not the picture or the story. A pass is mechanical. Review by eye: whether the payoff really answers the previous
episode's question, whether each shot stands on its own, two actions in one shot, actions repeated across a cut, results shown too early in a
first frame, missing or reworded lock phrases, ledger changes without a shot, props changing hands, and whether `off` shots really hide
the mouth.
