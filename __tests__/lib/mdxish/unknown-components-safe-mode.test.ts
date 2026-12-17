import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { mix } from '../../../lib';
import { execute } from '../../helpers';

const CALLOUT = '<Callout icon="📘" theme="info">';
const safe = (md: string) => mix(md, { safeMode: true }).trim();
const mdFormat = (md: string) => renderToStaticMarkup(createElement(execute(md, { format: 'md' }))).trim();

// CX-2092: parse5 nested the rest of the block inside an unknown tag, then the unknown-component
// removal deleted it. Safe mode now drops only the tag, like MDX's `md` format (API reference pages).
describe('safe mode drops unknown component tags but keeps their content (CX-2092)', () => {
  describe('matches MDX md format', () => {
    it.each([
      ['Returns a List<String> of ids. Sorted.', '<p>Returns a List of ids. Sorted.</p>'],
      ['Task<IActionResult> returns IEnumerable<Foo>.', '<p>Task returns IEnumerable.</p>'],
      ['Task<IActionResult> returns a <Pet> object.', '<p>Task returns a  object.</p>'],
      ['Before <Foo>child</Foo> after', '<p>Before child after</p>'],
      ['a <Foo bar="1" baz={2}>x</Foo> b', '<p>a x b</p>'],
      ['a <Foo bar="1" /> b', '<p>a  b</p>'],
      ['a <Foo><Bar>x</Bar></Foo> b', '<p>a x b</p>'],
      ['GET /pets/<petId> returns it', '<p>GET /pets/ returns it</p>'],
      ['a <id foo="1"> b', '<p>a  b</p>'],
      ['a <foo bar="1">x</foo> b', '<p>a x b</p>'],
      ['A **List<String>** of ids and _Map<K>_ too.', '<p>A <strong>List</strong> of ids and <em>Map</em> too.</p>'],
      ['A __List<String>__ of ids and *Map<K>* too.', '<p>A <strong>List</strong> of ids and <em>Map</em> too.</p>'],
      ['<Foo bar="1">\n\n**bold** body\n\n</Foo>', '<p><strong>bold</strong> body</p>'],
      ['<Pet>\n\nafter', '<p>after</p>'],
      ['- Returns a List<String> of ids.\n- second', '<ul>\n<li>Returns a List of ids.</li>\n<li>second</li>\n</ul>'],
      ['> Returns a List<String> of ids.', '<blockquote>\n<p>Returns a List of ids.</p>\n</blockquote>'],
    ])('%j', (md, html) => {
      expect(safe(md)).toBe(html);
      expect(mdFormat(md)).toBe(html);
    });
  });

  it.each([
    ['Type: Array<Map<String, List<Integer>>> (nested).', '<p>Type: Array&#x3C;Map&#x3C;String, List>> (nested).</p>'],
    ['Map<String, Integer> and `List<String>`', '<p>Map&#x3C;String, Integer> and <code>List&#x3C;String></code></p>'],
    ['Returns a List<String> of ids.\r\nNext <Pet> here.', '<p>Returns a List of ids.<br>\nNext  here.</p>'],
    ['<Foo>\n\nblock **child**\n\n</Foo>\n\nafter', '<p>block <strong>child</strong></p>\n<p>after</p>'],
    ['<foo bar="1">\n<b>bold</b> and <a href="x">link</a>\n</foo>', '<b>bold</b> and <a href="x">link</a>'],
    ['<div>\n<Foo/>\nkeep\n</div>', '<div><p>keep</p></div>'],
    ['<table><tr><td><Foo>x</Foo></td></tr></table>', '<table><tbody><tr><td>x</td></tr></tbody></table>'],
    ['## Returns a List<String> of ids', '<h2 id="returns-a-list-of-ids">Returns a List of ids</h2>'],
  ])('keeps the content of %j', (md, html) => {
    expect(safe(md)).toBe(html);
  });

  // Auto-closed elements have no end position; a source-position-based version of this fix crashed on them.
  it.each(['**Use <id>**s', '> 📘 <Pet>', 'B***<t>**'])('does not throw on %j', md => {
    expect(() => safe(md)).not.toThrow();
  });

  describe('inside readme blocks', () => {
    it.each([
      ['GFM table', '| Type |\n|---|\n| List<String> of ids |', '<td>List of ids</td>'],
      ['blockquote block tag', '> <Foo>\n>\n> body\n>\n> </Foo>', '<blockquote>\n<p>body</p>\n</blockquote>'],
      ['Callout body', `${CALLOUT}\nReturns a List<String> of ids.\n</Callout>`, '<p>Returns a List of ids.</p>'],
      [
        'Callout block body',
        `${CALLOUT}\n\n<Foo>\n\nbody **x**\n\n</Foo>\n\n</Callout>`,
        '<p>body <strong>x</strong></p>',
      ],
      [
        'known component in an unknown one',
        `<Foo>\n\n${CALLOUT}\nhi\n</Callout>\n\n</Foo>`,
        `${CALLOUT}<p>hi</p></Callout>`,
      ],
      [
        'magic block callout',
        '[block:callout]\n{"type":"info","body":"List<T> <span>x</span>"}\n[/block]',
        '<p>List <span>x</span></p>',
      ],
    ])('%s', (_, md, html) => {
      expect(safe(md)).toContain(html);
    });
  });

  describe('leaves known markup alone', () => {
    it.each([
      ['Replace <id> with x', '<p>Replace <id> with x</id></p>'],
      ['a <svg><clipPath id="c"/></svg> b', '<p>a <svg><clipPath id="c"></clipPath></svg> b</p>'],
      ['a <svg><Foo/></svg> b', '<p>a <svg><Foo></Foo></svg> b</p>'],
      ['a <svg><path d="M0"/></svg> List<String> of ids.', '<p>a <svg><path d="M0"></path></svg> List of ids.</p>'],
      [
        '<svg>\n<path d="M0"/>\n</svg>\n\nList<String> of ids.',
        '<svg>\n<path d="M0"></path>\n</svg>\n<p>List of ids.</p>',
      ],
    ])('%j', (md, html) => {
      expect(safe(md)).toBe(html);
    });
  });

  it('keeps removing unknown components and their content outside safe mode', () => {
    expect(mix('Before <Foo>child</Foo> after').trim()).toBe('<p>Before  after</p>');
  });
});
