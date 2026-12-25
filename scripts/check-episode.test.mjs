// Run from the repository root: node --test
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkEpisode, InputError, parsePostPaywall, parseShots, scriptWords, words } from './check-episode.mjs';

const CLI = fileURLToPath(new URL('./check-episode.mjs', import.meta.url));
const fixture = name => fileURLToPath(new URL(`./fixtures/${name}`, import.meta.url));
const read = name => fs.readFileSync(fixture(name), 'utf8');
const run = (...args) => spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });
const files = name => ['--spoken', fixture(`${name}.md`), '--shots', fixture(`${name}-storyboard.md`), '--script', fixture(`${name}.md`)];
const check = (result, name) => result.checks.find(item => item.name === name);
const failed = result => result.checks.filter(item => !item.pass).map(item => item.name);

// 15 shots of 4 s. `edit` changes one shot; `columns` picks the table layout.
const ALL = ['Shot', 'Seconds', 'Function', 'Speaker', 'Lip-sync', 'Spoken line'];
function episode({ edit = {}, columns = ALL, head = '' } = {}) {
  const rows = Array.from({ length: 15 }, (_, i) => ({
    Shot: i + 1, Seconds: 4, Function: 'action', Speaker: i < 6 ? 'ELENA' : '-', 'Lip-sync': i < 6 ? 'front' : 'none', 'Spoken line': i < 6 ? 'Give me the key.' : '-', ...edit[i + 1],
  }));
  const line = cells => `| ${cells.join(' | ')} |`;
  return {
    spoken: rows.map(row => row['Spoken line']).filter(text => text !== '-').join('\n'),
    shots: [head, line(columns), line(columns.map(() => '---')), ...rows.map(row => line(columns.map(name => row[name])))].join('\n'),
  };
}
const talking = { Speaker: 'ELENA', 'Lip-sync': 'front', 'Spoken line': 'Give me the key.' };
const without = (...names) => ALL.filter(name => !names.includes(name));

test('the generated base episode passes every check', () => {
  const result = checkEpisode(episode());
  assert.deepEqual(failed(result), []);
  assert.deepEqual(result.warnings, []);
});

// ---- backward compatibility

test('legacy script and storyboard still pass, with every original check', () => {
  const output = run(...files('legacy-ep003'), '--seconds', '60', '--json');
  assert.equal(output.status, 0, output.stdout + output.stderr);
  const result = JSON.parse(output.stdout);
  assert.deepEqual([result.targetSeconds, result.spokenLines, result.spokenWords, result.shots, result.shotSeconds, result.scriptWords], [60, 8, 35, 16, 58, 114]);
  assert.deepEqual(result.speechSeconds, { at2_5: 14, at3_0: 11.67 });
  for (const name of ['spoken words', 'speech at 2.5 words/s fits the shots', 'speech at 3.0 words/s fits the shots', 'shot total', 'shot count',
    'each line fits its shot at 3.0 words/s', 'every spoken line is in the shot table, in order', 'one speaker per shot']) assert.equal(check(result, name)?.pass, true, name);
  assert.equal(result.postPaywall, false, 'a PAYWALL mark is not a POST-PAYWALL mark');
  assert.equal(result.lipSync, null);
  assert.match(result.warnings.join('\n'), /no Lip-sync column/);
});

test('minimal legacy inputs: plain spoken lines with a Seconds-only table or a CSV', () => {
  const { spoken } = episode();
  assert.equal(checkEpisode({ spoken, shots: episode({ columns: ['Shot', 'Seconds'] }).shots }).pass, true);
  const csv = ['Shot,Seconds,Speaker,Spoken line', ...Array.from({ length: 15 }, (_, i) => `${i + 1},4s,${i < 6 ? 'ELENA,"Give me the key."' : ','}`)].join('\n');
  const result = checkEpisode({ spoken, shots: csv });
  assert.deepEqual(failed(result), []);
});

test('an ordinary Framing column is not read as lip-sync data', () => {
  const { spoken, shots } = episode({ columns: without('Lip-sync') });
  const result = checkEpisode({ spoken, shots: shots.replace('Function', 'Framing').replaceAll('action', 'front two-shot') });
  assert.equal(result.pass, true);
  assert.equal(result.lipSync, null);
});

test('original failures and exit codes are unchanged', () => {
  assert.equal(run().status, 2);
  assert.equal(run('--spoken', 'missing.md', '--shots', 'missing.md').status, 2);
  assert.equal(run(...files('legacy-ep003'), '--unknown').status, 2);
  assert.equal(run(...files('legacy-ep003'), '--seconds', '30').status, 1);
  assert.throws(() => checkEpisode({ ...episode(), spoken: '把钥匙给我' }), InputError);
  assert.deepEqual(failed(checkEpisode({ ...episode(), spoken: 'Give me the door.\n'.repeat(6) })), ['every spoken line is in the shot table, in order']);
});

// ---- full-featured fixture

test('new full-featured fixture passes all rules with strict flags and no warnings', () => {
  const output = run(...files('ep010'), '--require-lipsync', '--post-paywall', '--json');
  assert.equal(output.status, 0, output.stdout + output.stderr);
  const result = JSON.parse(output.stdout);
  assert.deepEqual(result.warnings, []);
  assert.deepEqual(result.lipSync, { front: 5, shots: 17, share: 0.29 });
  for (const name of ['shot length', 'one speaker per shot', 'lip-sync labels', 'front-facing lip-sync share', 'post-paywall payoff']) assert.equal(check(result, name)?.pass, true, name);
  assert.match(run(...files('ep010')).stdout, /PASS {2}post-paywall payoff: /);
});

// ---- shot length

test('shot length: 8 s passes, more fails, and the limit is configurable', () => {
  assert.equal(checkEpisode(episode({ edit: { 9: { Seconds: 8 } } })).pass, true);
  const long = episode({ edit: { 9: { Seconds: 8.5 } } });
  const result = checkEpisode(long);
  assert.deepEqual(failed(result), ['shot length']);
  assert.match(check(result, 'shot length').detail, /9 \(8\.5 s\)/);
  assert.equal(checkEpisode({ ...long, maxShotSeconds: 10 }).pass, true);
  assert.equal(run(...files('ep010'), '--max-shot-seconds', '3.5').status, 1);
});

// ---- one speaker per shot

test('several speakers in one cell fail, in every common notation', () => {
  for (const cell of ['A & B', 'A / B', 'A, B', 'A + B', 'A and B', 'A; B', 'A \\| B', 'A<br>B', 'A、B', 'A（低声）／B', 'ELENA (V.O.) & MARCUS', 'Both', 'ALL']) {
    assert.deepEqual(failed(checkEpisode(episode({ edit: { 2: { Speaker: cell } } }))), ['one speaker per shot'], cell);
  }
});

test('one speaker with a note, a joined name or no speaker passes', () => {
  for (const cell of ['ELENA (V.O.)', 'ELENA (to MARCUS and DAD)', 'ANDERSON', 'MAN WITH SCAR', '**ELENA**', 'none', 'n/a', '-']) {
    assert.equal(checkEpisode(episode({ edit: { 2: { Speaker: cell } } })).pass, true, cell);
  }
});

test('the speaker rule also works without a spoken-line column, and a missing Speaker column is reported', () => {
  assert.deepEqual(failed(checkEpisode(episode({ columns: without('Spoken line'), edit: { 2: { Speaker: 'A & B' } } }))), ['one speaker per shot']);
  assert.match(checkEpisode(episode({ columns: without('Speaker') })).warnings.join(), /no Speaker column/);
});

// ---- lip-sync share

test('lip-sync share: exactly 40% passes, one more shot fails, and the limit is configurable', () => {
  assert.equal(checkEpisode(episode()).lipSync.share, 0.4); // 6 of 15
  const over = episode({ edit: { 7: talking } });
  assert.deepEqual(failed(checkEpisode(over)), ['front-facing lip-sync share']);
  assert.equal(checkEpisode({ ...over, maxLipSyncShare: 0.5 }).pass, true);
  assert.equal(run(...files('ep010'), '--max-lipsync-share', '0.2').status, 1);
});

test('lip-sync labels: missing, unknown or contradictory labels fail instead of counting as zero', () => {
  for (const [value, message] of [['', /not exactly one of front, off or none: 2/], ['maybe', /not exactly one of front, off or none: 2/], ['none', /"none" but has a spoken line: 2/]]) {
    const result = checkEpisode(episode({ edit: { 2: { 'Lip-sync': value } } }));
    assert.deepEqual(failed(result), ['lip-sync labels'], value);
    assert.match(check(result, 'lip-sync labels').detail, message);
  }
});

test('lipsync: tags in a Framing column count like a Lip-sync column', () => {
  const framing = count => {
    const { spoken, shots } = episode({ edit: Object.fromEntries(Array.from({ length: count }, (_, i) => [i + 1, talking])) });
    return checkEpisode({ spoken, shots: shots.replace('Lip-sync', 'Framing').replace(/\| (front|none) \|/g, '| MCU, lipsync:$1 |') });
  };
  assert.equal(framing(6).pass, true);
  assert.deepEqual(failed(framing(7)), ['front-facing lip-sync share']);
});

test('--require-lipsync fails a table without labels', () => {
  assert.deepEqual(failed(checkEpisode({ ...episode({ columns: without('Lip-sync') }), requireLipSync: true })), ['lip-sync labels']);
  assert.equal(run(...files('legacy-ep003'), '--require-lipsync').status, 1);
});

// ---- spoken word budget

test('spoken budget: 150 words fit 60 s, 151 do not, and the rate is configurable', () => {
  const { shots } = episode({ columns: ['Shot', 'Seconds'] });
  assert.equal(checkEpisode({ spoken: 'word '.repeat(150), shots }).pass, true);
  assert.deepEqual(failed(checkEpisode({ spoken: 'word '.repeat(151), shots })), ['spoken words', 'speech at 2.5 words/s fits the shots']);
  assert.equal(checkEpisode({ spoken: 'word '.repeat(121), shots, wordsPerSecond: 2 }).pass, false);
  assert.equal(run(...files('ep010'), '--words-per-second', '0.5').status, 1);
});

// ---- post-paywall payoff

const paid = '> Runtime target: 60 s | Marks: FIRE, POST-PAYWALL';
const payoffAt = shot => ({ [shot]: { Function: 'payoff' } });

test('post-paywall: a payoff shot must end within 30 s', () => {
  assert.equal(checkEpisode({ ...episode({ edit: payoffAt(7) }), postPaywall: true }).pass, true); // ends at 28 s
  const late = checkEpisode({ ...episode({ edit: payoffAt(8) }), postPaywall: true }); // starts at 28 s, ends at 32 s
  assert.deepEqual(failed(late), ['post-paywall payoff']);
  assert.match(check(late, 'post-paywall payoff').detail, /shot 8 ends at 32 s/);
  assert.deepEqual(failed(checkEpisode({ ...episode(), postPaywall: true })), ['post-paywall payoff']);
  assert.equal(checkEpisode(episode({ edit: payoffAt(12) })).pass, true, 'an unmarked episode may pay off late');
});

test('post-paywall is recognised from marks and frontmatter in either file', () => {
  for (const head of [paid, 'Marks: first-paid', '---\npost_paywall: true\n---', '---\ntitle: x\nfirst_paid: yes # wall after EP009\n---']) {
    assert.deepEqual(failed(checkEpisode(episode({ head }))), ['post-paywall payoff'], head);
    assert.deepEqual(failed(checkEpisode({ ...episode(), script: `${head}\n## EP010-SC001 INT. ROOM - DAY\nShe waits.` })), ['post-paywall payoff'], head);
  }
  for (const head of ['> Marks: PAYWALL', '---\npost_paywall: false\n---', '```\nMarks: POST-PAYWALL\n```', '<!--\nMarks: POST-PAYWALL\n-->']) {
    assert.equal(checkEpisode(episode({ head })).postPaywall, false, head);
  }
  assert.throws(() => checkEpisode(episode({ head: '---\npost_paywall: maybe\n---' })), InputError);
});

test('post-paywall: without a Function column the script line decides, with a warning', () => {
  const table = episode({ columns: without('Function') });
  const withLine = value => checkEpisode({ ...table, script: `${paid}\n> POST-PAYWALL PAYOFF: ${value}` });
  for (const value of ['12 s | she gets the seal', '0:30 | E09-Q1 | the door opens', '8-12 s | the door opens']) {
    const result = withLine(value);
    assert.equal(result.pass, true, value);
    assert.match(result.warnings.join(), /only declared, not measured/);
  }
  for (const value of ['31 s | she gets the seal', '0:45 | the door opens', '25-35 s | the door opens', '12 s', '12 s | ...', 'soon | the door opens', '']) {
    assert.deepEqual(failed(withLine(value)), ['post-paywall payoff'], value);
  }
  assert.deepEqual(failed(checkEpisode({ ...table, postPaywall: true })), ['post-paywall payoff']);
});

test('post-paywall: a script promise does not excuse a late or missing payoff shot', () => {
  const script = `${paid}\n> POST-PAYWALL PAYOFF: 12 s | she gets the seal`;
  assert.deepEqual(failed(checkEpisode({ ...episode(), script })), ['post-paywall payoff']);
  assert.deepEqual(failed(checkEpisode({ ...episode({ edit: payoffAt(10) }), script })), ['post-paywall payoff']);
  assert.equal(checkEpisode({ ...episode({ edit: payoffAt(3) }), script }).pass, true);
});

test('metadata lines do not change the script or spoken word counts', () => {
  const body = '## EP010-SC001 INT. ROOM - DAY\nShe waits here.\n';
  assert.equal(scriptWords(`---\npost_paywall: true\n---\n${body}POST-PAYWALL PAYOFF: 12 s | the door opens\nEND HOOK: x`), 3);
  assert.equal(checkEpisode({ ...episode(), spoken: `---\npost_paywall: false\n---\n${episode().spoken}` }).spokenWords, 24);
  assert.deepEqual(parsePostPaywall(body), { marked: false, payoffs: [] });
});

// ---- command line

test('failing files exit 1 and print the failed rule', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'check-episode-'));
  try {
    const shots = path.join(dir, 'shots.md');
    fs.writeFileSync(shots, read('ep010-storyboard.md').replace('| payoff | seal', '| action | seal').replace('| VICTOR | front |', '| VICTOR & MAYA | front |'));
    const output = run('--spoken', fixture('ep010.md'), '--shots', shots);
    assert.equal(output.status, 1);
    assert.match(output.stdout, /FAIL {2}one speaker per shot: more than one speaker in 4/);
    assert.match(output.stdout, /FAIL {2}post-paywall payoff: payoff shot 11 ends at 37\.5 s/);
  } finally { fs.rmSync(dir, { recursive: true }); }
});

test('invalid option values stop with exit code 2', () => {
  for (const [name, value] of [['--max-shot-seconds', '0'], ['--max-shot-seconds', ''], ['--max-lipsync-share', '40'], ['--max-lipsync-share', 'x'], ['--words-per-second', '4'], ['--seconds', 'x']]) {
    assert.equal(run(...files('ep010'), name, value).status, 2, `${name} ${value}`);
  }
});

test('the storyboard fixture parses with all optional columns', () => {
  const { shots, ...has } = parseShots(read('ep010-storyboard.md'));
  assert.equal(shots.length, 17);
  assert.deepEqual(has, { hasSpoken: true, hasSpeaker: true, hasPurpose: true, hasLipSync: true });
});

// ---- review regressions

test('payoff timing is compared unrounded: 30.000 s passes, 30.004 s fails', () => {
  const at = seconds => checkEpisode({ ...episode({ edit: { 7: { Seconds: seconds, Function: 'payoff' } } }), postPaywall: true }); // starts at 24 s
  assert.equal(at('6.000').pass, true);
  assert.deepEqual(failed(at('6.004')), ['post-paywall payoff']);
  assert.match(check(at('6.004'), 'post-paywall payoff').detail, /ends at 30\.004 s/);
  const tenths = [...Array(15)].reduce((edit, _, i) => ({ ...edit, [i + 1]: { Seconds: i < 9 ? 3.3 : i === 9 ? 0.3 : 6, ...(i === 9 && { Function: 'payoff' }) } }), {});
  assert.equal(check(checkEpisode({ ...episode({ edit: tenths }), postPaywall: true }), 'post-paywall payoff').pass, true, 'float noise at exactly 30 s');
});

test('payoff ranges: both ends must be valid times in order', () => {
  const table = episode({ columns: without('Function') });
  const withLine = value => checkEpisode({ ...table, script: `${paid}\n> POST-PAYWALL PAYOFF: ${value} | the door opens` });
  for (const value of ['29-12 s', '29–12 s', '1:99–12 s', '1:99-0:12', '4-8-12 s', '-12 s', '12- s', 'x-12 s']) {
    assert.deepEqual(failed(withLine(value)), ['post-paywall payoff'], value);
    assert.match(check(withLine(value), 'post-paywall payoff').detail, /cannot read/, value);
  }
  for (const value of ['8–12 s', '8 s - 12 s', '0:08-0:12', '12-12 s']) assert.equal(withLine(value).pass, true, value);
});

test('a declared payoff must agree with the measured shot and fit the storyboard', () => {
  const script = value => `${paid}\n> POST-PAYWALL PAYOFF: ${value} s | the door opens`;
  const measured = episode({ edit: payoffAt(3) }); // 8-12 s
  for (const value of ['12', '9.5', '6-12']) assert.equal(checkEpisode({ ...measured, script: script(value) }).pass, true, value);
  for (const value of ['7.9', '12.1', '25']) {
    const result = checkEpisode({ ...measured, script: script(value) });
    assert.deepEqual(failed(result), ['post-paywall payoff'], value);
    assert.ok(check(result, 'post-paywall payoff').detail.includes(`declares ${value} s but payoff shot 3 runs 8-12 s`), value);
  }
  const twice = episode({ edit: { ...payoffAt(3), ...payoffAt(6) } });
  assert.equal(checkEpisode({ ...twice, script: script('24') }).pass, true, 'may name a later payoff shot that is in time');
  const short = { spoken: 'Go now.', shots: '| Shot | Seconds |\n| --- | --- |\n| 1 | 5 |\n| 2 | 5 |\n| 3 | 5 |\n| 4 | 5 |', seconds: 20 };
  assert.equal(checkEpisode({ ...short, script: script('20') }).pass, true);
  assert.match(check(checkEpisode({ ...short, script: script('25') }), 'post-paywall payoff').detail, /declares 25 s but the storyboard is only 20 s long/);
});

test('marks match whole entries only', () => {
  for (const marks of ['NOT-POST-PAYWALL', 'POST-PAYWALL-TEASER', 'PRE-FIRST-PAID', 'NOT POST-PAYWALL', 'PAYWALL', 'FIRE']) {
    assert.equal(parsePostPaywall(`> Marks: ${marks}`).marked, false, marks);
  }
  for (const marks of ['FIRE, POST-PAYWALL', 'post paywall; FIRE', 'FIRST_PAID', '**POST-PAYWALL**', 'POST-PAYWALL | Previously: x']) {
    assert.equal(parsePostPaywall(`> Marks: ${marks}`).marked, true, marks);
  }
});

test('frontmatter values lose only matching outer quotes', () => {
  const marked = value => parsePostPaywall(`---\npost_paywall: ${value}\n---\n`).marked;
  for (const value of ['true', '"true"', "'yes'", '"true" # wall']) assert.equal(marked(value), true, value);
  assert.equal(marked('"false"'), false);
  for (const value of ['tr"ue', '"true', '"true\'', "'true\"", '""']) assert.throws(() => marked(value), InputError, value);
});

test('a name suffix is not a second speaker, but a real second speaker still is', () => {
  const crowded = Speaker => failed(checkEpisode(episode({ edit: { 2: { Speaker } } }))).includes('one speaker per shot');
  for (const name of ['Dr. Smith, Jr.', 'SMITH, JR', 'Smith Sr.', 'HENRY, III', 'Henry II', 'Dr. Smith, Jr. (V.O.)']) assert.equal(crowded(name), false, name);
  for (const name of ['Dr. Smith, Jr., ELENA', 'Dr. Smith, Jr. & ELENA', 'Dr. Smith, Jr. and ELENA', 'ELENA, IIIYA', 'ELENA & MARCUS', 'A / B', 'A, B', 'A + B', 'A; B', 'BOTH']) assert.equal(crowded(name), true, name);
});

test('malformed or conflicting lip-sync tags fail instead of reading as front', () => {
  const framed = cell => {
    const { spoken, shots } = episode();
    let row = 0;
    return checkEpisode({ spoken, shots: shots.replace('Lip-sync', 'Framing').replace(/\| (front|none) \|/g, (_, value) => `| ${(row += 1) === 2 ? cell : `MCU, lipsync:${value}`} |`) });
  };
  for (const cell of ['MCU, lipsync:front', '`lipsync:front`', 'lipsync: front (CU)', 'lip-sync:off']) assert.equal(framed(cell).pass, true, cell);
  for (const cell of ['lipsync:front-facing', 'lipsync:front2', 'lipsync:front/off', 'lipsync:', 'lipsync:front, lipsync:off', 'lipsync:front lipsync:front2', 'MCU']) {
    assert.deepEqual(failed(framed(cell)), ['lip-sync labels'], cell);
  }
  assert.deepEqual(failed(checkEpisode(episode({ edit: { 2: { 'Lip-sync': 'front2' } } }))), ['lip-sync labels']);
});

test('front or off without a spoken line fails, unless the table has no spoken-line column', () => {
  for (const value of ['front', 'off']) {
    const edit = { 9: { 'Lip-sync': value } };
    assert.match(check(checkEpisode(episode({ edit })), 'lip-sync labels').detail, /"front" or "off" but no spoken line: 9/);
    assert.equal(check(checkEpisode(episode({ edit, columns: without('Spoken line') })), 'lip-sync labels').pass, true);
  }
});

test('malformed command lines exit 2 and name the option', () => {
  for (const [args, name] of [[['json'], /"json"/], [['--script', '--json'], /--script needs a value/], [['--script', ''], /--script needs a value/], [['--seconds'], /--seconds needs a value/], [['--nope'], /"--nope"/]]) {
    const output = run('--spoken', fixture('ep010.md'), '--shots', fixture('ep010-storyboard.md'), ...args);
    assert.equal(output.status, 2, args.join(' '));
    assert.match(output.stderr, name);
  }
});

test('importing the module never throws, whatever argv[1] is', () => {
  const url = new URL('./check-episode.mjs', import.meta.url).href;
  const output = spawnSync(process.execPath, ['--input-type=module', '-e', `await import(${JSON.stringify(url)}); console.log('ok')`, 'not-a-file'], { encoding: 'utf8' });
  assert.equal(output.stdout.trim(), 'ok', output.stderr);
});

test('accented words count once and match across Unicode forms', () => {
  assert.deepEqual(words('The café is naïve, señor.'), ['The', 'café', 'is', 'naïve', 'señor']);
  assert.equal(words('cafe\u0301 nai\u0308ve').length, 2);
  assert.deepEqual(words("Don't wait twenty-four hours"), ["Don't", 'wait', 'twenty-four', 'hours']);
  const { spoken, shots } = episode();
  assert.equal(checkEpisode({ spoken: spoken.replaceAll('key', 'café'), shots: shots.replaceAll('key', 'cafe\u0301') }).pass, true);
});

test('shot tables: fences, divider, quotes, durations and the Total footer', () => {
  const { shots } = episode();
  const count = text => parseShots(text).shots.length;
  for (const fence of ['```', '~~~', '````']) assert.equal(count(`${fence}\n| Shot | Seconds |\n| --- | --- |\n| 1 | 99 |\n${fence}\n${shots}`), 15, fence);
  assert.throws(() => parseShots(`\`\`\`\n${shots}\n\`\`\``), /outside code fences/);
  assert.throws(() => parseShots('| Shot | Seconds |\n| 1 | 4 |'), /no \|---\| divider/);
  assert.throws(() => parseShots('Shot,Seconds,Spoken line\n1,4,"Give me'), /Unclosed quote/);
  assert.equal(count('He said "wait, and left.\n\nShot,Seconds\n1,4'), 1, 'a quote in prose is not CSV');
  for (const value of ['Infinity', '9'.repeat(400)]) assert.throws(() => parseShots(`Shot,Seconds\n1,${value}`), /no valid seconds/);
  const table = id => `| Shot | Seconds |\n| --- | --- |\n| 1 | 4 |\n| ${id} | 4 |`;
  for (const id of ['Total', '**Total**', 'TOTAL:']) assert.equal(count(table(id)), 1, id);
  for (const id of ['Total-1', 'Total eclipse']) assert.equal(count(table(id)), 2, id);
});

test('a legacy storyboard with a shot over 8 s now fails by default and passes with --max-shot-seconds', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'check-episode-'));
  try {
    const shots = path.join(dir, 'shots.md');
    fs.writeFileSync(shots, read('legacy-ep003-storyboard.md').replace('| 11 | B | 4 |', '| 11 | B | 9 |'));
    const args = ['--spoken', fixture('legacy-ep003.md'), '--shots', shots];
    const output = run(...args);
    assert.equal(output.status, 1);
    assert.match(output.stdout, /FAIL {2}shot length: over 8 s: 11 \(9 s\)/);
    assert.equal(run(...args, '--max-shot-seconds', '10').status, 0);
  } finally { fs.rmSync(dir, { recursive: true }); }
});
