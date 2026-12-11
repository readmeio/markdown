import { mix } from '../../../lib';

const CALLOUT = '<Callout icon="📘" theme="info">';
const safe = (md: string) => mix(md, { safeMode: true }).trim();

// CX-2092: parse5 nested the rest of the block inside an unknown tag, then the
// unknown-component removal deleted it. Safe mode now keeps the tags as text.
describe('safe mode keeps unknown component tags as text (CX-2092)', () => {
  describe('inline tags', () => {
    it.each([
      ['Returns a List<String> of ids. Sorted.', '<p>Returns a List&#x3C;String> of ids. Sorted.</p>'],
      [
        'Task<IActionResult> returns IEnumerable<Foo>.',
        '<p>Task&#x3C;IActionResult> returns IEnumerable&#x3C;Foo>.</p>',
      ],
      ['Returns a <Pet> object when found.', '<p>Returns a &#x3C;Pet> object when found.</p>'],
      [
        'Type: Array<Map<String, List<Integer>>> (nested).',
        '<p>Type: Array&#x3C;Map&#x3C;String, List&#x3C;Integer>>> (nested).</p>',
      ],
      ['Before <Foo>child</Foo> after', '<p>Before &#x3C;Foo>child&#x3C;/Foo> after</p>'],
      ['a <Foo bar="1" baz={2}>x</Foo> b', '<p>a &#x3C;Foo bar="1" baz={2}>x&#x3C;/Foo> b</p>'],
      ['a <Foo bar="1" /> b', '<p>a &#x3C;Foo bar="1" /> b</p>'],
      ['a <Foo><Bar>x</Bar></Foo> b', '<p>a &#x3C;Foo>&#x3C;Bar>x&#x3C;/Bar>&#x3C;/Foo> b</p>'],
      ['GET /pets/<petId> returns it', '<p>GET /pets/&#x3C;petId> returns it</p>'],
      ['a <id foo="1"> b', '<p>a &#x3C;id foo="1"> b</p>'],
      [
        'A **List<String>** of ids and _Map<K>_ too.',
        '<p>A <strong>List&#x3C;String></strong> of ids and <em>Map&#x3C;K></em> too.</p>',
      ],
      [
        'A __List<String>__ of ids and *Map<K>* too.',
        '<p>A <strong>List&#x3C;String></strong> of ids and <em>Map&#x3C;K></em> too.</p>',
      ],
      [
        'Returns a List<String> of ids.\r\nNext <Pet> here.',
        '<p>Returns a List&#x3C;String> of ids.<br>\nNext &#x3C;Pet> here.</p>',
      ],
    ])('%j', (md, html) => {
      expect(safe(md)).toBe(html);
    });

    it('keeps text in headings', () => {
      expect(safe('## Returns a List<String> of ids')).toContain('>Returns a List&#x3C;String> of ids</h2>');
    });

    it('slugs headings from the kept text', () => {
      expect(safe('## GET List<Pet>')).toContain('id="get-listpet"');
    });

    // Auto-closed elements have no end position; a hast-level version of this fix crashed on them.
    it.each(['**Use <id>**s', '> 📘 <Pet>', 'B***<t>**'])('does not throw on %j', md => {
      expect(() => safe(md)).not.toThrow();
    });
  });

  describe('block tags', () => {
    it('keeps the tags and the markdown body', () => {
      expect(safe('<Foo>\n\nblock **child**\n\n</Foo>\n\nafter')).toBe(
        '<p>&#x3C;Foo></p>\n<p>block <strong>child</strong></p>\n<p>&#x3C;/Foo></p>\n<p>after</p>',
      );
    });

    it('keeps an unclosed block tag and what follows', () => {
      expect(safe('<Pet>\n\nafter')).toBe('<p>&#x3C;Pet></p>\n<p>after</p>');
    });

    it.each([
      ['<svg>\n<path d="M0"/>\n</svg>', '<svg>\n<path d="M0"></path>\n</svg>'],
      ['<math>\n<mi>x</mi>\n</math>', '<math>\n<mi>x</mi>\n</math>'],
    ])('keeps text after a closed %j block', (md, html) => {
      expect(safe(`${md}\n\nReturns a List<String> of ids.`)).toBe(
        `${html}\n<p>Returns a List&#x3C;String> of ids.</p>`,
      );
    });

    it('keeps a known component nested in an unknown one', () => {
      expect(safe(`<Foo>\n\n${CALLOUT}\nhi\n</Callout>\n\n</Foo>`)).toBe(
        `<p>&#x3C;Foo></p>\n${CALLOUT}<p>hi</p></Callout>\n<p>&#x3C;/Foo></p>`,
      );
    });
  });

  describe('inside containers', () => {
    it.each([
      ['list', '- Returns a List<String> of ids.\n- second', '<li>Returns a List&#x3C;String> of ids.</li>'],
      ['GFM table', '| Type |\n|---|\n| List<String> of ids |', '<td>List&#x3C;String> of ids</td>'],
      ['blockquote', '> Returns a List<String> of ids.', '<p>Returns a List&#x3C;String> of ids.</p>'],
      ['blockquote block tag', '> <Foo>\n>\n> body\n>\n> </Foo>', '<p>&#x3C;Foo></p>\n<p>body</p>\n<p>&#x3C;/Foo></p>'],
      [
        'Callout body',
        `${CALLOUT}\nReturns a List<String> of ids.\n</Callout>`,
        '<p>Returns a List&#x3C;String> of ids.</p>',
      ],
      [
        'Callout block body',
        `${CALLOUT}\n\n<Foo>\n\nbody **x**\n\n</Foo>\n\n</Callout>`,
        '<p>&#x3C;Foo></p><p>body <strong>x</strong></p><p>&#x3C;/Foo></p>',
      ],
    ])('%s', (_, md, html) => {
      expect(safe(md)).toContain(html);
    });
  });

  describe('leaves known markup alone', () => {
    it.each([
      ['Replace <id> with x', '<p>Replace <id> with x</id></p>'],
      ['Payload is a Map<String, Object> keyed.', '<p>Payload is a Map&#x3C;String, Object> keyed.</p>'],
      ['Use `List<String>` here.', '<p>Use <code>List&#x3C;String></code> here.</p>'],
      ['a <svg><clipPath id="c"/></svg> b', '<p>a <svg><clipPath id="c"></clipPath></svg> b</p>'],
      ['a <svg><Foo/></svg> b', '<p>a <svg><Foo></Foo></svg> b</p>'],
      ['a <svg><g><Foo/></g></svg> b', '<p>a <svg><g><Foo></Foo></g></svg> b</p>'],
    ])('%j', (md, html) => {
      expect(safe(md)).toBe(html);
    });

    it('still keeps unknown tags after an inline svg closes', () => {
      expect(safe('a <svg><path d="M0"/></svg> List<String> of ids.')).toBe(
        '<p>a <svg><path d="M0"></path></svg> List&#x3C;String> of ids.</p>',
      );
    });
  });

  it('keeps removing unknown components outside safe mode', () => {
    expect(mix('Before <Foo>child</Foo> after').trim()).toBe('<p>Before  after</p>');
  });
});
