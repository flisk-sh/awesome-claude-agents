import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { readEntries } from '../kit/list.mjs';
import { page } from '../kit/site.mjs';

test('the name in "finished" of docs/gel.json is on a link of the front page', () => {
  const { finished } = JSON.parse(readFileSync(new URL('../docs/gel.json', import.meta.url), 'utf8'));
  assert.ok(page(readEntries()).includes(`data-flisk-event="${finished.event}"`), finished.event);
});
