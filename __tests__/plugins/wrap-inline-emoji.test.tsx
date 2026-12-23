import type { RMDXModule } from '../../types';

import { render } from '@testing-library/react';
import { h } from 'hastscript';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { compile, mdxish, plain, renderMdxish, run } from '../../lib';
import { wrapInlineEmoji } from '../../processor/plugin/wrap-inline-emoji';

const engines: [string, (md: string) => RMDXModule][] = [
  ['mdx', md => run(compile(md))],
  ['md', md => run(compile(md, { format: 'md' }))],
  ['mdxish', md => renderMdxish(mdxish(md))],
];

const mount = (mod: RMDXModule) => {
  const { default: Content } = mod;
  return render(<Content />).container;
};

const wrapped = (container: Element) =>
  Array.from(container.querySelectorAll('span.rm-InlineEmoji'), span => span.textContent);

describe('wrapInlineEmoji', () => {
  it('leaves the original tree alone', () => {
    const tree = h('p', 'a ✅');
    const before = structuredClone(tree);

    expect(wrapInlineEmoji(tree)).toStrictEqual(h('p', ['a ', h('span.rm-InlineEmoji', '✅')]));
    expect(tree).toStrictEqual(before);
  });

  describe.each(engines)('%s', (_engine, renderMd) => {
    it.each([
      ['a paragraph', 'Hi✅!', 'Hi✅!'],
      ['a heading', '### Hi ✅', 'Hi ✅'],
      ['a list', '- one ✅', 'one ✅'],
      ['bold text in a link', '[**go ✅**](https://example.com)', 'go ✅'],
      ['a table cell', '| a |\n| - |\n| ✅ |', '✅'],
    ])('wraps an emoji in %s and keeps the text', (_place, md, text) => {
      const container = mount(renderMd(md));

      expect(wrapped(container)).toStrictEqual(['✅']);
      expect(container.textContent).toContain(text);
    });

    it('keeps the emoji in the label of a heading link', () => {
      const link = mount(renderMd('### Hi ✅ **there**')).querySelector('.heading-anchor-icon');

      expect(link).toHaveAttribute('aria-label', 'Skip link to Hi ✅ there');
    });

    it('leaves code alone', () => {
      expect(wrapped(mount(renderMd('`✅`\n\n```js\n✅\n```')))).toStrictEqual([]);
    });

    it('leaves plain text symbols alone', () => {
      expect(wrapped(mount(renderMd('ReadMe™ © 2026')))).toStrictEqual([]);
    });
  });

  // `md` format parses neither shortcodes in components nor components themselves
  describe.each(engines.filter(([engine]) => engine !== 'md'))('%s components', (_engine, renderMd) => {
    it('wraps a shortcode emoji', () => {
      expect(wrapped(mount(renderMd('Ship it :rocket: now')))).toStrictEqual(['🚀']);
    });

    it('wraps a callout body but not its icon', () => {
      const container = mount(renderMd('<Callout icon="📘" theme="info">\n### T 🚀\n\nbody ✅\n</Callout>'));

      expect(wrapped(container)).toStrictEqual(['🚀', '✅']);
      expect(container.querySelector('.callout-icon')).toHaveTextContent('📘');
    });

    it('leaves text directly inside a component alone', () => {
      expect(wrapped(mount(renderMd('Use the <Glossary>✅ term</Glossary> here')))).toStrictEqual([]);
    });
  });

  it('keeps the spans out of the mdxish tree that plain text is read from', () => {
    expect(plain(mdxish('Hi✅!'))).toBe('Hi✅!');
  });
});
