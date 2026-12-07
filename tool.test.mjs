import assert from 'node:assert/strict';
import { test } from 'node:test';
import { run, sample } from './tool.mjs';

test('handles representative input and rejects invalid input', () => {
  assert.match(run(sample.input), /"release-note","ok","Draft is ready.","14","5"/);
  assert.match(run('{"key":"=1+1","error":{"message":"broken"}}'), /"'=1\+1"/);
  assert.throws(() => run('invalid'), /line 1/);
});
