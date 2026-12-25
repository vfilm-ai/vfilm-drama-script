// Pure half of check-episode.mjs (no node: imports).
// Method and attribution: see check-episode.mjs and ../ATTRIBUTION.md.
export const RATES = Object.freeze({ normal: 2.5, fast: 3.0, script: 2.2 }); // words per second
export const TOLERANCE = 0.1; // shot total and script length may miss the target by 10%
export const SECONDS_PER_SHOT = Object.freeze({ min: 2.5, typical: 3.5, max: 5 });
export const DEFAULTS = Object.freeze({ maxShotSeconds: 8, maxLipSyncShare: 0.4, payoffWithinSeconds: 30 });
const SHOT_LENGTH = Object.freeze({ min: 2, max: 5 }); // outside this range is a warning, not a failure

export class InputError extends Error {}

// Latin letters with their accents, and digits; "don't" and "twenty-four" are one word each.
const WORD = /[\p{Script=Latin}\p{Nd}][\p{Script=Latin}\p{Nd}\p{M}]*(?:['’-][\p{Script=Latin}\p{Nd}][\p{Script=Latin}\p{Nd}\p{M}]*)*/gu;
const CJK = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/;
export const words = text => String(text).normalize('NFC').match(WORD) || [];
const round = value => Math.round(value * 100) / 100;
const show = value => Number(value.toFixed(3)); // for messages only; limits are compared unrounded
const EPSILON = 1e-9;

// Blanks out fenced code (``` or ~~~, as in CommonMark), so an example table or mark inside a fence is not read as data.
function withoutFences(text) {
  let fence = null;
  return text.split(/\r?\n/).map(line => {
    if (fence) {
      const end = line.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
      if (end && end[1][0] === fence[0] && end[1].length >= fence.length) fence = null;
      return '';
    }
    fence = line.match(/^ {0,3}(`{3,}(?!.*`)|~{3,})/)?.[1] ?? null;
    return fence ? '' : line;
  }).join('\n');
}

// YAML frontmatter, but only when it carries one of our own keys, so other leading "---" text is left alone.
const FRONTMATTER = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;
const PAID_KEY = /^(?:post_paywall|first_paid)[ \t]*:[ \t]*(.*)$/gim;
function splitFrontmatter(text) {
  const found = text.match(FRONTMATTER);
  const values = found ? [...found[1].matchAll(PAID_KEY)].map(item => item[1].replace(/\s+#.*$/, '').trim().replace(/^(["'])(.*)\1$/, '$2')) : [];
  return values.length ? { values, body: text.slice(found[0].length) } : { values, body: text };
}

const PAYOFF_LINE = /^[ \t]*(?:>[ \t]*)?\**POST-PAYWALL PAYOFF\**:\**[ \t]*(.*)$/i;
const MARKS = /^(?:[ \t]*>.*?)?[ \t]*\**Marks:\**[ \t]*([^|\r\n]*)/gim;

// "12", "12 s" or "0:12" in seconds; null when it is anything else.
function parseTime(text) {
  const found = text.trim().match(/^(?:(\d+):([0-5]\d)|(\d+(?:\.\d+)?))\s*(?:s|secs?|seconds?)?$/i);
  if (!found) return null;
  const value = found[3] === undefined ? Number(found[1]) * 60 + Number(found[2]) : Number(found[3]);
  return Number.isFinite(value) ? value : null;
}
// One time, or a range "8-12 s". The end counts, because that is when the payoff has landed.
function parsePayoffTime(text) {
  const parts = text.split(/[-–—]/).map(parseTime);
  if (parts.length > 2 || parts.includes(null) || parts[0] > parts.at(-1)) return null;
  return parts.at(-1);
}
const isPaidMark = entry => /^(?:POST-PAYWALL|FIRST-PAID)$/.test(entry.replace(/[*`]/g, '').trim().toUpperCase().replace(/[\s_-]+/g, '-'));

// Is this the first paid episode, and which "POST-PAYWALL PAYOFF: <seconds> s | <what is shown>" lines does it have?
export function parsePostPaywall(text) {
  const { values, body } = splitFrontmatter(text);
  const plain = withoutFences(body).replace(/<!--[\s\S]*?-->/g, '');
  for (const value of values) if (!/^(?:true|yes|false|no)$/i.test(value)) throw new InputError(`post_paywall / first_paid must be true or false, not "${value}".`);
  const payoffs = plain.split(/\r?\n/).map(line => line.match(PAYOFF_LINE)).filter(Boolean).map(([, value]) => {
    const [time, ...rest] = value.split('|').map(part => part.trim());
    return { raw: value.trim(), fact: /[\p{L}\p{N}]/u.test(rest.join(' ')), seconds: parsePayoffTime(time) };
  });
  const marked = values.some(value => /^(?:true|yes)$/i.test(value))
    || [...plain.matchAll(MARKS)].some(([, marks]) => marks.split(/[,;，；、]/).some(isPaidMark));
  return { marked: marked || payoffs.length > 0, payoffs };
}

// A ```spoken-lines block if the file has one (the write mode emits it), otherwise every non-empty line.
export function parseSpoken(text) {
  const block = text.match(/^```spoken-lines[ \t]*\r?\n([\s\S]*?)^```/m);
  const lines = (block ? block[1] : splitFrontmatter(text).body).split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (!lines.length) throw new InputError('No spoken lines found.');
  if (lines.some(line => CJK.test(line))) throw new InputError('Spoken lines contain Chinese, Japanese or Korean text. This check counts English words only.');
  if (!lines.some(line => words(line).length)) throw new InputError('No English words found in the spoken lines.');
  return lines;
}

function csvCells(line) {
  const cells = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (quoted && line[i + 1] === '"') { cell += '"'; i += 1; } else quoted = !quoted;
    } else if (char === ',' && !quoted) { cells.push(cell.trim()); cell = ''; } else cell += char;
  }
  return Object.assign([...cells, cell.trim()], { unclosed: quoted });
}
const tableCells = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(cell => cell.replace(/\\\|/g, '|').trim());

const COLUMNS = {
  seconds: /^(?:seconds?|secs?|s|duration)(?:\s*\(.*\))?$/i,
  speaker: /^speakers?$/i,
  purpose: /^function$/i,
  lipSync: /^lip[- ]?sync$/i,
  framing: /^framing$/i,
  spoken: /^(?:spoken(?: lines?)?|dialogue|line)$/i,
};
const SILENT = /^(?:|-+|—|–|none|silent|n\/a|no line)$/i;

// front: the speaker's moving mouth is visible. off: a line is heard but no mouth is seen. none: nobody speaks.
const LIP_SYNC = /^(?:front|off|none)$/i;
// The same label inside a Framing cell, e.g. "MCU, lipsync:front". The value runs up to a space, comma, semicolon, pipe or bracket.
const LIP_SYNC_TAG = /\blip[- ]?sync\s*:\s*([^\s,;|()[\]]*)/gi;
const plainCell = cell => cell.replace(/[*`]/g, '').trim();
const label = value => (LIP_SYNC.test(value) ? value.toLowerCase() : null);
const tagsIn = cell => [...plainCell(cell).matchAll(LIP_SYNC_TAG)].map(item => label(item[1]));
const oneLabel = labels => (new Set(labels).size === 1 ? labels[0] : null); // no tag, or tags that disagree: no label

// More than one voice in a Speaker cell. A note in brackets is not a speaker: "ELENA (to MARCUS and DAD)".
const SEVERAL = /[,/&+;|、，；／＆＋]|<br\s*\/?>|\band\b|^\W*(?:both|all|everyone)\W*$/i;
const SUFFIX = /,\s*(?:jr|sr|ii|iii)\b\.?(?=\s*(?:$|[,/&+;|*、，；／＆＋]|<br|and\b))/gi; // "Dr. Smith, Jr." is one person
const severalSpeakers = cell => SEVERAL.test(cell.replace(/\([^)]*\)|（[^）]*）/g, '').replace(SUFFIX, ''));

// The first Markdown table (or CSV) with a seconds column. All other columns are optional.
// A Markdown table needs its |---| row; tables inside code fences are examples and are skipped.
export function parseShots(text) {
  const lines = withoutFences(text).split('\n');
  const isDivider = cells => cells.every(cell => /^:?-+:?$/.test(cell));
  let undivided = false;
  let cellsOf;
  let columns;
  let start = -1;
  for (let i = 0; i < lines.length && start < 0; i += 1) {
    const isTable = lines[i].trim().startsWith('|');
    if (!isTable && !lines[i].includes(',')) continue;
    const read = isTable ? tableCells : csvCells;
    const header = read(lines[i]);
    const find = pattern => header.findIndex(cell => pattern.test(cell.replace(/[*`]/g, '').trim()));
    if (find(COLUMNS.seconds) < 0) continue;
    if (header.unclosed) throw new InputError(`Unclosed quote in the CSV header: ${lines[i].trim()}`);
    if (isTable && !(lines[i + 1]?.trim().startsWith('|') && isDivider(tableCells(lines[i + 1])))) { undivided = true; continue; }
    cellsOf = read;
    columns = { seconds: find(COLUMNS.seconds), speaker: find(COLUMNS.speaker), spoken: find(COLUMNS.spoken), purpose: find(COLUMNS.purpose), lipSync: find(COLUMNS.lipSync), framing: find(COLUMNS.framing), width: header.length, isTable };
    start = i + 1;
  }
  if (start < 0 && undivided) throw new InputError('The shot table has no |---| divider row under its header.');
  if (start < 0) throw new InputError('No shot table found: expected a Markdown table or CSV with a "Seconds" column, outside code fences.');

  const shots = [];
  for (const line of lines.slice(start)) {
    if (columns.isTable ? !line.trim().startsWith('|') : !line.trim()) break;
    const cells = cellsOf(line);
    if (cells.unclosed) throw new InputError(`Unclosed quote in CSV row: ${line.trim()}`);
    if (columns.isTable && isDivider(cells)) continue; // the |---| row
    if (/^total$/i.test(cells[0].replace(/[*_`:]/g, '').trim())) continue; // the footer, not a shot called "Total-1"
    if (cells.length !== columns.width) throw new InputError(`Shot row has ${cells.length} cells, expected ${columns.width}: ${line.trim()}`);
    const seconds = cells[columns.seconds].match(/^(\d+(?:\.\d+)?)\s*(?:s|sec|secs|seconds?)?$/i);
    if (!seconds || !Number.isFinite(Number(seconds[1])) || Number(seconds[1]) <= 0) throw new InputError(`Shot row has no valid seconds value: ${line.trim()}`);
    const optional = index => (index < 0 || SILENT.test(cells[index]) ? '' : cells[index]);
    shots.push({ id: cells[0] || String(shots.length + 1), seconds: Number(seconds[1]), speaker: optional(columns.speaker), spoken: optional(columns.spoken), purpose: optional(columns.purpose), cells });
  }
  if (!shots.length) throw new InputError('The shot table has no rows.');
  // Labels come from a Lip-sync column, or from lipsync: tags in a Framing column. A Framing column without any tag is an
  // ordinary one and says nothing about lip-sync.
  const tagged = columns.framing >= 0 && shots.some(shot => tagsIn(shot.cells[columns.framing]).length);
  const hasLipSync = columns.lipSync >= 0 || tagged;
  for (const shot of shots) {
    if (columns.lipSync >= 0) shot.lipSync = label(plainCell(shot.cells[columns.lipSync]));
    else shot.lipSync = tagged ? oneLabel(tagsIn(shot.cells[columns.framing])) : null;
    delete shot.cells;
  }
  return { shots, hasSpoken: columns.spoken >= 0, hasSpeaker: columns.speaker >= 0, hasPurpose: columns.purpose >= 0, hasLipSync };
}

// Scene text only: from the first scene heading up to END HOOK, without headings, fenced blocks or notes.
export function scriptWords(text) {
  const lines = withoutFences(splitFrontmatter(text).body).split('\n');
  const first = lines.findIndex(line => /^##\s+EP\d+-SC\d+/i.test(line));
  const last = lines.findIndex((line, i) => i > first && /^\W*END HOOK\b/i.test(line));
  return words(lines.slice(Math.max(first, 0), last < 0 ? undefined : last).filter(line => !/^\s*(?:#|>)/.test(line) && !PAYOFF_LINE.test(line)).join('\n')).length;
}

// The first paid episode must finish answering the last free episode's question within 30 s. The shot table is measured, so
// it decides when it has a Function column; a time written in the script is only a declaration and must agree with it.
const isPayoff = shot => shot.purpose.split(/[,/+&;]/).some(part => /^(?:(?:post-)?paywall[- ])?payoff$/i.test(plainCell(part)));
function postPaywallCheck(shots, hasPurpose, payoffs, limit) {
  const problems = [];
  const found = [];
  let clock = 0;
  const timed = shots.map(shot => ({ id: shot.id, payoff: isPayoff(shot), start: clock, end: clock += shot.seconds }));
  const measured = timed.filter(shot => shot.payoff);
  const inTime = value => value <= limit + EPSILON;
  if (hasPurpose) {
    if (!measured.length) problems.push('no shot has the Function "payoff"');
    else (inTime(measured[0].end) ? found : problems).push(`payoff shot ${measured[0].id} ends at ${show(measured[0].end)} s`);
  }
  for (const { raw, fact, seconds } of payoffs) {
    if (seconds === null || !fact) { problems.push(`cannot read "POST-PAYWALL PAYOFF: ${raw}", expected "<seconds> s | <what is shown>"`); continue; }
    (inTime(seconds) ? found : problems).push(`script payoff at ${show(seconds)} s`);
    if (measured.length) {
      // Later payoff shots are allowed, so the declared second may point at any of them that is in time.
      const agrees = measured.some((shot, i) => (i === 0 || inTime(shot.end)) && seconds >= shot.start - EPSILON && seconds <= shot.end + EPSILON);
      if (!agrees) problems.push(`script declares ${show(seconds)} s but payoff shot ${measured[0].id} runs ${show(measured[0].start)}-${show(measured[0].end)} s`);
    } else if (!hasPurpose && seconds > clock + EPSILON) problems.push(`script declares ${show(seconds)} s but the storyboard is only ${show(clock)} s long`);
  }
  if (!hasPurpose && !payoffs.length) problems.push('no payoff marker: tag a shot "payoff" in a Function column or add a POST-PAYWALL PAYOFF line');
  return { pass: !problems.length, detail: `${[...new Set(problems.length ? problems : found)].join('; ')} (limit ${limit} s)` };
}

export function checkEpisode({
  spoken, shots: table, script, seconds = 60, wordsPerSecond = RATES.normal, maxShotSeconds = DEFAULTS.maxShotSeconds,
  maxLipSyncShare = DEFAULTS.maxLipSyncShare, requireLipSync = false, postPaywall = false,
}) {
  if (!Number.isFinite(seconds) || seconds <= 0) throw new InputError('--seconds must be a positive number.');
  if (!(wordsPerSecond > 0 && wordsPerSecond <= RATES.fast)) throw new InputError(`--words-per-second must be above 0 and at most ${RATES.fast}.`);
  if (!Number.isFinite(maxShotSeconds) || maxShotSeconds <= 0) throw new InputError('--max-shot-seconds must be a positive number.');
  if (!(maxLipSyncShare >= 0 && maxLipSyncShare <= 1)) throw new InputError('--max-lipsync-share must be between 0 and 1, for example 0.4.');
  const lines = parseSpoken(spoken);
  const { shots, hasSpoken, hasSpeaker, hasPurpose, hasLipSync } = parseShots(table);
  const spokenWords = lines.flatMap(words);
  const shotSeconds = round(shots.reduce((sum, shot) => sum + shot.seconds, 0));
  const speech = { normal: spokenWords.length / RATES.normal, fast: spokenWords.length / RATES.fast, planned: spokenWords.length / wordsPerSecond };
  const wordCap = Math.floor(seconds * wordsPerSecond + 1e-9);
  const shotRange = [Math.ceil(seconds / SECONDS_PER_SHOT.max), Math.floor(seconds / SECONDS_PER_SHOT.min)];
  const secondsRange = [round(seconds * (1 - TOLERANCE)), round(seconds * (1 + TOLERANCE))];

  const checks = [];
  const warnings = [];
  const check = (name, pass, detail) => checks.push({ name, pass, detail });
  check('spoken words', spokenWords.length <= wordCap, `${spokenWords.length} of at most ${wordCap}`);
  check(`speech at ${wordsPerSecond} words/s fits the shots`, speech.planned <= shotSeconds, `${round(speech.planned)} s of speech in ${shotSeconds} s`);
  check('speech at 3.0 words/s fits the shots', speech.fast <= shotSeconds, `${round(speech.fast)} s of speech in ${shotSeconds} s`);
  check('shot total', shotSeconds >= secondsRange[0] && shotSeconds <= secondsRange[1], `${shotSeconds} s, allowed ${secondsRange.join('-')} s`);
  check('shot count', shots.length >= shotRange[0] && shots.length <= shotRange[1], `${shots.length}, allowed ${shotRange.join('-')}`);
  const long = shots.filter(shot => shot.seconds > maxShotSeconds).map(shot => `${shot.id} (${shot.seconds} s)`);
  check('shot length', !long.length, long.length ? `over ${maxShotSeconds} s: ${long.join(', ')}` : `all at most ${maxShotSeconds} s`);

  if (hasSpoken) {
    const tooFast = [];
    for (const shot of shots) {
      const count = words(shot.spoken).length;
      if (count / RATES.fast > shot.seconds) tooFast.push(`${shot.id} (${count} words in ${shot.seconds} s)`);
      else if (count / wordsPerSecond > shot.seconds) warnings.push(`shot ${shot.id}: ${count} words in ${shot.seconds} s only fits fast delivery`);
    }
    check('each line fits its shot at 3.0 words/s', !tooFast.length, tooFast.join('; ') || 'all fit');
    const normalize = list => list.map(word => word.toLowerCase().replaceAll('’', "'"));
    const expected = normalize(spokenWords);
    const actual = normalize(shots.flatMap(shot => words(shot.spoken)));
    const at = Array.from({ length: Math.max(expected.length, actual.length) }).findIndex((_, i) => expected[i] !== actual[i]);
    check('every spoken line is in the shot table, in order', at < 0, at < 0 ? 'match' : `word ${at + 1}: script "${expected[at] ?? '(end)'}", shots "${actual[at] ?? '(end)'}"`);
  } else warnings.push('the shot table has no spoken-line column, so lines were not checked shot by shot');

  if (hasSpeaker) {
    const crowded = shots.filter(shot => severalSpeakers(shot.speaker)).map(shot => shot.id);
    check('one speaker per shot', !crowded.length, crowded.length ? `more than one speaker in ${crowded.join(', ')}` : 'ok');
  } else warnings.push('the shot table has no Speaker column, so the one-speaker rule was not checked');

  let lipSync = null;
  if (hasLipSync) {
    const unlabelled = shots.filter(shot => !shot.lipSync).map(shot => shot.id);
    const muted = shots.filter(shot => shot.lipSync === 'none' && words(shot.spoken).length).map(shot => shot.id);
    const voiceless = hasSpoken ? shots.filter(shot => ['front', 'off'].includes(shot.lipSync) && !words(shot.spoken).length).map(shot => shot.id) : [];
    const problems = [
      ...(unlabelled.length ? [`not exactly one of front, off or none: ${unlabelled.join(', ')}`] : []),
      ...(muted.length ? [`"none" but has a spoken line: ${muted.join(', ')}`] : []),
      ...(voiceless.length ? [`"front" or "off" but no spoken line: ${voiceless.join(', ')}`] : []),
    ];
    check('lip-sync labels', !problems.length, problems.join('; ') || 'every shot labelled');
    const front = shots.filter(shot => shot.lipSync === 'front').length;
    lipSync = { front, shots: shots.length, share: round(front / shots.length) };
    check('front-facing lip-sync share', front / shots.length <= maxLipSyncShare + 1e-9, `${front} of ${shots.length} shots (${round(100 * front / shots.length)}%), at most ${round(100 * maxLipSyncShare)}%`);
  } else if (requireLipSync) check('lip-sync labels', false, 'the shot table has no Lip-sync column (front, off or none per shot)');
  else warnings.push('the shot table has no Lip-sync column, so the front-facing lip-sync share was not checked');

  const paid = [spoken, table, script].filter(text => text !== undefined).map(parsePostPaywall);
  const isPostPaywall = postPaywall || paid.some(item => item.marked);
  if (isPostPaywall) {
    const { pass, detail } = postPaywallCheck(shots, hasPurpose, paid.flatMap(item => item.payoffs), DEFAULTS.payoffWithinSeconds);
    check('post-paywall payoff', pass, detail);
    if (!hasPurpose) warnings.push('the shot table has no Function column, so the payoff time is only declared, not measured');
  }

  for (const shot of shots) if (shot.seconds < SHOT_LENGTH.min || shot.seconds > SHOT_LENGTH.max) warnings.push(`shot ${shot.id}: ${shot.seconds} s is outside ${SHOT_LENGTH.min}-${SHOT_LENGTH.max} s`);

  const result = {
    pass: checks.every(item => item.pass), targetSeconds: seconds,
    spokenLines: lines.length, spokenWords: spokenWords.length,
    speechSeconds: { at2_5: round(speech.normal), at3_0: round(speech.fast) },
    shots: shots.length, shotSeconds, lipSync, postPaywall: isPostPaywall, checks, warnings,
  };
  if (script !== undefined) {
    const target = Math.round(seconds * RATES.script);
    result.scriptWords = scriptWords(script);
    if (Math.abs(result.scriptWords - target) > target * TOLERANCE) warnings.push(`script text is ${result.scriptWords} words, target about ${target}`);
  }
  return result;
}

export function report(result) {
  return [
    `spoken lines:        ${result.spokenLines}`,
    `spoken words:        ${result.spokenWords}`,
    `speech at 2.5 w/s:   ${result.speechSeconds.at2_5} s`,
    `speech at 3.0 w/s:   ${result.speechSeconds.at3_0} s`,
    `shots:               ${result.shots}`,
    `shot total:          ${result.shotSeconds} s (target ${result.targetSeconds} s)`,
    ...(result.scriptWords === undefined ? [] : [`script words:        ${result.scriptWords}`]),
    '',
    ...result.checks.map(item => `${item.pass ? 'PASS' : 'FAIL'}  ${item.name}: ${item.detail}`),
    ...result.warnings.map(item => `WARN  ${item}`),
    '',
    `RESULT: ${result.pass ? 'PASS' : 'FAIL'}`,
  ].join('\n');
}
