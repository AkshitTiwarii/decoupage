import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lib, meta, mount, tick, document } from './dom.js';

const { ELEMENTS, CATALOGUE, GROUPS, COMMON, TAGS } = meta;

test('every documented tag is registered', () => {
  for (const tag of TAGS) assert.ok(customElements.get(tag), `${tag} is not defined`);
  assert.equal(new Set(TAGS).size, TAGS.length);
});

test('every documented attribute is observed, and nothing is left undocumented', () => {
  const common = new Set(COMMON.map((a) => a.name));
  for (const el of ELEMENTS) {
    const C = customElements.get(el.tag);
    const observed = new Set(C.observedAttributes);
    for (const a of el.attrs) if (!a.state) assert.ok(observed.has(a.name), `${el.tag} does not observe "${a.name}"`);
    const documented = new Set(el.attrs.map((a) => a.name));
    for (const name of observed) {
      if (common.has(name)) continue;
      assert.ok(documented.has(name), `${el.tag} observes "${name}" but the docs do not mention it`);
    }
    assert.ok(GROUPS.some((g) => g.id === el.group), `${el.tag} has an unknown group`);
    assert.ok(lib[el.className], `${el.className} is not exported`);
  }
});

test('every option of every piece draws without an error', async () => {
  let drawn = 0;
  for (const el of ELEMENTS) {
    for (const a of el.attrs) {
      for (const v of a.values || ['']) {
        const node = document.createElement(el.tag);
        if (v !== '') node.setAttribute(a.name, v);
        node.textContent = 'Hello';
        document.body.append(node);
        assert.ok(node.shadowRoot.innerHTML.length > 20, `${el.tag} ${a.name}=${v} drew nothing`);
        assert.doesNotThrow(() => node.sized(220, 140), `${el.tag} ${a.name}=${v} failed in sized()`);
        assert.ok(!/undefined|NaN|\[object/.test(node.shadowRoot.innerHTML), `${el.tag} ${a.name}=${v} has a broken value in its markup`);
        node.remove();
        drawn++;
      }
    }
  }
  await tick();
  assert.ok(drawn > 250, `only ${drawn} options were drawn`);
});

test('the catalogue has between 200 and 320 distinct pieces', () => {
  assert.ok(CATALOGUE.length >= 200 && CATALOGUE.length <= 320, `there are ${CATALOGUE.length}`);
  assert.equal(new Set(CATALOGUE.map((c) => c.id)).size, CATALOGUE.length);
  assert.equal(new Set(CATALOGUE.map((c) => c.html)).size, CATALOGUE.length);
  assert.equal(new Set(CATALOGUE.map((c) => c.name)).size, CATALOGUE.length);
});

test('every catalogue piece mounts, draws and uses only known tags and options', async () => {
  const byTag = Object.fromEntries(ELEMENTS.map((e) => [e.tag, e]));
  const common = Object.fromEntries(COMMON.map((a) => [a.name, a]));
  for (const piece of CATALOGUE) {
    assert.ok(!piece.html.includes('—'), `${piece.id} contains an em dash`);
    const host = mount(piece.html);
    const nodes = [...host.querySelectorAll('*')].filter((n) => n.localName.startsWith('dc-'));
    assert.ok(nodes.length, `${piece.id} has no piece in it`);
    for (const n of nodes) {
      const doc = byTag[n.localName];
      assert.ok(doc, `${piece.id} uses unknown tag ${n.localName}`);
      for (const { name, value } of n.attributes) {
        if (['slot', 'style', 'aria-hidden', 'x', 'y'].includes(name)) continue;
        const spec = doc.attrs.find((a) => a.name === name) || common[name];
        assert.ok(spec, `${piece.id}: ${n.localName} has no attribute "${name}"`);
        if (spec.values && name !== 'color' && value !== '') {
          assert.ok(spec.values.includes(value), `${piece.id}: ${n.localName} ${name}="${value}" is not an option`);
        }
      }
      assert.ok(n.shadowRoot.innerHTML.length > 20, `${piece.id}: ${n.localName} drew nothing`);
      n.sized(180, 120);
      assert.ok(!/undefined|NaN|\[object/.test(n.shadowRoot.innerHTML), `${piece.id}: ${n.localName} has a broken value`);
    }
    host.remove();
  }
  await tick();
});

test('the same seed draws the same piece, and a different seed draws a different one', () => {
  const a = mount('<dc-paper edges="torn" seed="one">a</dc-paper>').firstChild;
  const b = mount('<dc-paper edges="torn" seed="one">b</dc-paper>').firstChild;
  const c = mount('<dc-paper edges="torn" seed="two">c</dc-paper>').firstChild;
  for (const n of [a, b, c]) n.sized(240, 160);
  const style = (n) => n.shadowRoot.innerHTML + (n.getAttribute('style') || '') + n.style.cssText;
  assert.equal(style(a), style(b));
  assert.notEqual(style(a), style(c));
});

test('attributes mirror as properties', async () => {
  const note = mount('<dc-note>Hi</dc-note>').firstChild;
  assert.equal(note.kind, 'sticky');
  note.kind = 'index';
  assert.equal(note.getAttribute('kind'), 'index');
  note.loose = true;
  assert.ok(note.hasAttribute('loose'));
  note.loose = false;
  assert.ok(!note.hasAttribute('loose'));
  await tick();
});

test('unsafe attribute values never reach the markup unescaped', () => {
  const evil = '"><img src=x onerror=alert(1)>';
  for (const el of ELEMENTS) {
    const node = document.createElement(el.tag);
    for (const a of el.attrs) if (a.type === 'text') node.setAttribute(a.name, evil);
    node.setAttribute('color', 'red;}</style><img src=x onerror=alert(1)>');
    document.body.append(node);
    node.sized(200, 120);
    assert.equal(node.shadowRoot.querySelectorAll('img[onerror]').length, 0, `${el.tag} let markup through`);
    node.remove();
  }
});

test('a pad tears, a ticket tears and mends, an envelope opens', async () => {
  const pad = mount('<dc-pad><dc-note>1</dc-note><dc-note>2</dc-note></dc-pad>').firstChild;
  let tore = 0;
  pad.addEventListener('dc-tear', () => tore++);
  pad.tear();
  await new Promise((r) => setTimeout(r, 700));
  assert.equal(tore, 1);

  const ticket = mount('<dc-ticket tearable>Go<span slot="stub">Stub</span></dc-ticket>').firstChild;
  ticket.tear();
  assert.ok(ticket.hasAttribute('torn'));
  ticket.mend();
  assert.ok(!ticket.hasAttribute('torn'));

  const env = mount('<dc-envelope><p>Hi</p></dc-envelope>').firstChild;
  let opened = 0;
  env.addEventListener('dc-open', () => opened++);
  env.toggle();
  assert.ok(env.hasAttribute('open'));
  assert.equal(opened, 1);
});

test('a board lays out, shuffles and tidies its children', async () => {
  const board = mount('<dc-board layout="scatter" loose><dc-note>a</dc-note><dc-note>b</dc-note><dc-note>c</dc-note></dc-board>').firstChild;
  assert.doesNotThrow(() => { board.layout(); board.shuffle(); board.tidy(); });
  await tick();
});
