#!/usr/bin/env node
// Deterministic word and runtime check for one English episode. No network, no model, no dependencies.
//
//   node check-episode.mjs --spoken spoken-lines.txt --shots storyboard.md [--script ep001.md] [--seconds 60] [--json]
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

const USAGE = 'Usage: node check-episode.mjs --spoken FILE --shots FILE [--script FILE] [--seconds 60] [--json]';

function main(argv) {
  const options = {};
  for (let i = 0; i < argv.length; i += 1) {
    const name = argv[i].replace(/^--/, '');
    if (name === 'json') options.json = true;
    else if (argv[i].startsWith('--') && ['spoken', 'shots', 'script', 'seconds'].includes(name) && argv[i + 1] !== undefined) options[name] = argv[i += 1];
    else throw new InputError(USAGE);
  }
  if (!options.spoken || !options.shots) throw new InputError(USAGE);
  const read = file => { try { return fs.readFileSync(file, 'utf8'); } catch { throw new InputError(`Cannot read ${file}`); } };
  const result = checkEpisode({
    spoken: read(options.spoken), shots: read(options.shots), script: options.script && read(options.script),
    seconds: options.seconds === undefined ? 60 : Number(options.seconds),
  });
  console.log(options.json ? JSON.stringify(result, null, 2) : report(result));
  return result.pass ? 0 : 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  try { process.exitCode = main(process.argv.slice(2)); } catch (error) {
    if (!(error instanceof InputError)) throw error;
    console.error(error.message);
    process.exitCode = 2;
  }
}
