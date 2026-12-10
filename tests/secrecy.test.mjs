// Secrecy with a real scenario: three browsers in an online Vienna congress over a stand-in of the
// relay; nobody (nor the relay) holds another power's salt, hand or letters before the reveal.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { OnlineCongress } from '../vendor/opencongress/src/online.js';
import { LocalCongress } from '../vendor/opencongress/src/local.js';
import { MockRelay } from './mock-relay.mjs';
import { scenario } from './helpers.mjs';

test('online: letters and hands stay with their owners', async () => {
  const G = await scenario('vienna');
  const relay = new MockRelay();
  const all = ['host', 'ann', 'bob'].map((n) => new OnlineCongress(G, relay.client(n), { pace: 55 }));
  const [host, ann, bob] = all;
  const settle = async () => { for (let i = 0; i < 100; i++) { const n = relay.wire.length; await host.rt.idle(); await Promise.all(all.map((o) => o.q)); await new Promise((r) => setTimeout(r, 120)); if (n === relay.wire.length && all.every((o) => !o.outbox.length)) return; } };
  const code = await host.host();
  await ann.join(code); await bob.join(code); await settle();
  await host.sit('austria'); await ann.sit('france'); await bob.sit('prussia'); await settle();
  host.begin({ seed: 'secret', toggles: { spies: true } });
  await settle();
  const secret = 'Saxony is yours if Mainz is ours.';
  await ann.letter('france', ['prussia'], 'letter', { text: secret, offer: ['saxony-part'] });
  host.command({ t: 'act', p: 'austria', a: 'spy', target: 'france' });
  await settle();
  assert.equal(bob.priv.prussia.inbox.find((l) => l.from === 'france').body.text, secret);
  const wire = relay.wire.join('\n');
  assert.ok(!wire.includes(secret));
  for (const o of all) for (const q of all) {
    if (o === q) continue;
    const held = JSON.stringify({ S: o.S, log: o.log, mine: o.priv[o.power] });
    assert.ok(!held.includes(q.priv[q.power].salt), `${o.power} holds no salt of ${q.power}`);
    if (o.power === 'austria') continue;
    if (o !== bob) assert.ok(!held.includes(secret), `${o.power} cannot read France's letter`);
  }
  assert.ok(host.priv.austria.intel.some((h) => h.power === 'france'), 'the spy report reached Austria only');
  assert.ok(!ann.priv.france.intel.some((h) => h.via === 'spy' && h.power === 'france'));
  assert.equal(relay.refused || 0, 0, 'the paced queue stays within the server\'s rate limit');
  assert.equal(host.fingerprint(), ann.fingerprint());
  assert.equal(ann.fingerprint(), bob.fingerprint());
});

test('hot seat: each power\'s view holds only its own hand and letters', async () => {
  const G = await scenario('lodi');
  const seats = { milan: 'human', venice: 'human', florence: 'bot', naples: 'bot', papacy: 'bot' };
  const c = new LocalCongress(G, { seed: 'hs', seats }, { salts: 'random' }).start();
  c.letter('milan', ['venice'], 'letter', { text: 'Crema for the Ghiara?' });
  const v = c.view('venice'); const m = c.view('milan'); const f = c.view('florence');
  assert.ok(JSON.stringify(v.me).includes('Crema for the Ghiara?'));
  assert.ok(!JSON.stringify(f.me).includes('Crema for the Ghiara?'));
  assert.ok(!JSON.stringify(v.S).includes('Crema for the Ghiara?'), 'the public state has the envelope only');
  for (const p of G.order) if (p !== 'milan') assert.ok(!JSON.stringify(m.me).includes(c.priv[p].salt));
  assert.ok(!JSON.stringify(c.S).includes(c.priv.milan.salt), 'no salt in the public state before the reveal');
});
