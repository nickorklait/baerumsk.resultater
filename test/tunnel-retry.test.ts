import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startTunnelRetrying } from '../src/publish/host.ts';

// Node started as "cloudflared" exits at once with an error (it has no script named "tunnel"), like cloudflared
// does when it cannot get a quick tunnel: it is started again after each wait, then the error is passed on.
test('cloudflared that exits at once is started again, then gives up', async () => {
  const notes: string[] = [];
  await assert.rejects(startTunnelRetrying(process.execPath, 1, (s) => notes.push(s), [10, 10]), /cloudflared exited \(1\)/);
  assert.equal(notes.length, 2);
  assert.match(notes[0], /starting it again .* \(try 2 of 3\)/);
  assert.match(notes[1], /\(try 3 of 3\)/);
});
