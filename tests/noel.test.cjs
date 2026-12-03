const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../portal-noel.js'), 'utf8');
const start = Date.parse('2026-12-02T21:00:00Z');
const end = Date.parse('2026-12-31T21:00:00Z');

function setup(now) {
  const events = {};
  let scheduled = null;
  let active;
  const document = {
    visibilityState: 'visible',
    documentElement: { toggleAttribute(name, on) { assert.equal(name, 'data-portal-noel'); active = on; } },
    addEventListener(name, handler) { events[name] = handler; },
  };
  vm.runInNewContext(source, {
    document, Date: { parse: Date.parse, now: () => now },
    window: { addEventListener(name, handler) { events[name] = handler; } },
    setTimeout(fn, delay) { scheduled = { fn, delay }; return 1; },
    clearTimeout() { scheduled = null; },
  });
  return { get active() { return active; }, get scheduled() { return scheduled; }, events, setTime(value) { now = value; } };
}

test('The Noel theme uses the fixed 2026 window in Türkiye and does not repeat', () => {
  assert.equal(setup(start - 1).active, false);
  assert.equal(setup(start).active, true);
  assert.equal(setup(end - 1).active, true);
  assert.equal(setup(end).active, false);
  assert.equal(setup(Date.parse('2027-12-20T00:00:00+03:00')).active, false);
});

test('The theme expires in an open tab and on return to a sleeping tab', () => {
  const open = setup(end - 1000);
  assert.equal(open.scheduled.delay, 1000);
  open.setTime(end);
  open.scheduled.fn();
  assert.equal(open.active, false);
  assert.equal(open.scheduled, null);

  const sleeping = setup(start);
  assert.equal(sleeping.active, true);
  sleeping.setTime(end + 1);
  sleeping.events.visibilitychange();
  assert.equal(sleeping.active, false);
});
