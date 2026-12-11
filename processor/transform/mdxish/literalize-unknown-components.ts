import type { CustomComponents } from '../../../types';
import type { Html, Nodes, Paragraph, Parent, Root, RootContent, Text } from 'mdast';
import type { MdxJsxFlowElement, MdxJsxTextElement } from 'mdast-util-mdx-jsx';
import type { Transformer } from 'unified';

import { phrasing } from 'mdast-util-phrasing';

import { INLINE_ONLY_PARENT_TYPES } from '../../../lib/constants';
import { parseTag } from '../../../lib/utils/mdxish/mdxish-component-tag-parser';
import { isUnknownComponentName } from '../../../lib/utils/mdxish/mdxish-get-component-name';
import { FOREIGN_CONTENT_TAGS } from '../../../utils/common-html-words';

interface Options {
  components: CustomComponents;
}

const HTML_TAG = /^<(\/?)([A-Za-z][\w.:-]*)/;
const FOREIGN_CONTENT_ROOTS = new Set<string>(FOREIGN_CONTENT_TAGS);
const FOREIGN_TAG = new RegExp(`<(/?)(${FOREIGN_CONTENT_TAGS.join('|')})\\b[^>]*?(/?)>`, 'gi');

const isHtml = (node: Nodes): node is Html => node.type === 'html';

const isParent = (node: Nodes): node is Parent & Nodes => 'children' in node;

const isMdxJsxElement = (node: Nodes): node is MdxJsxFlowElement | MdxJsxTextElement =>
  node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement';

const isForeignRoot = (node: Nodes) => isMdxJsxElement(node) && !!node.name && FOREIGN_CONTENT_ROOTS.has(node.name);

/** Flow parents need literal text wrapped in a paragraph; phrasing parents take it bare. */
const isFlowParent = (parent: Parent) =>
  !INLINE_ONLY_PARENT_TYPES.has(parent.type) &&
  parent.type !== 'mdxJsxTextElement' &&
  !parent.children.some(child => phrasing(child));

/**
 * Mirrors the unknown-component removal in rehypeMdxishComponents: an exact lowercase
 * `<name>` opener is kept as an HTML element; lowercase closers are left to parse5.
 */
function isUnknownHtmlTag(node: Html, components: CustomComponents): boolean {
  const match = HTML_TAG.exec(node.value);
  if (!match) return false;
  const [, closing, name] = match;
  const lower = name.toLowerCase();
  if (closing ? name === lower : node.value.startsWith(`<${lower}>`)) return false;
  return isUnknownComponentName(name, components);
}

/** Net `<svg>`/`<math>` opens in an html node; a whole block nets to 0, a lone opener to 1. */
function foreignDepthDelta(node: Html): number {
  return [...node.value.matchAll(FOREIGN_TAG)].reduce((depth, [, closing, , selfClosing]) => {
    if (closing) return depth - 1;
    return selfClosing ? depth : depth + 1;
  }, 0);
}

/** The element's own opening and closing tag source, without children or container prefixes. */
function tagSource(node: MdxJsxFlowElement | MdxJsxTextElement, source: string): [string, string] {
  const name = node.name ?? '';
  const fallback: [string, string] = [`<${name}>`, node.children.length ? `</${name}>` : ''];
  const { start, end } = node.position ?? {};
  if (start?.offset === undefined || end?.offset === undefined) return fallback;

  const raw = source.slice(start.offset, end.offset);
  const parsed = raw.startsWith(`<${name}`) ? parseTag(raw) : null;
  if (!parsed) return fallback;

  const opener = raw.slice(0, raw.length - parsed.contentAfterTag.length);
  const closeAt = parsed.selfClosing ? -1 : raw.lastIndexOf(`</${name}`);
  const closer = closeAt >= opener.length ? raw.slice(closeAt, raw.indexOf('>', closeAt) + 1) : '';
  return [opener, closer];
}

function literalizeChildren(parent: Parent, components: CustomComponents, source: string): RootContent[] {
  const wrap = isFlowParent(parent);
  const toText = (value: string, position?: Text['position']): RootContent[] => {
    if (!value) return [];
    const text: Text = { type: 'text', value, position };
    return wrap ? [{ type: 'paragraph', children: [text], position } satisfies Paragraph] : [text];
  };

  let foreignDepth = 0;
  return parent.children.flatMap((child: RootContent): RootContent[] => {
    const insideForeign = foreignDepth > 0;
    if (isHtml(child)) {
      foreignDepth = Math.max(0, foreignDepth + foreignDepthDelta(child));
      return insideForeign || !isUnknownHtmlTag(child, components) ? [child] : toText(child.value, child.position);
    }
    if (insideForeign || isForeignRoot(child)) return [child];

    if (isMdxJsxElement(child) && child.name && isUnknownComponentName(child.name, components)) {
      const [opener, closer] = tagSource(child, source);
      const children = literalizeChildren({ ...parent, children: child.children }, components, source);
      return [...toText(opener), ...children, ...toText(closer)];
    }

    if (isParent(child)) child.children = literalizeChildren(child, components, source);
    return [child];
  });
}

/**
 * Safe mode: render unknown component tags (e.g. `List<String>`) as their source text.
 * Otherwise parse5 nests the rest of the block inside them, and the unknown-component
 * removal in rehypeMdxishComponents deletes that text along with the tag.
 */
const literalizeUnknownComponents =
  ({ components }: Options): Transformer<Root, Root> =>
  (tree, file) => {
    tree.children = literalizeChildren(tree, components, String(file.value));
  };

export default literalizeUnknownComponents;
