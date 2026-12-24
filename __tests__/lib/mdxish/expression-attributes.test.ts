import type { Callout } from '../../../types';
import type { MdxJsxAttribute } from 'mdast-util-mdx-jsx';

import { NodeTypes } from '../../../enums';
import { mdxishMdastToMd } from '../../../lib';
import { restoreUnresolvedAttributes } from '../../../processor/utils';
import { collectNodes, parseMdxish, roundTripMdxish } from '../../helpers';

// CX-3825: an attribute authored as `{expr}` was saved back as a quoted string.
const opts = { newEditorTypes: true };

const unresolvedOf = (doc: string, type: NodeTypes) => {
  const [node] = collectNodes<{ data?: { unresolvedAttributes?: Record<string, string> } }>(
    parseMdxish(doc, opts),
    type,
  );
  if (!node) throw new Error(`no ${type} node parsed from ${doc}`);
  return node.data?.unresolvedAttributes;
};

describe('unresolved expression attributes (CX-3825)', () => {
  describe('recording', () => {
    it.each([
      ['a member expression', 'A <Anchor href={item.url}>EF</Anchor>', { href: 'item.url' }],
      [
        'a method call',
        'A <Anchor href={"https://x.com".toUpperCase()}>AB</Anchor>',
        { href: '"https://x.com".toUpperCase()' },
      ],
      ['nested brackets', "A <Anchor href={['a','b'].join('+')}>CD</Anchor>", { href: "['a','b'].join('+')" }],
      [
        'mixed attributes',
        'A <Anchor target="_blank" href={item.url} title={t}>EF</Anchor>',
        { href: 'item.url', title: 't' },
      ],
    ])('records an Anchor with %s', (_label, doc, expected) => {
      expect(unresolvedOf(doc, NodeTypes.anchor)).toStrictEqual(expected);
    });

    it.each([
      ['a quoted value', 'A <Anchor href="https://x.com">AB</Anchor>'],
      ['a string literal', 'A <Anchor href={"https://x.com"}>AB</Anchor>'],
      ['a number literal', 'A <Anchor href={42}>AB</Anchor>'],
      ['a string literal holding a brace', 'A <Anchor href={"}"}>AB</Anchor>'],
    ])('records nothing for %s', (_label, doc) => {
      expect(unresolvedOf(doc, NodeTypes.anchor)).toBeUndefined();
    });

    it('records a Callout icon and theme', () => {
      const doc = '<Callout icon={"x".toUpperCase()} theme={t}>\n\nbody\n\n</Callout>';
      expect(unresolvedOf(doc, NodeTypes.callout)).toStrictEqual({ icon: '"x".toUpperCase()', theme: 't' });
    });

    it('records Image attributes before coercing them', () => {
      const doc = '<Image src={img.src} align={a} border={b} alt="x" />';
      expect(unresolvedOf(doc, NodeTypes.imageBlock)).toStrictEqual({ src: 'img.src', align: 'a', border: 'b' });
    });
  });

  // Anchors and images with unresolved attributes are saved as raw source by the editor, so
  // only the Callout writes them back.
  describe('Callout round trip', () => {
    const callout = (attrs: string) => `<Callout ${attrs}>\n  body\n</Callout>\n`;

    it.each([
      ['icon={"x".toUpperCase()} theme="info"'],
      ['icon="📘" theme={t}'],
      ['icon={icons.info} theme={t}'],
      ["icon={['a','b'].join('+')} theme=\"info\""],
      // oxlint-disable-next-line no-template-curly-in-string -- the doc itself holds a template literal
      ['icon={`${base}-x`} theme="info"'],
      // An unresolved icon must not get a guessed `theme` added.
      ['icon={"x".toUpperCase()}'],
    ])('keeps %s byte for byte', attrs => {
      const doc = callout(attrs);
      expect(roundTripMdxish(doc, opts)).toBe(doc);
    });

    it.each([
      ['icon={"📘"} theme="info"', 'icon="📘" theme="info"'],
      ['icon={"}"} theme="info"', 'icon="}" theme="info"'],
    ])('writes the folded literal of %s as a quoted value', (attrs, expected) => {
      const saved = roundTripMdxish(callout(attrs), opts);
      expect(saved).toBe(callout(expected));
      expect(roundTripMdxish(saved, opts)).toBe(saved);
    });

    // The editor keeps the parsed marker on the node when the user picks another icon.
    it.each([
      ['a themed icon', 'icon={icons.info}', '🚧', 'icon="🚧" theme="warn"'],
      ['an icon without a theme', 'icon={icons.info}', '😁', 'icon="😁" theme="default"'],
      ['an icon beside an expression theme', 'icon={icons.info} theme={t}', '🚧', 'icon="🚧" theme={t}'],
    ])('saves %s picked over an expression like a plain one', (_label, attrs, pickedIcon, expected) => {
      const tree = parseMdxish(callout(attrs), opts);
      const [node] = collectNodes<Callout>(tree, NodeTypes.callout);
      node.data.hProperties.icon = pickedIcon;

      const saved = mdxishMdastToMd(tree);
      expect(saved).toBe(callout(expected));
      expect(roundTripMdxish(saved, opts)).toBe(saved);
    });
  });

  describe('restoreUnresolvedAttributes', () => {
    const attrs: MdxJsxAttribute[] = [
      { type: 'mdxJsxAttribute', name: 'href', value: 'item.url' },
      { type: 'mdxJsxAttribute', name: 'title', value: 'Docs' },
    ];

    it('turns a recorded attribute back into an expression', () => {
      expect(restoreUnresolvedAttributes(attrs, { href: 'item.url' })).toStrictEqual([
        { type: 'mdxJsxAttribute', name: 'href', value: { type: 'mdxJsxAttributeValueExpression', value: 'item.url' } },
        attrs[1],
      ]);
    });

    it('keeps a value edited away from its recorded source as a string', () => {
      expect(restoreUnresolvedAttributes(attrs, { href: 'other.url' })).toStrictEqual(attrs);
    });

    it('ignores names inherited from Object.prototype', () => {
      const proto: MdxJsxAttribute[] = [{ type: 'mdxJsxAttribute', name: 'constructor', value: 'x' }];
      expect(restoreUnresolvedAttributes(proto, {})).toStrictEqual(proto);
    });
  });
});
