// Pure half of check-episode.mjs (no node: imports).
// Method and attribution: see check-episode.mjs and ../ATTRIBUTION.md.
export const RATES = Object.freeze({ normal: 2.5, fast: 3.0, script: 2.2 }); // words per second
export const TOLERANCE = 0.1; // shot total and script length may miss the target by 10%
export const SECONDS_PER_SHOT = Object.freeze({ min: 2.5, typical: 3.5, max: 5 });
const SHOT_LENGTH = Object.freeze({ min: 2, max: 5 }); // outside this range is a warning, not a failure

export class InputError extends Error {}

const WORD = /[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g;
const CJK = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/;
export const words = text => String(text).match(WORD) || [];
const round = value => Math.round(value * 100) / 100;

// A ```spoken-lines block if the file has one (the write mode emits it), otherwise every non-empty line.
export function parseSpoken(text) {
  const block = text.match(/^```spoken-lines[ \t]*\r?\n([\s\S]*?)^```/m);
  const lines = (block ? block[1] : text).split(/\r?\n/).map(line => line.trim()).filter(Boolean);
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
  return [...cells, cell.trim()];
}
const tableCells = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(cell => cell.replace(/\\\|/g, '|').trim());

const COLUMNS = {
  seconds: /^(?:seconds?|secs?|s|duration)(?:\s*\(.*\))?$/i,
  speaker: /^speaker$/i,
  spoken: /^(?:spoken(?: lines?)?|dialogue|line)$/i,
};
const SILENT = /^(?:|-+|—|–|none|silent|n\/a|no line)$/i;

// The first Markdown table (or CSV) with a seconds column. Speaker and spoken-line columns are optional.
export function parseShots(text) {
  const lines = text.split(/\r?\n/);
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
    cellsOf = read;
    columns = { seconds: find(COLUMNS.seconds), speaker: find(COLUMNS.speaker), spoken: find(COLUMNS.spoken), width: header.length, isTable };
    start = i + 1;
  }
  if (start < 0) throw new InputError('No shot table found: expected a Markdown table or CSV with a "Seconds" column.');

  const shots = [];
  for (const line of lines.slice(start)) {
    if (columns.isTable ? !line.trim().startsWith('|') : !line.trim()) break;
    const cells = cellsOf(line);
    if (columns.isTable && cells.every(cell => /^:?-+:?$/.test(cell))) continue; // the |---| row
    if (/^[*_]*total\b/i.test(cells[0])) continue;
    if (cells.length !== columns.width) throw new InputError(`Shot row has ${cells.length} cells, expected ${columns.width}: ${line.trim()}`);
    const seconds = cells[columns.seconds].match(/^(\d+(?:\.\d+)?)\s*(?:s|sec|secs|seconds?)?$/i);
    if (!seconds || Number(seconds[1]) <= 0) throw new InputError(`Shot row has no valid seconds value: ${line.trim()}`);
    const optional = index => (index < 0 || SILENT.test(cells[index]) ? '' : cells[index]);
    shots.push({ id: cells[0] || String(shots.length + 1), seconds: Number(seconds[1]), speaker: optional(columns.speaker), spoken: optional(columns.spoken) });
  }
  if (!shots.length) throw new InputError('The shot table has no rows.');
  return { shots, hasSpoken: columns.spoken >= 0 };
}

// Scene text only: from the first scene heading up to END HOOK, without headings, fenced blocks or notes.
export function scriptWords(text) {
  const lines = text.replace(/^```[\s\S]*?^```/gm, '').split(/\r?\n/);
  const first = lines.findIndex(line => /^##\s+EP\d+-SC\d+/i.test(line));
  const last = lines.findIndex((line, i) => i > first && /^\W*END HOOK\b/i.test(line));
  return words(lines.slice(Math.max(first, 0), last < 0 ? undefined : last).filter(line => !/^\s*(?:#|>)/.test(line)).join('\n')).length;
}

export function checkEpisode({ spoken, shots: table, script, seconds = 60 }) {
  if (!Number.isFinite(seconds) || seconds <= 0) throw new InputError('--seconds must be a positive number.');
  const lines = parseSpoken(spoken);
  const { shots, hasSpoken } = parseShots(table);
  const spokenWords = lines.flatMap(words);
  const shotSeconds = round(shots.reduce((sum, shot) => sum + shot.seconds, 0));
  const speech = { normal: spokenWords.length / RATES.normal, fast: spokenWords.length / RATES.fast };
  const wordCap = Math.floor(seconds * RATES.normal + 1e-9);
  const shotRange = [Math.ceil(seconds / SECONDS_PER_SHOT.max), Math.floor(seconds / SECONDS_PER_SHOT.min)];
  const secondsRange = [round(seconds * (1 - TOLERANCE)), round(seconds * (1 + TOLERANCE))];

  const checks = [];
  const warnings = [];
  const check = (name, pass, detail) => checks.push({ name, pass, detail });
  check('spoken words', spokenWords.length <= wordCap, `${spokenWords.length} of at most ${wordCap}`);
  check('speech at 2.5 words/s fits the shots', speech.normal <= shotSeconds, `${round(speech.normal)} s of speech in ${shotSeconds} s`);
  check('speech at 3.0 words/s fits the shots', speech.fast <= shotSeconds, `${round(speech.fast)} s of speech in ${shotSeconds} s`);
  check('shot total', shotSeconds >= secondsRange[0] && shotSeconds <= secondsRange[1], `${shotSeconds} s, allowed ${secondsRange.join('-')} s`);
  check('shot count', shots.length >= shotRange[0] && shots.length <= shotRange[1], `${shots.length}, allowed ${shotRange.join('-')}`);

  if (hasSpoken) {
    const tooFast = [];
    for (const shot of shots) {
      const count = words(shot.spoken).length;
      if (count / RATES.fast > shot.seconds) tooFast.push(`${shot.id} (${count} words in ${shot.seconds} s)`);
      else if (count / RATES.normal > shot.seconds) warnings.push(`shot ${shot.id}: ${count} words in ${shot.seconds} s only fits fast delivery`);
    }
    check('each line fits its shot at 3.0 words/s', !tooFast.length, tooFast.join('; ') || 'all fit');
    const normalize = list => list.map(word => word.toLowerCase().replaceAll('’', "'"));
    const expected = normalize(spokenWords);
    const actual = normalize(shots.flatMap(shot => words(shot.spoken)));
    const at = Array.from({ length: Math.max(expected.length, actual.length) }).findIndex((_, i) => expected[i] !== actual[i]);
    check('every spoken line is in the shot table, in order', at < 0, at < 0 ? 'match' : `word ${at + 1}: script "${expected[at] ?? '(end)'}", shots "${actual[at] ?? '(end)'}"`);
    const crowded = shots.filter(shot => /[,/&+]|\band\b/i.test(shot.speaker.replace(/\([^)]*\)|（[^）]*）/g, ''))).map(shot => shot.id);
    check('one speaker per shot', !crowded.length, crowded.length ? `more than one speaker in ${crowded.join(', ')}` : 'ok');
  } else warnings.push('the shot table has no spoken-line column, so lines were not checked shot by shot');

  for (const shot of shots) if (shot.seconds < SHOT_LENGTH.min || shot.seconds > SHOT_LENGTH.max) warnings.push(`shot ${shot.id}: ${shot.seconds} s is outside ${SHOT_LENGTH.min}-${SHOT_LENGTH.max} s`);

  const result = {
    pass: checks.every(item => item.pass), targetSeconds: seconds,
    spokenLines: lines.length, spokenWords: spokenWords.length,
    speechSeconds: { at2_5: round(speech.normal), at3_0: round(speech.fast) },
    shots: shots.length, shotSeconds, checks, warnings,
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
