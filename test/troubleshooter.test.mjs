import test from 'node:test';
import assert from 'node:assert/strict';
import { diagnose, session, issues, questions } from '../public/assets/js/troubleshooter.js';

const defaults = { direction: 'ai', source: 'yes', setup: 'yes', registered: 'no', keep: 'no', app: 'personal', issue: 'stuck' };
const plan = changes => diagnose({ ...defaults, ...changes });

test('invalid code distinguishes Web login from a transfer', () => {
  assert.match(plan({ issue: 'invalid' }).check, /Web login/);
});
test('stuck transfer keeps cables connected', () => {
  assert.match(plan().check, /Leave cables connected/);
});
test('protect important destination chats first', () => {
  assert.match(plan({ keep: 'yes' }).protect, /^Stop/);
  assert.equal(plan({ keep: 'yes' }).download, false);
});
test('Google backup needs an Android recovery phone', () => {
  const backup = { source: 'drive', issue: 'drive' };
  assert.match(plan({ ...backup, android: 'no' }).steps.join(), /Pause until/);
  assert.match(plan({ ...backup, android: 'yes' }).steps.join(), /accept the matching restore/);
  assert.equal(session(Object.entries({ ...defaults, source: 'no', issue: 'drive' })).step[0], 'android');
});
test('lost source skips live transfer instructions', () => {
  const r = plan({ source: 'no', issue: 'invalid' });
  assert.doesNotMatch(r.steps.join() + r.check, /scan|cable|QR/i);
  assert.match(r.limits.join(), /unavailable/);
});
test('same OS recommends official transfer first', () => {
  for (const direction of ['aa', 'ii']) assert.match(plan({ direction }).steps[0], /WhatsApp Chat Transfer/);
});
test('Business has its own limits', () => {
  assert.match(plan({ app: 'business' }).limits.join(), /Business restoration has not been verified/);
});
test('device setup alone does not block in-app transfer', () => {
  assert.match(plan().steps[0], /before registration/);
  assert.equal(plan().download, true);
});
test('during setup skip the activation question and explain setup options', () => {
  const path = [['direction', 'ai'], ['source', 'yes'], ['setup', 'no']];
  assert.equal(session(path).step[0], 'keep');
  assert.match(plan({ setup: 'no' }).steps[0], /Move to iOS/);
  assert.match(plan({ setup: 'no', direction: 'ia' }).steps[0], /cable copy/);
});
test('active app requires review before re-registration', () => {
  assert.match(plan({ registered: 'yes' }).route, /active account/);
});
test('back, changing source and restarting remove downstream answers', () => {
  const path = Object.entries({ ...defaults, source: 'drive', android: 'yes' });
  path.pop();
  assert.equal(session(path).step[0], 'android');
  path.splice(1);
  path.push(['source', 'yes']);
  assert.deepEqual(session(path).answers, { direction: 'ai', source: 'yes' });
  assert.equal(session(path).total, 7);
  assert.equal(session([]).step[0], 'direction');
});
test('unanswered registration is unknown and never enables a download', () => {
  const { registered, ...answers } = defaults;
  for (const direction of ['ai', 'ia', 'aa', 'ii']) {
    const r = diagnose({ ...answers, direction, setup: 'no' });
    assert.match(r.status, /registration not checked/);
    assert.doesNotMatch(r.status, /unregistered/);
    assert.equal(r.download, false);
  }
  assert.equal(diagnose(answers).download, false);
});
test('filter contradictory symptoms while retaining earlier failures', () => {
  const options = changes => questions({ ...defaults, ...changes }).find(([key]) => key === 'issue')[2];
  assert.ok(options({}).setup);
  assert.ok(!options({ setup: 'no' }).setup);
  assert.ok(options({ source: 'no' }).invalid);
  assert.ok(options({ app: 'business' }).business);
  assert.ok(!options({}).business);
  for (const direction of ['ia', 'aa', 'ii']) {
    assert.ok(!options({ direction }).ios && !options({ direction }).drive);
  }
});
test('protect the destination before any live or backup handoff', () => {
  for (const source of ['yes', 'no', 'drive']) {
    const r = plan({ keep: 'yes', source, android: 'yes' });
    assert.ok(r.protectedFirst);
    assert.match(r.protect, /cannot merge/);
    assert.doesNotMatch(r.steps.join() + r.check, /scan|verify the (same )?number|accept the matching restore|uninstall/i);
    assert.ok(!r.links.some(([, label]) => label.includes('Windows')));
  }
});
test('every reachable path has guidance and gated download eligibility', t => {
  const seen = new Set();
  let count = 0;
  function visit(path) {
    const { answers: a, step } = session(path);
    if (step) {
      for (const value of Object.keys(step[2])) visit([...path, [step[0], value]]);
      return;
    }
    const r = diagnose(a);
    assert.equal(r.protectedFirst, a.keep === 'yes');
    if (a.setup === 'no') {
      assert.notEqual(a.issue, 'setup');
      assert.equal(a.registered, undefined);
      assert.match(r.status, /registration not checked/);
    }
    if (a.keep === 'yes') assert.doesNotMatch(r.steps.join() + r.check, /verify the same number|accept the matching restore|uninstall|clear data/i);
    if (a.direction !== 'ai') assert.doesNotMatch(JSON.stringify(r), /Move to iOS/i);
    if (a.source !== 'yes') assert.doesNotMatch(r.steps.join() + r.check, /scan|cable|QR/i);
    if (a.source === 'drive') assert.ok(['yes', 'no'].includes(a.android));
    assert.equal(r.download, a.app === 'personal' && ['ai', 'ia'].includes(a.direction) &&
      a.source === 'yes' && a.keep === 'no' && a.setup === 'yes' && a.registered === 'no');
    seen.add(a.issue);
    count++;
    assert.ok(r.cause && r.needs && r.protect && r.steps.length && r.limits.length);
    assert.ok(r.links.some(([href]) => href.startsWith('https://faq.whatsapp.com/')));
    assert.ok(r.links.some(([href]) => href.startsWith('/')));
    if (a.source !== 'yes' || a.keep === 'yes' || a.app === 'business' || ['aa','ii'].includes(a.direction) || a.registered === 'yes') assert.equal(r.download, false);
  }
  visit([]);
  assert.deepEqual(seen, new Set(Object.keys(issues)));
  t.diagnostic(`${count} completed paths`);
});
