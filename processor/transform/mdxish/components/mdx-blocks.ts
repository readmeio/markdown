import type { Html, Node, Parent, RootContent } from 'mdast';
import type { MdxJsxAttribute, MdxJsxFlowElement } from 'mdast-util-mdx-jsx';
import type { Plugin } from 'unified';

import { GENERIC_MDX_COMPONENT_EXCLUDED_TAGS, INLINE_ONLY_PARENT_TYPES } from '../../../../lib/constants';
import { type ParseAttributesOptions, parseTag } from '../../../../lib/utils/mdxish/mdxish-component-tag-parser';
import { expandIndentToColumns, indentWidth, leadingIndent } from '../indentation';
import {
  createNodeValueToDocumentMapper,
  getDocumentSource,
  type MarkdownFragment,
  reparseMarkdownFragment,
} from '../parse-markdown-fragment';
import { tableTags } from '../tables/utils';
import { terminateHtmlFlowBlocks } from '../terminate-html-flow-blocks';

import {
  containsMarkdownConstruct,
  findBalancedClosingTagIndex,
  hasExpressionAttr,
  isMarkdownPromotableHtmlTag,
  isPascalCase,
  isSelfClosingInlineComponent,
  NESTED_TABLE_RE,
} from './utils';

export { parseAttributes, parseTag } from '../../../../lib/utils/mdxish/mdxish-component-tag-parser';

// Matches a JSX attribute expression (e.g. `key={i}`) anywhere in a string. One name
// char suffices for existence — `[\w-]+` backtracked quadratically over huge attributes.
const NESTED_ATTR_EXPRESSION_RE = /[\w-]\s*=\s*\{/;

// Name shape mirrors `componentTagPattern`; the lookbehind skips the inner tag
// of a legacy `<<VARIABLE>>`.
const NESTED_COMPONENT_TAG_RE = /(?<!<)<([A-Z][A-Za-z0-9_]*)[\s/>]/g;

// Whole blank lines at a component body's edges. `\n` sits inside each group so a
// match can only ever span complete lines, never part of a content line.
const LEADING_BLANK_LINES_RE = /^(?:[ \t]*\n)+/;
const TRAILING_BLANK_LINES_RE = /(?:\n[ \t]*)+$/;

// Excludes tags with dedicated transformers (`Table`, `HTMLBlock`, inline
// components), which expect their wrapper to stay raw.
const hasNestedGenericComponentTag = (content: string): boolean =>
  [...content.matchAll(NESTED_COMPONENT_TAG_RE)].some(match => !GENERIC_MDX_COMPONENT_EXCLUDED_TAGS.has(match[1]));

/**
 * Remove `columns` of leading indent from each line. Expanding the indent to spaces first lets
 * mixed tabs/spaces (and partial-tab remainders) strip cleanly while relative depth survives.
 */
const dedentLines = (lines: string[], columns: number): string[] =>
  lines.map(line => {
    const indent = leadingIndent(line);
    return expandIndentToColumns(indent).slice(columns) + line.slice(indent.length);
  });

/**
 * Strip the shared leading indentation from a component body so it parses as it would at
 * column 0, e.g. `  <p>` / `   text` -> `<p>` / ` text`. Columns still shape parsing
 * (list/blockquote continuation, table rows, the mdxComponent claim gates), and relative
 * indentation is kept so genuinely deeper content still nests. We only strip when a line
 * reaches 4 columns; shallower indents parse the same, and html blocks drop theirs after
 * parsing (`stripHtmlBlockIndent`).
 *
 * Indentation is measured in CommonMark columns (tab = up to 4), matching micromark: a
 * char count (tab = 1) under-measures tab-indented bodies so they slip the gate (#1556).
 */
function safeDeindent(text: string): string {
  const lines = text.split('\n');
  const nonEmptyLines = lines.filter(line => line.trim().length > 0);
  if (nonEmptyLines.length === 0) return text;

  const indents = nonEmptyLines.map(line => expandIndentToColumns(leadingIndent(line)).length);
  const minIndent = Math.min(...indents);
  const maxIndent = Math.max(...indents);

  if (maxIndent < 4 || minIndent === 0) return text;

  return dedentLines(lines, minIndent).join('\n');
}

/**
 * Drop the blank lines at a component body's edges, keeping the first content line's
 * indent: `.trim()` stripped that line alone, so a uniformly indented body reparsed
 * lopsided and every list item after the first nested. The trailing pattern
 * takes the last content line's newline but leaves its spaces, which are code content
 * when a fence runs into the end tag.
 */
const trimBlankEdges = (text: string): string =>
  text.replace(LEADING_BLANK_LINES_RE, '').replace(TRAILING_BLANK_LINES_RE, '');

/** The part of `parentNode.value` from `start`, with its surrounding whitespace dropped. */
const trimmedFragmentFrom = (parentNode: MarkdownFragment['parentNode'], start: number): MarkdownFragment => {
  const text = parentNode.value.slice(start);
  const rawText = text.trim();
  return { parentNode, offsetInParentNode: start + text.indexOf(rawText), rawText };
};

/**
 * Html blocks keep their line's indent in `value` (CommonMark). A body under 4 columns skips
 * `safeDeindent`, so strip it as a list item's container would and start the node at the `<`.
 * A block with a line shallower than the first is left as is, so `<pre>` and `HTMLBlock`
 * payloads keep their relative indent.
 */
const stripHtmlBlockIndent = (node: RootContent, documentSource: string) => {
  if (node.type !== 'html') return;
  const lines = node.value.split('\n');
  const indent = indentWidth(lines[0]);
  if (!indent) return;
  if (lines.some(line => line.trim() && indentWidth(line) < indent)) return;

  const contentStart = leadingIndent(lines[0]).length;
  const start = createNodeValueToDocumentMapper(node, documentSource)?.(contentStart, contentStart).start;
  if (start) node.position = { start, end: node.position.end };
  node.value = dedentLines(lines, indent).join('\n');
};

/**
 * Parse component-body markdown into mdast children. Dedenting shifts columns and
 * stales the top-level `terminateHtmlFlowBlocks` decisions, so that one preprocessor
 * re-runs here; other column-anchored fixups (compact headings, tables) do not.
 */
const parseMdChildren = (fragment: MarkdownFragment, safeMode: boolean, documentSource: string): RootContent[] => {
  const textToParse = terminateHtmlFlowBlocks(trimBlankEdges(safeDeindent(fragment.rawText)));
  const children = reparseMarkdownFragment(fragment, textToParse, { documentSource, safeMode });
  // Promote nested wrappers bottom-up so an outer wrapper sees markdown buried in a
  // child claimed whole (e.g. `<li>` in `<ol>`) before its containsMarkdownConstruct check (RM-17560).
  // eslint-disable-next-line @typescript-eslint/no-use-before-define -- mutually recursive; hoisted decl, safe at runtime
  promoteComponentBlocks({ type: 'root', children }, safeMode, documentSource);
  children.forEach(child => stripHtmlBlockIndent(child, documentSource));
  return children;
};

// Splices trailing content in as sibling nodes. parseMdChildren has already
// promoted any components nested among them (bottom-up); the main loop's
// index-based walk then reaches these spliced siblings and the original children
// they shift down, so no parent re-queue is needed. Each spliced subtree is marked
// `promoted` so the walk doesn't redundantly re-descend into it (its html is gone).
const parseSibling = (
  parent: Parent,
  index: number,
  sibling: MarkdownFragment,
  safeMode: boolean,
  documentSource: string,
  promoted: WeakSet<Node>,
) => {
  const siblingNodes = parseMdChildren(sibling, safeMode, documentSource) as Node[];
  if (siblingNodes.length > 0) {
    (parent.children as Node[]).splice(index + 1, 0, ...siblingNodes);
    siblingNodes.forEach(siblingNode => promoted.add(siblingNode));
  }
};

/**
 * Index in `contentAfterTag` of the closer the tokenizer depth-matched, so
 * `<A>…</A><A>…</A>` splits at the first `</A>`. Untokenized nodes fall back to the last closer.
 */
const componentClosingTagIndex = (
  node: Pick<Html, 'data' | 'value'>,
  contentAfterTag: string,
  bodyStart: number,
  closingTagStr: string,
): number => {
  const { trailingLength } = node.data ?? {};
  if (trailingLength !== undefined) {
    const index = node.value.length - trailingLength - closingTagStr.length - bodyStart;
    if (index >= 0 && contentAfterTag.startsWith(closingTagStr, index)) return index;
  }
  return contentAfterTag.lastIndexOf(closingTagStr);
};

interface ComponentNodeOptions {
  attributes: MdxJsxAttribute[];
  children: MdxJsxFlowElement['children'];
  endPosition?: Node['position'];
  startPosition?: Node['position'];
  tag: string;
}

// Ends the position at `consumedLength` so the component doesn't claim trailing
// content the tokenizer swallowed into the same html node.
const positionEndingAtConsumed = (
  nodePosition: Node['position'],
  value: string,
  consumedLength: number,
  documentSource: string,
): Node['position'] => {
  const toDocumentPosition = createNodeValueToDocumentMapper({ position: nodePosition, value }, documentSource);
  if (!nodePosition || !toDocumentPosition) return nodePosition;
  return { start: nodePosition.start, end: toDocumentPosition(0, consumedLength).end };
};

const createComponentNode = ({
  tag,
  attributes,
  children,
  startPosition,
  endPosition,
}: ComponentNodeOptions): MdxJsxFlowElement => ({
  type: 'mdxJsxFlowElement',
  name: tag,
  attributes,
  children,
  position: {
    start: startPosition?.start,
    end: endPosition?.end ?? startPosition?.end,
  },
});

/**
 * Transform PascalCase HTML nodes into mdxJsxFlowElement nodes.
 *
 * Remark parses unknown/custom component tags as raw HTML nodes.
 * These are the custom readme MDX syntax for components.
 * This transformer identifies these patterns and converts them to proper MDX JSX elements so they
 * can be accurately recognized and rendered later with their component definition code.
 *
 * Note: The main goal is to promote PascalCase tags to MDX elements, but we want to promote
 * normal HTML to MDX elements in some cases so they get the full custom parsing behavior.
 * E.g. tags with JSX expressions, nested components, etc.
 *
 * The mdx-component micromark tokenizer ensures that multi-line components are captured
 * as single HTML nodes, so this transformer only needs to handle two cases:
 *
 * ### 1. Self-closing tags
 * ```
 * <Component />
 * ```
 * Parsed as: `html: "<Component />"`
 *
 * ### 2. Self-contained blocks (entire component in single HTML node)
 * ```
 * <Component>
 *   content
 * </Component>
 * ```
 * Parsed as: `html: "<Component>\n  content\n</Component>"`
 * The opening tag, content, and closing tag are all captured in one HTML node
 * (guaranteed by the mdx-component tokenizer).
 */
function promoteComponentBlocks(tree: Parent, safeMode: boolean, documentSource: string): Parent {
  const stack: Parent[] = [tree];
  const parseOpts: ParseAttributesOptions = { preserveExpressionsAsText: safeMode };
  // Subtrees a nested parseMdChildren already promoted wholesale (spliced siblings):
  // re-descending them finds no html to promote, so skip them.
  const promoted = new WeakSet<Node>();

  const processChildNode = (parent: Parent, index: number) => {
    const node = parent.children[index];
    if (!node) return;
    // Descend into container nodes (lists, blockquotes, …) so their html children
    // are reached — unless the subtree was already promoted upstream.
    if ('children' in node && Array.isArray(node.children) && !promoted.has(node)) {
      stack.push(node as Parent);
    }

    // Only html nodes can be an unparsed MDX component.
    const value = (node as { value?: string }).value;
    if (node.type !== 'html' || typeof value !== 'string') return;

    const trimmed = value.trim();
    const parsed = parseTag(trimmed, parseOpts);
    if (!parsed) return;

    const { tag, attributes, selfClosing, contentAfterTag = '' } = parsed;

    // Offsets so consumed-length math maps back onto the node's real source.
    const leadingWhitespace = value.length - value.trimStart().length;
    const openingTagEnd = trimmed.length - contentAfterTag.length;
    const bodyStart = leadingWhitespace + openingTagEnd;
    const parentNode = { position: node.position, value };

    // A block `<NoTranslate>` arrives here whole. An inline one stays with the inline pass.
    // So does a self-closing one alone on a line, which parse5 would leave open.
    const isBlockForm =
      !INLINE_ONLY_PARENT_TYPES.has(parent.type) &&
      (isSelfClosingInlineComponent(tag, selfClosing) || (!!node.data?.tokenized && !selfClosing));
    if (GENERIC_MDX_COMPONENT_EXCLUDED_TAGS.has(tag) && !isBlockForm) return; // owned by dedicated transformers

    const isPascal = isPascalCase(tag);

    // ==== SPECIAL CASES TO PROMOTE NORMAL HTML TO MDX ELEMENTS ====

    // Lowercase inline tags with `{…}` attributes belong to
    // mdxishInlineComponentBlocks; leave them as html for that pass. PascalCase
    // components stay flow-level even when inline (ReadMe's component model).
    if (!isPascal && parent.type === 'paragraph') return;

    // A lowercase wrapper is only promoted when it (or a descendant) carries a
    // JSX expression or nests a component; otherwise it would swallow that inner
    // JSX/component as literal text that rehype-raw's parse5 pass can't handle.
    // Table-structural wrappers are excluded from both — `mdxishTables` re-parses
    // those, so a `{…}` in a cell (e.g. `<code>--depth={n}</code>`) must not
    // accidentally promote the table to an MDX element prematurely.
    const isTableStructuralTag = tag === 'table' || tableTags.has(tag);
    const hasNestedExpressionAttr =
      !selfClosing && !isTableStructuralTag && NESTED_ATTR_EXPRESSION_RE.test(contentAfterTag);
    const hasNestedComponentTag =
      !selfClosing && !isTableStructuralTag && hasNestedGenericComponentTag(contentAfterTag);

    // Promotion: By default commonmark doesn't parse markdown in single line HTML tags (e.g. <div>**bold**</div>)
    // To support that, we try to promote them to MDX elements so the markdown gets parsed
    const isPlainLowercaseHtml =
      !isPascal && !hasExpressionAttr(attributes) && !hasNestedExpressionAttr && !hasNestedComponentTag;
    const plainClosingTagIndex =
      isPlainLowercaseHtml && !selfClosing && isMarkdownPromotableHtmlTag(tag) && !NESTED_TABLE_RE.test(contentAfterTag)
        ? findBalancedClosingTagIndex(contentAfterTag, tag)
        : -1;
    if (isPlainLowercaseHtml && plainClosingTagIndex < 0) return;

    const closingTagStr = `</${tag}>`;

    // Case 1: Self-closing tag
    if (selfClosing) {
      const remainingContent = contentAfterTag.trim();
      const componentNode = createComponentNode({
        tag,
        attributes,
        children: [],
        startPosition: node.position,
        // Without trailing content the whole node position is correct; with it, end at the tag.
        endPosition: remainingContent
          ? positionEndingAtConsumed(node.position, value, bodyStart, documentSource)
          : node.position,
      });
      parent.children.splice(index, 1, componentNode);

      if (remainingContent) {
        parseSibling(parent, index, trimmedFragmentFrom(parentNode, bodyStart), safeMode, documentSource, promoted);
      }
      return;
    }

    // Case 2: Self-contained block (closing tag in content)
    const closingTagIndex = isPlainLowercaseHtml
      ? plainClosingTagIndex
      : componentClosingTagIndex(node, contentAfterTag, bodyStart, closingTagStr);
    if (closingTagIndex >= 0) {
      // Left as authored: parseMdChildren needs the original columns to dedent by, and
      // it clears the blank edges itself.
      const componentInnerContent = contentAfterTag.substring(0, closingTagIndex);
      const closeEnd = bodyStart + closingTagIndex + closingTagStr.length;
      const contentAfterClose = value.slice(closeEnd).trim();
      let parsedChildren: MdxJsxFlowElement['children'] = [];
      if (componentInnerContent.trim()) {
        try {
          const body = { parentNode, offsetInParentNode: bodyStart, rawText: componentInnerContent };
          parsedChildren = parseMdChildren(body, safeMode, documentSource) as MdxJsxFlowElement['children'];
        } catch (error) {
          // Plain HTML bodies can hold anything (e.g. stray braces the strict
          // expression parser rejects) — keep the node raw instead of throwing.
          if (isPlainLowercaseHtml) return;
          throw error;
        }
      }
      if (isPlainLowercaseHtml && !containsMarkdownConstruct(parsedChildren)) return;
      // Lowercase tags are usually inline; unwrap a sole paragraph so their
      // phrasing content isn't spuriously block-wrapped.
      let unwrappedSoleParagraph = false;
      if (!isPascal && parsedChildren.length === 1 && parsedChildren[0].type === 'paragraph') {
        parsedChildren = (parsedChildren[0] as Parent).children as MdxJsxFlowElement['children'];
        unwrappedSoleParagraph = true;
      }
      // Without trailing content the whole node position is correct; with it, end at the closing tag.
      let endPosition = node.position;
      if (contentAfterClose) {
        endPosition = positionEndingAtConsumed(node.position, value, closeEnd, documentSource);
      }
      const componentNode = createComponentNode({
        tag,
        attributes,
        children: parsedChildren,
        startPosition: node.position,
        endPosition,
      });
      parent.children.splice(index, 1, componentNode);

      // The unwrap reparented the children out of their paragraph, so re-walk them
      // since the children HTML may contain promotable syntax (e.g. `{…}`-attr tags)
      if (unwrappedSoleParagraph) {
        stack.push(componentNode as Parent);
      }

      // Trailing content after the close becomes siblings; parseMdChildren has
      // already promoted any components nested inside both sides, so the promoted
      // subtree itself needs no re-queue.
      if (contentAfterClose) {
        parseSibling(parent, index, trimmedFragmentFrom(parentNode, closeEnd), safeMode, documentSource, promoted);
      }
    }
  };

  // Depth-first so nodes keep their source order. Index-based (not forEach) and
  // re-reading length each step: parseSibling splices siblings in mid-iteration, and
  // those — plus the original children they shift down — must all stay eligible.
  while (stack.length) {
    const parent = stack.pop();
    if (parent?.children) {
      for (let index = 0; index < parent.children.length; index += 1) {
        processChildNode(parent, index);
      }
    }
  }

  return tree;
}

const mdxishMdxComponentBlocks: Plugin<[{ safeMode?: boolean }?], Parent> =
  (opts = {}) =>
  (tree, file) => {
    return promoteComponentBlocks(tree, !!opts.safeMode, getDocumentSource(file));
  };

export default mdxishMdxComponentBlocks;
