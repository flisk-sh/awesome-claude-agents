import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { readEntries } from '../kit/list.mjs';
import { page } from '../kit/site.mjs';

test('the name in "finished" of docs/gel.json is on a link of the front page', () => {
  const { finished } = JSON.parse(readFileSync(new URL('../docs/gel.json', import.meta.url), 'utf8'));
  // GEL reads a list here: a single string counts as nothing said (finishedOf in flisk-sh/gel lib/site-health.mjs).
  assert.ok(Array.isArray(finished.event) && finished.event.length, '"event" is a list of names');
  const html = page(readEntries());
  for (const name of finished.event) assert.ok(html.includes(`data-flisk-event="${name}"`), name);
});
