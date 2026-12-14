import type { CustomComponents } from '../../../types';
import type { Element, Root, RootContent } from 'hast';

import { describe, it, expect } from 'vitest';

import { mix, mdxish } from '../../../lib';

describe('rehypeMdxishComponents', () => {
  it('should remove non-existent custom components from the tree', () => {
    const md = `<MyDemo> from inside </MyDemo>
Hello
<Custom>`;
    const html = mix(md);
    // Should only contain "Hello" and not the non-existent component tags or their content
    expect(html).toContain('Hello');
    expect(html).not.toContain('MyDemo');
    expect(html).not.toContain('from inside');
    expect(html).not.toContain('Custom');
  });

  it('should preserve existing custom components', () => {
    // componentExists only checks if the key exists, so we can use a minimal mock
    const TestComponent = {} as CustomComponents[string];
    const md = `<TestComponent>Content</TestComponent>
Hello`;
    const result = mix(md, { components: { TestComponent } });
    expect(result).toContain('TestComponent');
    expect(result).toContain('Hello');
  });

  it('should remove nested non-existent components', () => {
    const md = `<Outer>
  <Inner>nested content</Inner>
  Hello
</Outer>`;
    const result = mix(md);
    expect(result).not.toContain('Hello');
    expect(result).not.toContain('Outer');
    expect(result).not.toContain('Inner');
    expect(result).not.toContain('nested content');
  });

  it('should handle mixed existing and non-existent components', () => {
    // componentExists only checks if the key exists, so we can use a minimal mock
    const ExistingComponent = {} as CustomComponents[string];
    const md = `<ExistingComponent>Keep this</ExistingComponent>
<NonExistent>Remove this</NonExistent>
Hello`;
    const result = mix(md, { components: { ExistingComponent } });
    expect(result).toContain('ExistingComponent');
    expect(result).toContain('Keep this');
    expect(result).toContain('Hello');
    expect(result).not.toContain('NonExistent');
    expect(result).not.toContain('Remove this');
  });

  it('should preserve regular HTML tags', () => {
    const md = `<div>This is HTML</div>
<NonExistentComponent>Remove this</NonExistentComponent>
Hello`;
    const result = mix(md);
    expect(result).toContain('<div>');
    expect(result).toContain('This is HTML');
    expect(result).toContain('Hello');
    expect(result).not.toContain('NonExistentComponent');
    expect(result).not.toContain('Remove this');
  });

  it('should parse Image caption as markdown with decoded HTML entities', () => {
    const md =
      '<Image src="test.png" alt="test" caption="With **Default Handling** enabled, the `default` value &#x22;Buster&#x22; is used." />';
    const hast = mdxish(md);

    const imgElement = hast.children.find((node): node is Element => node.type === 'element' && node.tagName === 'img');
    expect(imgElement).toBeDefined();
    expect(imgElement!.children.length).toBeGreaterThan(0);

    const paragraph = imgElement!.children.find(
      (node): node is Element => node.type === 'element' && node.tagName === 'p',
    );
    expect(paragraph).toBeDefined();

    const strong = paragraph!.children.find(
      (node): node is Element => node.type === 'element' && node.tagName === 'strong',
    );
    expect(strong).toBeDefined();

    const code = paragraph!.children.find(
      (node): node is Element => node.type === 'element' && node.tagName === 'code',
    );
    expect(code).toBeDefined();
  });

  it('should correctly handle real-life cases', () => {
    const md = `<MyDemoComponent message="Hello from MDX!">Hello world!</MyDemoComponent>
Reusable content should work the same way:
<ContentBlock />
hello
<ContentBlock2 />
<Outer>
  <Inner> from inside </Inner>
</Outer>`;
    const result = mix(md);
    expect(result).not.toContain('Hello world!');
    expect(result).toContain('Reusable content should work the same way:');
    expect(result).toContain('hello');
    expect(result).not.toContain('from inside');
  });
});

/**
 * A component's plain-text child is recursively re-parsed as its own
 * standalone markdown document (via `processMarkdown`), so nested
 * markdown/JSX inside it that happens to start with the literal word
 * `export` (e.g. "export Lorem Ipsum") can be mistaken for a JS
 * export statement.
 */
describe('unwrapUnknownComponents (safe mode)', () => {
  const paragraphChildren = (md: string) => {
    const [paragraph] = mdxish(md, { safeMode: true }).children;
    return paragraph.type === 'element' ? paragraph.children : [];
  };

  it('unwraps nested and sibling unknown components in place', () => {
    expect(paragraphChildren('a <Foo>b <Bar>c</Bar> d</Foo> e <Baz>f</Baz> g')).toMatchObject([
      { type: 'text', value: 'a ' },
      { type: 'text', value: 'b ' },
      { type: 'text', value: 'c' },
      { type: 'text', value: ' d' },
      { type: 'text', value: ' e ' },
      { type: 'text', value: 'f' },
      { type: 'text', value: ' g' },
    ]);
  });

  it('keeps known components inside an unknown one', () => {
    const Known = {} as CustomComponents[string];
    const [paragraph] = mdxish('a <Foo><Known>x</Known></Foo> b', { safeMode: true, components: { Known } }).children;
    expect(paragraph).toMatchObject({
      tagName: 'p',
      children: [{ value: 'a ' }, { type: 'element', tagName: 'Known' }, { value: ' b' }],
    });
  });
});

describe('recovering from "export"/"import" text inside a component', () => {
  it('does not crash when a component text child begins with the literal word "export"', () => {
    const md = 'See the <Anchor href="/x">export Lorem Ipsum</Anchor> feature.';
    expect(() => mdxish(md)).not.toThrow();
    expect(mix(md)).toContain('export Lorem Ipsum');
  });

  it('does not crash for other built-in components whose text child begins with "export"', () => {
    // Must be inline (preceded by other text) so CommonMark's raw inline-html
    // tokenizer — not the flow-level component tokenizer — claims the tag and
    // routes it through the vulnerable `rehypeMdxishComponents` code path.
    const md = 'Some text <Callout>export Lorem Ipsum</Callout> more text.';
    expect(() => mdxish(md)).not.toThrow();
    expect(mix(md)).toContain('export Lorem Ipsum');
  });

  it('does not crash when a self-closing component is immediately followed by "export" text', () => {
    const md = 'Some text <Anchor href="/x" /> export Lorem Ipsum more text.';
    expect(() => mdxish(md)).not.toThrow();
    expect(mix(md)).toContain('export Lorem Ipsum');
  });

  it('does not crash when an image caption begins with "export" and preserves the caption text', () => {
    const md = '<Image src="test.png" alt="test" caption="export Lorem Ipsum" />';
    expect(() => mdxish(md)).not.toThrow();
    expect(mix(md)).toContain('export Lorem Ipsum');
  });
});

/**
 * Inline components' children are parsed with the surrounding paragraph, so
 * their text must not be re-parsed as markdown.
 *
 * Regression test for: https://linear.app/readme-io/issue/RM-19073
 */
describe('inline component children are not re-parsed', () => {
  it.each([
    ['escaped asterisks', 'Read <Anchor href="/x">\\*lit\\*</Anchor> now', '<Anchor href="/x">*lit*</Anchor>'],
    ['escaped underscores', 'Read <Anchor href="/x">\\_lit\\_</Anchor> now', '<Anchor href="/x">_lit_</Anchor>'],
    ['escaped bold', 'Read <Anchor href="/x">\\*\\*lit\\*\\*</Anchor> now', '<Anchor href="/x">**lit**</Anchor>'],
    ['an encoded tag', 'Read <Anchor href="/x">&lt;b&gt;</Anchor> now', '<Anchor href="/x">&#x3C;b></Anchor>'],
    ['a line-start Anchor', '<Anchor href="/x">\\*lit\\*</Anchor> now', '<Anchor href="/x">*lit*</Anchor>'],
    ['Glossary', 'Read <Glossary>\\*lit\\*</Glossary> now', '<Glossary>*lit*</Glossary>'],
  ])('keeps %s literal', (_, md, expected) => {
    expect(mix(md)).toContain(expected);
  });

  it.each([
    ['Anchor', 'Read <Anchor href="/x">l1\nl2</Anchor> now', '<Anchor href="/x">l1<br>\nl2</Anchor>'],
    ['Glossary', 'Read <Glossary>l1\nl2</Glossary> now', '<Glossary>l1<br>\nl2</Glossary>'],
  ])('keeps the text after a soft line break in %s', (_, md, expected) => {
    expect(mix(md)).toContain(expected);
  });

  it.each([
    ['**', 'Read <Anchor href="/x">**bold** and *em*</Anchor> now'],
    ['__', 'Read <Anchor href="/x">__bold__ and _em_</Anchor> now'],
  ])('still renders %s markdown inside an Anchor', (_, md) => {
    expect(mix(md)).toContain('<Anchor href="/x"><strong>bold</strong> and <em>em</em></Anchor>');
  });
});

/**
 * Tests for smartCamelCase prop normalization.
 *
 * HTML lowercases attribute names, so `iconColor` becomes `iconcolor`.
 * The smartCamelCase function restores camelCase using known word boundaries.
 *
 * Regression test for: https://linear.app/readme-io/issue/CX-2731/mdx-ish-custom-components-have-issues-working-loading
 * Bug: 'iconcolor' was becoming 'iconColOr' instead of 'iconColor'
 * Fix: Changed regex from case-insensitive ('gi') to case-sensitive ('g')
 */
describe('smartCamelCase (prop normalization)', () => {
  // Helper to find elements by tagName in HAST tree
  function findElementsByTagName(tree: Root | RootContent, tagName: string): Element[] {
    const elements: Element[] = [];

    if ('type' in tree && tree.type === 'element') {
      const elem = tree as Element;
      if (elem.tagName.toLowerCase() === tagName.toLowerCase()) {
        elements.push(elem);
      }
    }

    if ('children' in tree && Array.isArray(tree.children)) {
      tree.children.forEach(child => {
        elements.push(...findElementsByTagName(child as RootContent, tagName));
      });
    }

    return elements;
  }

  it('should preserve iconColor prop casing', () => {
    const TestComponent = {} as CustomComponents[string];
    const markdown = '<TestComponent iconColor="blue-500" />';
    const hast = mdxish(markdown, { components: { TestComponent } });

    const elements = findElementsByTagName(hast, 'TestComponent');
    expect(elements).toHaveLength(1);
    expect(elements[0].properties).toHaveProperty('iconColor', 'blue-500');
  });

  it('should not produce incorrect casing like iconColOr', () => {
    const TestComponent = {} as CustomComponents[string];
    const markdown = '<TestComponent iconColor="red" />';
    const hast = mdxish(markdown, { components: { TestComponent } });

    const elements = findElementsByTagName(hast, 'TestComponent');
    expect(elements).toHaveLength(1);

    // Should NOT have the buggy 'iconColOr' property
    expect(elements[0].properties).not.toHaveProperty('iconColOr');
    // Should have the correct 'iconColor' property
    expect(elements[0].properties).toHaveProperty('iconColor', 'red');
  });

  it('should handle backgroundColor prop', () => {
    const TestComponent = {} as CustomComponents[string];
    const markdown = '<TestComponent backgroundColor="#fff" />';
    const hast = mdxish(markdown, { components: { TestComponent } });

    const elements = findElementsByTagName(hast, 'TestComponent');
    expect(elements).toHaveLength(1);
    expect(elements[0].properties).toHaveProperty('backgroundColor', '#fff');
  });

  it('should handle onClick prop', () => {
    const TestComponent = {} as CustomComponents[string];
    const markdown = '<TestComponent onClick="handleClick" />';
    const hast = mdxish(markdown, { components: { TestComponent } });

    const elements = findElementsByTagName(hast, 'TestComponent');
    expect(elements).toHaveLength(1);
    expect(elements[0].properties).toHaveProperty('onClick', 'handleClick');
  });

  it('should handle className prop', () => {
    const TestComponent = {} as CustomComponents[string];
    const markdown = '<TestComponent className="my-class" />';
    const hast = mdxish(markdown, { components: { TestComponent } });

    const elements = findElementsByTagName(hast, 'TestComponent');
    expect(elements).toHaveLength(1);
    // Note: rehype stores className as an array
    expect(elements[0].properties).toHaveProperty('className');
    expect(elements[0].properties?.className).toContain('my-class');
  });

  it('should handle kebab-case props by converting to camelCase', () => {
    const TestComponent = {} as CustomComponents[string];
    const markdown = '<TestComponent data-testid="test" aria-label="label" />';
    const hast = mdxish(markdown, { components: { TestComponent } });

    const elements = findElementsByTagName(hast, 'TestComponent');
    expect(elements).toHaveLength(1);
    expect(elements[0].properties).toHaveProperty('dataTestid', 'test');
    expect(elements[0].properties).toHaveProperty('ariaLabel', 'label');
  });

  it('should handle multiple camelCase props together', () => {
    const TestComponent = {} as CustomComponents[string];
    const markdown = '<TestComponent iconColor="blue" backgroundColor="white" onClick="fn" />';
    const hast = mdxish(markdown, { components: { TestComponent } });

    const elements = findElementsByTagName(hast, 'TestComponent');
    expect(elements).toHaveLength(1);
    expect(elements[0].properties).toHaveProperty('iconColor', 'blue');
    expect(elements[0].properties).toHaveProperty('backgroundColor', 'white');
    expect(elements[0].properties).toHaveProperty('onClick', 'fn');
  });

  it('should preserve cardWidth without mangling inner boundary words', () => {
    const TestComponent = {} as CustomComponents[string];
    const markdown = '<TestComponent cardWidth="400px" />';
    const hast = mdxish(markdown, { components: { TestComponent } });

    const elements = findElementsByTagName(hast, 'TestComponent');
    expect(elements).toHaveLength(1);
    // The `id` boundary word used to match inside `Width` → `cardWidTh`
    expect(elements[0].properties).not.toHaveProperty('cardWidTh');
    expect(elements[0].properties).toHaveProperty('cardWidth', '400px');
  });

  it('should leave already-camelCased props untouched even with embedded boundaries', () => {
    const TestComponent = {} as CustomComponents[string];
    const markdown = '<TestComponent gridWidth="2" maxColumns="3" />';
    const hast = mdxish(markdown, { components: { TestComponent } });

    const elements = findElementsByTagName(hast, 'TestComponent');
    expect(elements).toHaveLength(1);
    expect(elements[0].properties).toHaveProperty('gridWidth', '2');
    expect(elements[0].properties).toHaveProperty('maxColumns', '3');
  });

  describe('template literal children', () => {
    it('passes a multi-line template literal as a raw text child, not as processed paragraphs', () => {
      const Terminal = {} as CustomComponents[string];
      const markdown = `<Terminal>{\`
  $ npx run command
  This is the response

  $ inputs start with a dollar sign
  outputs start with no prefix
\`}</Terminal>`;

      const hast = mdxish(markdown, { components: { Terminal } });
      const elements = findElementsByTagName(hast, 'Terminal');
      expect(elements).toHaveLength(1);

      // Template literal content is stored as properties.children (a bare string)
      // so hast-to-hyperscript passes it directly to React without array-wrapping,
      // matching MDX engine behaviour where {`...`} is a JS value, not a HAST node.
      expect(elements[0].children).toHaveLength(0);
      expect(elements[0].properties).toHaveProperty('children');
      expect(elements[0].properties!.children).toContain('$ npx run command');
    });

    it('still processes single-line non-expression text children through markdown', () => {
      const Callout = {} as CustomComponents[string];
      const markdown = '<Callout>**bold** text</Callout>';
      const hast = mdxish(markdown, { components: { Callout } });
      const elements = findElementsByTagName(hast, 'Callout');
      expect(elements).toHaveLength(1);

      // Single-line markdown content should still be processed
      const html = elements[0].children.map(c => (c as Element).tagName ?? '').join(',');
      expect(html).toContain('p');
    });
  });
});
