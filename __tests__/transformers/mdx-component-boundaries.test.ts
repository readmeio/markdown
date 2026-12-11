import type { MdxJsxFlowElement } from 'mdast-util-mdx-jsx';

import { renderFixture } from '../../lib/render-fixture';
import { collectNodes, parseMdxishWithSlices, roundTripMdxish } from '../helpers';

const context = { components: [], glossary: [], variables: { defaults: [], user: {} } };

// RM-19076: same-name components written on one line must remain siblings.
describe('component boundaries', () => {
  describe.each(['mdx', 'mdxish'] as const)('%s rendering', engine => {
    it.each(['', ' ', ' between '])('keeps Callouts separated by %j as siblings', separator => {
      const source = `<Callout>first</Callout>${separator}<Callout>second</Callout>`;
      const { html, error } = renderFixture(source, context, engine);
      const container = document.createElement('div');
      container.innerHTML = html;
      const callouts = container.querySelectorAll('blockquote');

      expect(error).toBeNull();
      expect(callouts).toHaveLength(2);
      expect(callouts[0].contains(callouts[1])).toBe(false);
      expect(callouts[0].textContent).toBe('first');
      expect(callouts[1].textContent).toBe('second');
    });
  });

  it.each([
    ['same-name', ['<Callout>one</Callout>', '<Callout>two</Callout>', '<Callout>three</Callout>']],
    ['different-name', ['<Callout>one</Callout>', '<Cards>two</Cards>', '<Callout>three</Callout>']],
    ['wrapped same-name', ['<Callout>first</Callout>', '<Other><Callout>nested</Callout></Other>']],
  ])('keeps adjacent %s components as siblings', (_, parts) => {
    const { tree, sliceOf } = parseMdxishWithSlices(parts.join(''));

    expect(tree.children.map(sliceOf)).toStrictEqual(parts);
  });

  describe.each([false, true])('source boundaries with safeMode=%s', safeMode => {
    it.each([
      '`</Callout>`',
      '{"</Callout>"}',
      '{"}</Callout>"}',
      '{`</Callout>`}',
      // eslint-disable-next-line no-template-curly-in-string
      '{`outer ${`</Callout>`}`}',
      '<Callout>nested</Callout>',
      'Hi <<name>>',
      'see <<glossary:term>>',
      'a <!-- </Callout> -->',
      '\na <!--\n</Callout>\n-->\n',
    ])('preserves the first component containing %s', body => {
      const first = `<Callout>${body}</Callout>`;
      const second = '<Callout>sibling</Callout>';
      const { tree, sliceOf } = parseMdxishWithSlices(`${first}${second}`, { safeMode });

      expect(tree.children.map(sliceOf)).toStrictEqual([first, second]);
    });

    it.each(['Callout', 'Script', 'Style', 'Textarea'])('preserves genuine nesting of %s components', tag => {
      const inner = `<${tag}>nested</${tag}>`;
      const source = `<${tag}>${inner}</${tag}>`;
      const { tree, sliceOf } = parseMdxishWithSlices(source, { safeMode });
      const components = collectNodes<MdxJsxFlowElement>(tree, 'mdxJsxFlowElement');

      expect(components.map(sliceOf)).toStrictEqual([source, inner]);
    });
  });

  it.each(['<Callout>a <!-- </Callout> --></Callout>', '<Callout>\na <!-- </Callout> -->\n</Callout>'])(
    'keeps a commented-out closer inside %j on render and save',
    source => {
      const { html } = renderFixture(source, context, 'mdxish');

      expect(html).toContain('<p>a </p></blockquote>');
      expect(roundTripMdxish(source)).toBe('<Callout>\n  a <!-- </Callout> -->\n</Callout>\n');
    },
  );

  it.each(['', '- ', '> '])('preserves sibling source positions under prefix %j', prefix => {
    const first = '<Callout>first</Callout>';
    const second = '<Callout>second</Callout>';
    const { tree, sliceOf } = parseMdxishWithSlices(`${prefix}${first}${second}`);
    const components = collectNodes<MdxJsxFlowElement>(tree, 'mdxJsxFlowElement');

    expect(components.map(sliceOf)).toStrictEqual([first, second]);
  });

  it.each([' ', '\t'])('excludes separator %j from component source positions', separator => {
    const first = '<Callout>first</Callout>';
    const second = '<Callout>second</Callout>';
    const { tree, sliceOf } = parseMdxishWithSlices(`${first}${separator}${second}`);

    expect(tree.children.map(sliceOf)).toStrictEqual([first, second]);
  });
});
