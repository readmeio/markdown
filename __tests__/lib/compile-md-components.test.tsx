import { render } from '@testing-library/react';
import React from 'react';

import { compile, run } from '../../index';

const renderMd = (doc: string, format: 'md' | 'mdx' = 'md') => {
  const mod = run(compile(doc, { format, copyButtons: true }), {
    terms: [{ term: 'token', definition: 'A bearer credential.' }],
  });
  return render(React.createElement(mod.default)).container;
};

describe("compile { format: 'md' } readme components", () => {
  it.each([
    ['📘', 'info'],
    ['🚧', 'warn'],
    ['👍', 'okay'],
    ['❗️', 'error'],
  ])('renders a %s blockquote as a %s callout', (emoji, theme) => {
    const container = renderMd(`> ${emoji} Title\n> \n> Body`);
    const callout = container.querySelector(`blockquote.callout.callout_${theme}`);

    expect(callout?.querySelector('.callout-icon')).toHaveTextContent(emoji);
    expect(callout?.querySelector('h3')).toHaveTextContent('Title');
    expect(callout?.querySelector('p')).toHaveTextContent('Body');
  });

  it('renders a title-only callout', () => {
    const container = renderMd('> 📘 Just a title');

    expect(container.querySelector('blockquote.callout_info h3')).toHaveTextContent('Just a title');
  });

  it('keeps a body-only callout heading empty', () => {
    const container = renderMd('> ❗️\n> \n> Body');

    expect(container.querySelector('blockquote.callout_error .callout-heading.empty')).not.toBeNull();
  });

  it('matches mdx output for a callout', () => {
    const doc = '> 🚧 Careful\n> \n> Body';

    expect(renderMd(doc).querySelector('blockquote')?.className).toBe(
      renderMd(doc, 'mdx').querySelector('blockquote')?.className,
    );
  });

  it('renders adjacent fences as code tabs', () => {
    const container = renderMd('```js Node\na\n```\n```python\nb\n```');
    const tabs = [...container.querySelectorAll('.CodeTabs-toolbar button')].map(b => b.textContent);

    expect(tabs).toStrictEqual(['Node', 'Python']);
    expect(container.querySelectorAll('.CodeTabs-inner code.lang-python')).toHaveLength(1);
  });

  it('renders a single fence with a lang in code tabs with a copy button', () => {
    const container = renderMd('```js\nsingle\n```');

    expect(container.querySelector('.CodeTabs-toolbar button')).toHaveTextContent('JavaScript');
    expect(container.querySelector('.rdmd-code-copy')).not.toBeNull();
  });

  it('renders <Glossary> as a glossary term', () => {
    const container = renderMd('An <Glossary>token</Glossary> here.');

    expect(container.querySelector('.GlossaryItem-trigger')).toHaveTextContent('token');
  });
});

describe("compile { format: 'md' } component sanitization", () => {
  it.each([
    ['<script>', '<script>alert(1)</script>', 'script'],
    ['<iframe>', '<iframe src="https://example.com"></iframe>', 'iframe'],
    ['<style>', '<style>body{}</style>', 'style'],
    ['<form>', '<form action="/x"><input></form>', 'form'],
    ['<meta>', '<meta http-equiv="refresh" content="0">', 'meta'],
    ['<base>', '<base href="https://evil.test">', 'base'],
  ])('strips %s', (_, doc, selector) => {
    expect(renderMd(doc).querySelector(selector)).toBeNull();
  });

  it('strips handlers, styles, and javascript: links', () => {
    const container = renderMd(
      '<b onclick="alert(1)" style="color:red">b</b> <a href="javascript:alert(1)">h</a> [m](javascript:alert(1))',
    );

    expect(container.querySelector('[onclick], [style]')).toBeNull();
    container.querySelectorAll('a').forEach(a => expect(a.getAttribute('href') ?? '').not.toMatch(/javascript/i));
  });

  it.each([
    '<Callout onclick="alert(1)" style="color:red" icon="📘">\nraw\n</Callout>',
    '<callout icon="x" onclick="alert(1)">\nraw\n</callout>',
  ])('keeps only inert props on raw callout %s', doc => {
    const container = renderMd(doc);

    expect(container.querySelector('blockquote.callout')).not.toBeNull();
    expect(container.querySelector('[onclick], [style]')).toBeNull();
  });

  it('leaves an inline or unclosed <Callout> in prose as text', () => {
    const container = renderMd('Use the <Callout> component or <callout icon="x">inline</callout> here.');

    expect(container.querySelector('blockquote')).toBeNull();
    expect(container.querySelector('p')).toHaveTextContent('Use the component or inline here.');
  });

  it.each(['x <em><callout>y</callout></em>', 'a <span><callout>b</callout></span>'])(
    'leaves a <callout> nested in a paragraph as text: %s',
    doc => {
      expect(renderMd(doc).querySelector('blockquote')).toBeNull();
    },
  );

  it('drops an unknown callout theme', () => {
    const container = renderMd('<callout theme="info fixed inset-0 z-50">\nx\n</callout>');

    expect(container.querySelector('blockquote')?.className).toBe('callout callout_default');
  });

  it.each(['fa x hidden', 'fa-book', 'fad fa-book', '📘 hidden'])('drops a non-emoji callout icon: %s', icon => {
    const container = renderMd(`<callout icon="${icon}" theme="info">\nx\n</callout>`);

    expect(container.querySelector('blockquote.callout_info')).not.toBeNull();
    expect(container.querySelector('.callout-icon')).toBeNull();
  });

  it('unwraps raw <codetabs> without pre children', () => {
    const container = renderMd('<codetabs onclick="alert(1)">x</codetabs><codetabs></codetabs>');

    expect(container.querySelector('.CodeTabs')).toBeNull();
    expect(container.querySelector('[onclick]')).toBeNull();
  });

  it('unwraps <Glossary> that wraps markup', () => {
    const container = renderMd('<Glossary><img src="x" onerror="alert(1)"></Glossary>');

    expect(container.querySelector('.GlossaryItem-trigger')).toBeNull();
    expect(container.querySelector('[onerror]')).toBeNull();
  });

  it('sanitizes HTML inside a callout body', () => {
    const container = renderMd(
      '> 🚧 W\n> \n> <img src="x" onerror="alert(1)"> <a href="javascript:alert(1)">x</a><script>alert(1)</script>',
    );

    expect(container.querySelector('blockquote.callout_warn')).not.toBeNull();
    expect(container.querySelector('[onerror], script')).toBeNull();
    expect(container.querySelector('blockquote a')?.getAttribute('href') ?? '').not.toMatch(/javascript/i);
  });
});
