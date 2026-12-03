import type { RMDXModule } from '../../types';

import { render } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { compile, mdxish, run } from '../../lib';
import renderMdxish from '../../lib/renderMdxish';

const HostLink = ({ children, href, ...props }: React.ComponentProps<'a'>) => (
  <a {...props} data-host-link href={`/zh${href}`}>
    {children}
  </a>
);
const host = { a: { default: HostLink } as unknown as RMDXModule };

const engines = [
  ['mdx', (doc: string, components = {}) => run(compile(doc), { components }).default] as const,
  [
    'mdxish',
    (doc: string, components = {}) => renderMdxish(mdxish(doc, { components }), { components }).default,
  ] as const,
];

const card = (anchor: string) =>
  `export const Card = ({ href, ...rest }) => ${anchor};\n\n<Card href="/docs/aiagent" />\n`;

const renderAnchor = (Content: React.ComponentType) => {
  const { container } = render(<Content />);
  return container.querySelector('a');
};

// RM-20007: a custom component's plain <a> skipped the host's link handling and lost the docs language.
describe('overridable anchors', () => {
  describe.each(engines)('%s engine', (_, toContent) => {
    it('renders a custom component <a href> as the host link', () => {
      const link = renderAnchor(toContent(card('<a className="Card" href={href}>Agent</a>'), host));

      expect(link).toHaveAttribute('href', '/zh/docs/aiagent');
      expect(link).toHaveAttribute('data-host-link');
      expect(link).toHaveClass('Card');
    });

    it('keeps the href when the host has no link component', () => {
      const link = renderAnchor(toContent(card('<a href={href}>Agent</a>')));

      expect(link).toHaveAttribute('href', '/docs/aiagent');
    });

    it('leaves an anchor without an href alone', () => {
      const link = renderAnchor(toContent(card('<a name="top">Agent</a>'), host));

      expect(link).not.toHaveAttribute('data-host-link');
      expect(link).not.toHaveAttribute('href');
    });

    it('leaves an anchor with a ref alone', () => {
      const link = renderAnchor(toContent(card('<a ref={() => {}} href={href}>Agent</a>'), host));

      expect(link).not.toHaveAttribute('data-host-link');
      expect(link).toHaveAttribute('href', '/docs/aiagent');
    });

    it('renders an anchor whose href comes from spread props as the host link', () => {
      const doc = 'export const Card = props => <a {...props}>Agent</a>;\n\n<Card href="/docs/aiagent" />\n';
      const link = renderAnchor(toContent(doc, host));

      expect(link).toHaveAttribute('href', '/zh/docs/aiagent');
    });

    it.each(['null', 'undefined'])('renders a plain anchor when the href is %s', href => {
      const link = renderAnchor(toContent(card(`<a href={${href}}>Agent</a>`), host));

      expect(link).not.toHaveAttribute('data-host-link');
      expect(link).not.toHaveAttribute('href');
    });

    it('does not crash on a null href when the host has no link component', () => {
      const link = renderAnchor(toContent(card('<a href={null}>Agent</a>')));

      expect(link).toHaveTextContent('Agent');
    });

    it('applies the host link once when the component is used in an expression', () => {
      const doc = 'export const Card = () => <a href="/docs/aiagent">Agent</a>;\n\n{<Card />}\n';
      const link = renderAnchor(toContent(doc, host));

      expect(link).toHaveAttribute('href', '/zh/docs/aiagent');
    });
  });

  it('falls back to a plain anchor when the mdx provider has no `a`', () => {
    const { default: Content } = run(compile(card('<a href={href}>Agent</a>')), { useMDXComponents: () => ({}) });
    const link = renderAnchor(Content);

    expect(link).toHaveAttribute('href', '/docs/aiagent');
    expect(link).not.toHaveAttribute('target');
  });

  it('is not shadowed by an mdxish export named _components', () => {
    const doc = `export const _components = {};\n\n${card('<a href={href}>Agent</a>')}`;
    const link = renderAnchor(renderMdxish(mdxish(doc, { components: host }), { components: host }).default);

    expect(link).toHaveAttribute('data-host-link');
  });
});
