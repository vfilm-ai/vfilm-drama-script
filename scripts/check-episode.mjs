#!/usr/bin/env node
// Deterministic word and runtime check for one English episode. No network, no model, no dependencies.
//
//   node check-episode.mjs --spoken spoken-lines.txt --shots storyboard.md [--script ep001.md] [--seconds 60] [--json]
//     [--words-per-second 2.5] [--max-shot-seconds 8] [--max-lipsync-share 0.4] [--require-lipsync] [--post-paywall]
//
// --post-paywall is implied by "Marks: POST-PAYWALL", by "post_paywall: true" in the frontmatter and by a
// "POST-PAYWALL PAYOFF:" line. See ../references/write.md and ../references/storyboard.md for the Markdown format.
//
// Exit codes: 0 pass, 1 over budget (or lines and shots disagree), 2 the input cannot be checked.
//
// Method: speech rates and word budgets from oleo17/story-to-script-en (MIT); the idea of measuring a script with a
// script instead of asking the model, and the shot-by-shot timing table, from zenstory-ai/drama-skills (MIT); shot
// length range from eternityspring/shuohao-skills (Apache-2.0). Written from scratch for vfilm. See ../ATTRIBUTION.md.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { checkEpisode, InputError, report } from './check-episode-core.mjs';

export * from './check-episode-core.mjs';

const USAGE = 'Usage: node check-episode.mjs --spoken FILE --shots FILE [--script FILE] [--seconds 60] [--json]\n'
  + '  [--words-per-second 2.5] [--max-shot-seconds 8] [--max-lipsync-share 0.4] [--require-lipsync] [--post-paywall]';
const FLAGS = ['json', 'require-lipsync', 'post-paywall'];
const VALUES = ['spoken', 'shots', 'script', 'seconds', 'words-per-second', 'max-shot-seconds', 'max-lipsync-share'];

function main(argv) {
  const options = {};
  for (let i = 0; i < argv.length; i += 1) {
    const name = argv[i].startsWith('--') ? argv[i].slice(2) : '';
    if (FLAGS.includes(name)) options[name] = true;
    else if (VALUES.includes(name)) {
      const value = argv[i += 1];
      if (value === undefined || !value.trim() || value.startsWith('--')) throw new InputError(`--${name} needs a value.\n${USAGE}`);
      options[name] = value;
    } else throw new InputError(`Unknown option "${argv[i]}".\n${USAGE}`);
  }
  if (!options.spoken || !options.shots) throw new InputError(USAGE);
  const read = file => { try { return fs.readFileSync(file, 'utf8'); } catch { throw new InputError(`Cannot read ${file}`); } };
  const number = name => (options[name] === undefined ? undefined : Number(options[name])); // undefined keeps the default
  const result = checkEpisode({
    spoken: read(options.spoken), shots: read(options.shots), script: options.script && read(options.script),
    seconds: number('seconds'), wordsPerSecond: number('words-per-second'), maxShotSeconds: number('max-shot-seconds'),
    maxLipSyncShare: number('max-lipsync-share'), requireLipSync: options['require-lipsync'], postPaywall: options['post-paywall'],
  });
  console.log(options.json ? JSON.stringify(result, null, 2) : report(result));
  return result.pass ? 0 : 1;
}

// True when this file is the command being run. argv[1] may be anything when another program imports the module.
function isCommand() {
  try { return import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href; } catch { return false; }
}

if (isCommand()) {
  try { process.exitCode = main(process.argv.slice(2)); } catch (error) {
    if (!(error instanceof InputError)) throw error;
    console.error(error.message);
    process.exitCode = 2;
  }
}
