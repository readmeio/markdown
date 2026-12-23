import type { Element, ElementContent, Nodes, Root, Text } from 'hast';
import type { Transformer } from 'unified';

import { findInlineEmoji, INLINE_EMOJI_CLASS } from '../../lib/inline-emoji';
import { STANDARD_HTML_TAGS } from '../../utils/common-html-words';

/** Elements whose text is code, or that can't hold a span. */
const SKIPPED_TAGS = new Set([
  'code',
  'kbd',
  'math',
  'option',
  'pre',
  'samp',
  'script',
  'style',
  'svg',
  'textarea',
  'title',
]);

const getTagName = (node: Nodes): string | undefined => {
  if (node.type === 'element') return node.tagName;
  if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') return node.name ?? undefined;
  return undefined;
};

const wrapText = (node: Text): ElementContent[] => {
  const matches = findInlineEmoji(node.value);
  if (!matches.length) return [node];

  const wrapped: ElementContent[] = [];
  let end = 0;
  matches.forEach(({ index, value }) => {
    if (index > end) wrapped.push({ type: 'text', value: node.value.slice(end, index) });
    wrapped.push({
      type: 'element',
      tagName: 'span',
      properties: { className: [INLINE_EMOJI_CLASS] },
      children: [{ type: 'text', value }],
    } satisfies Element);
    end = index + value.length;
  });
  if (end < node.value.length) wrapped.push({ type: 'text', value: node.value.slice(end) });

  return wrapped;
};

/**
 * Wraps the emoji in body text in a span, so CSS can correct how WebKit draws them.
 * Returns a copy, since callers keep references to the original's headings.
 */
export const wrapInlineEmoji = <T extends Nodes>(node: T): T => {
  if (!('children' in node)) return node;

  const tagName = getTagName(node);
  if (tagName && SKIPPED_TAGS.has(tagName)) return node;

  // Components can read their children as a string, like Glossary does for its term.
  const canWrapText = !tagName || STANDARD_HTML_TAGS.has(tagName);
  const children = (node.children as Nodes[]).flatMap((child): Nodes[] =>
    child.type === 'text' && canWrapText ? wrapText(child) : [wrapInlineEmoji(child)],
  );

  return { ...node, children } as T;
};

/** Rehype plugin for `wrapInlineEmoji`. Runs last, so the TOC and sanitizer don't see the spans. */
export const rehypeWrapInlineEmoji = (): Transformer<Root, Root> => tree => wrapInlineEmoji(tree);
