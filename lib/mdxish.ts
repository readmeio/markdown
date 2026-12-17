import type { CustomComponents, Variables } from '../types';
import type { Root } from 'hast';
import type { Root as MdastRoot } from 'mdast';
import type { Options as StringifyOptions } from 'remark-stringify';
import type { PluggableList } from 'unified';

import { mdxExpressionToMarkdown } from 'mdast-util-mdx-expression';
import { mdxJsxToMarkdown } from 'mdast-util-mdx-jsx';
import { mdxjsEsmToMarkdown } from 'mdast-util-mdxjs-esm';
import rehypeRaw from 'rehype-raw';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import remarkStringify from 'remark-stringify';
import { unified } from 'unified';
import { VFile } from 'vfile';

import { mdxishCompilers } from '../processor/compile';
import { DEFAULT_BULLET } from '../processor/compile/list';
import { rehypeFlattenTableCellParagraphs } from '../processor/plugin/flatten-table-cell-paragraphs';
import hardBreaks from '../processor/plugin/hard-breaks';
import { rehypeMdxishComponents } from '../processor/plugin/mdxish-components';
import { mdxComponentHandlers } from '../processor/plugin/mdxish-handlers';
import { rehypeStripTags } from '../processor/plugin/strip-tags';
import { rehypeWrapTableRows } from '../processor/plugin/wrap-table-rows';
import calloutTransformer from '../processor/transform/callouts';
import codeTabsTransformer from '../processor/transform/code-tabs';
import embedTransformer from '../processor/transform/embeds';
import imageTransformer from '../processor/transform/images';
import mdxishAnchorToJsx from '../processor/transform/mdxish/anchor-to-jsx';
import mdxishCalloutToJsx from '../processor/transform/mdxish/callout-to-jsx';
import { closeSelfClosingHtmlTags } from '../processor/transform/mdxish/close-self-closing-html-tags';
import { collapseForeignContentBlankLines } from '../processor/transform/mdxish/collapse-foreign-content-blank-lines';
import mdxishInlineMdxHtmlBlocks from '../processor/transform/mdxish/components/inline-html';
import mdxishInlineMdxComponents from '../processor/transform/mdxish/components/inline-mdx-blocks';
import mdxishMdxComponentBlocks from '../processor/transform/mdxish/components/mdx-blocks';
import evaluateExports from '../processor/transform/mdxish/evaluate-exports';
import evaluateExpressions from '../processor/transform/mdxish/evaluate-expressions';
import evaluateStyleBlockExpressions from '../processor/transform/mdxish/evaluate-style-block-expressions';
import mdxishFileDownloadToJsx from '../processor/transform/mdxish/file-download-to-jsx';
import headingIdsTransformer from '../processor/transform/mdxish/heading-ids';
import generateSlugForHeadings from '../processor/transform/mdxish/heading-slugs';
import mdxishImagesToJsx from '../processor/transform/mdxish/images-to-jsx';
import mdxishInlineWrappersToJsx from '../processor/transform/mdxish/inline-wrappers-to-jsx';
import magicBlockTransformer from '../processor/transform/mdxish/magic-blocks/magic-block-transformer';
import mdxishHtmlBlocks from '../processor/transform/mdxish/mdxish-html-blocks';
import mdxishJsxToMdast from '../processor/transform/mdxish/mdxish-jsx-to-mdast';
import mdxishMermaidTransformer from '../processor/transform/mdxish/mdxish-mermaid';
import mdxishNoTranslateToJsx from '../processor/transform/mdxish/no-translate-to-jsx';
import { normalizeClosingTagWhitespace } from '../processor/transform/mdxish/normalize-closing-tag-whitespace';
import { normalizeCompactHeadings } from '../processor/transform/mdxish/normalize-compact-headings';
import normalizeEmphasisAST from '../processor/transform/mdxish/normalize-malformed-md-syntax';
import normalizeMdxJsxNodes from '../processor/transform/mdxish/normalize-mdx-jsx-nodes';
import { removeJSXComments } from '../processor/transform/mdxish/remove-jsx-comments';
import { repairMistakenTableClosers } from '../processor/transform/mdxish/repair-mistaken-table-closers';
import resolveDeferredAttributeExpressionProps from '../processor/transform/mdxish/resolve-deferred-attribute-expression-props';
import {
  preserveBooleanProperties,
  restoreBooleanProperties,
} from '../processor/transform/mdxish/retain-boolean-attributes';
import mdxishTables from '../processor/transform/mdxish/tables/mdxish-tables';
import mdxishTablesToJsx from '../processor/transform/mdxish/tables/mdxish-tables-to-jsx';
import { normalizeTableSeparator } from '../processor/transform/mdxish/tables/normalize-table-separator';
import { terminateHtmlFlowBlocks } from '../processor/transform/mdxish/terminate-html-flow-blocks';
import unwrapPins from '../processor/transform/mdxish/unwrap-pins';
import variablesCodeResolver from '../processor/transform/mdxish/variables-code';
import variablesTextTransformer from '../processor/transform/mdxish/variables-text';
import noTranslateBlocksToDiv from '../processor/transform/no-translate-blocks';
import tailwindTransformer from '../processor/transform/tailwind';

import { FEATURES, mdxishExtensions } from './micromark/mdxish-extensions';
import { loadComponents } from './utils/mdxish/mdxish-load-components';
import { protectCodeBlocks, restoreCodeBlocks } from './utils/mdxish/protect-code-blocks';

export interface MdxishOpts {
  components?: CustomComponents;
  /**
   * Whether a single newline (\n) renders as a `<br>`. Defaults to `true`, matching legacy rdmd.
   * Turn it off for CommonMark semantics, where only a blank line breaks — what content
   * soft-wrapped to a line-length limit (OpenAPI descriptions, linted markdown) expects.
   *
   * Only applies to `mdxish()`; `mdxishAstProcessor` never hard-breaks its MDAST.
   * There's no use for it right now but it can be revisited if needed.
   */
  hardBreaks?: boolean;
  newEditorTypes?: boolean;
  /**
   * When enabled, the pipeline ignores all expression syntax `{...}`.
   * This disables:
   * - JSX attribute expression evaluation (e.g., `href={baseUrl}`)
   * - MDX expression parsing (e.g., `{1 + 1}`)
   * - Expression node evaluation
   *
   * Expressions will remain as literal text in the output.
   */
  safeMode?: boolean;
  /**
   * Strip content that would execute in the page (currently `<script>`
   * elements, whether written as a literal tag or as JSX inside an export).
   * Defaults to `false` to preserve existing rendering for callers that may
   * rely on raw HTML; opt in per project.
   */
  sanitize?: boolean;
  useTailwind?: boolean;
  variables?: Variables;
}

const defaultTransformers: PluggableList = [
  [calloutTransformer, { isMdxish: true }],
  codeTabsTransformer,
  embedTransformer,
];

/**
 * Preprocessing pipeline: applies string-level transformations to work around
 * CommonMark/remark limitations and reach parity with legacy (rdmd) rendering.
 *
 * Runs a series of string-level transformations before micromark/remark parsing:
 * 1. Canonicalize closing tags with stray whitespace (e.g., `</ td >` → `</td>`)
 * 2. Repair mistyped table closers (a bare second `<table>` meant as `</table>`)
 * 3. Normalize malformed table separator syntax (e.g., `|: ---` → `| :---`)
 * 4. Collapse blank lines inside `<svg>`/`<math>` so their children aren't fragmented
 * 5. Terminate HTML flow blocks so subsequent content isn't swallowed
 * 6. Close invalid "self-closing" HTML tags (e.g., `<i />` → `<i></i>`)
 * 7. Normalize compact ATX headings (e.g., `#Heading` → `# Heading`)
 */
function preprocessContent(content: string) {
  // Runs first so `jsxTable` sees a literal `</table>` (and the HTML-line
  // classification in `terminateHtmlFlowBlocks` is accurate)
  let result = normalizeClosingTagWhitespace(content);
  result = repairMistakenTableClosers(result);
  result = normalizeTableSeparator(result);
  // Before terminateHtmlFlowBlocks: a blank line inside an <svg>/<math> island
  // would otherwise fragment it (children spill out as an indented code block once
  // a wrapper re-parses its deindented body — #1545).
  result = collapseForeignContentBlankLines(result);
  result = terminateHtmlFlowBlocks(result);
  result = closeSelfClosingHtmlTags(result);
  result = normalizeCompactHeadings(result);

  return result;
}

export function mdxishAstProcessor(mdContent: string, opts: MdxishOpts = {}) {
  const {
    components: userComponents = {},
    hardBreaks: enableHardBreaks = true,
    newEditorTypes = false,
    safeMode = false,
    useTailwind,
  } = opts;

  const components: CustomComponents = {
    ...loadComponents(),
    ...userComponents,
  };

  const parserReadyContent = preprocessContent(mdContent);

  // Create string map for tailwind transformer
  const tempComponentsMap = Object.entries(components).reduce((acc, [key, value]) => {
    acc[key] = String(value);
    return acc;
  }, {});

  const { micromarkExtensions, fromMarkdownExtensions } = mdxishExtensions(FEATURES.document, { safeMode });

  const processor = unified()
    .data('micromarkExtensions', micromarkExtensions)
    .data('fromMarkdownExtensions', fromMarkdownExtensions)
    .use(remarkParse)
    .use(remarkFrontmatter)
    .use(normalizeEmphasisAST)
    .use(mdxishMdxComponentBlocks, { safeMode })
    .use(mdxishInlineMdxHtmlBlocks, { safeMode })
    .use(mdxishTables)
    .use(mdxishHtmlBlocks) // Convert every <HTMLBlock> shape → html-block
    // The next few transformers must appear after mdxishMdxComponentBlocks
    // so nodes produced by the inline re-parse of component bodies
    // (e.g. code/image/embed inside <Tabs>) get visited too
    .use(magicBlockTransformer, { hardBreaks: enableHardBreaks })
    .use(imageTransformer, { isMdxish: true })
    .use(defaultTransformers)
    .use(newEditorTypes ? mdxishInlineMdxComponents : undefined) // Merge inline html components (e.g. <Anchor>) into MDAST nodes
    .use(newEditorTypes ? mdxishJsxToMdast : undefined) // Convert block JSX elements to MDAST types
    .use(variablesTextTransformer) // Parse {user.*} patterns from text nodes
    .use(useTailwind ? tailwindTransformer : undefined, { components: tempComponentsMap })
    .use(remarkGfm);

  return {
    processor,
    /**
     * @todo we need to return this transformed content for now
     * but ultimately need to properly tokenize our special markdown syntax
     * into hast nodes instead of relying on transformed content
     */
    parserReadyContent,
  };
}

/**
 * Registers serialization for the node types remark-stringify can't write on its own:
 * JSX elements (e.g. `<Table>`), MDX expressions, and ESM exports.
 */
function mdxStringifyExtensions(this: ReturnType<typeof unified>) {
  const data = this.data();
  const extensions = data.toMarkdownExtensions || (data.toMarkdownExtensions = []);
  extensions.push({ extensions: [mdxJsxToMarkdown(), mdxExpressionToMarkdown(), mdxjsEsmToMarkdown()] });
}

const stringifyOptions = {
  bullet: DEFAULT_BULLET,
  emphasis: '_',
  // Escape literal braces in text so they don't parse as (often
  // unterminated) MDX expressions on the next round trip.
  unsafe: [
    { character: '{', inConstruct: 'phrasing' },
    { character: '}', inConstruct: 'phrasing' },
  ],
} satisfies StringifyOptions;

/**
 * Serializes an Mdast back into a markdown string.
 */
export function mdxishMdastToMd(mdast: MdastRoot) {
  const processor = unified()
    .use(remarkGfm)
    // Readme nodes with no markdown spelling go out as JSX, the same tags mdxish re-parses.
    .use(mdxishCalloutToJsx)
    .use(mdxishFileDownloadToJsx)
    .use(mdxishTablesToJsx)
    .use(mdxishInlineWrappersToJsx)
    .use(mdxishAnchorToJsx)
    .use(mdxishNoTranslateToJsx)
    // The rest only a PARSER tree carries.
    // A `sidebar: true` block parses into an `rdme-pin` wrapper the dialect can't spell.
    .use(unwrapPins)
    // Figures, image blocks, and images that picked up readme attributes while parsing.
    .use(mdxishImagesToJsx)
    // Handlers for the readme nodes that stay themselves (variables, emoji, html-blocks, lists).
    .use(mdxishCompilers)
    .use(mdxStringifyExtensions)
    .use(remarkStringify, stringifyOptions);
  return processor.stringify(processor.runSync(mdast));
}

/** The steps `mdxish()` runs after parsing; run it on the parse's VFile, since steps read `file.data`. */
export function mdxishRenderProcessor(opts: MdxishOpts = {}) {
  const {
    components: userComponents = {},
    hardBreaks: enableHardBreaks = true,
    safeMode = false,
    sanitize = false,
    variables,
  } = opts;

  const components: CustomComponents = {
    ...loadComponents(),
    ...userComponents,
  };

  return unified()
    .use(headingIdsTransformer)
    .use(safeMode ? undefined : evaluateExports, { sanitize }) // Evaluate `export const/function` and stash scope on file.data.mdxishScope
    .use(enableHardBreaks ? hardBreaks : undefined) // Must precede evaluateExpressions to avoid splitting the \n in an evaluated template literal into a <br> node
    .use(safeMode ? undefined : evaluateExpressions, { components, variables }) // Evaluate self-contained MDX expressions (e.g. `{1+1}`)
    .use(safeMode ? undefined : evaluateStyleBlockExpressions) // Evaluate `<style>{`...`}</style>` template literals into plain CSS
    .use(variablesCodeResolver, { variables }) // Resolve <<...>> and {user.*} inside code and inline code nodes
    .use(noTranslateBlocksToDiv) // Block <NoTranslate> renders as a div, inline stays a span
    .use(remarkRehype, { allowDangerousHtml: true, handlers: mdxComponentHandlers })
    .use(preserveBooleanProperties) // RehypeRaw converts boolean properties to empty strings
    .use(rehypeRaw, { passThrough: ['html-block', 'mdx-jsx'] }) // MDX JSX nodes bypass parse5's string-only HTML round-trip
    .use(restoreBooleanProperties)
    .use(safeMode ? undefined : resolveDeferredAttributeExpressionProps, { variables }) // Evaluate deferred attribute expressions on mdx-jsx nodes (now past rehypeRaw's clone)
    .use(normalizeMdxJsxNodes) // Rewrite `mdx-jsx` back to standard `element` nodes for downstream plugins
    .use(rehypeWrapTableRows) // Add the implied <tbody>/<tr> that passThrough skipped
    .use(sanitize ? rehypeStripTags : undefined) // Strip STRIPPED_TAG_NAMES elements; this pipeline has no sanitization step
    .use(rehypeFlattenTableCellParagraphs) // Remove <p> wrappers inside table cells to prevent margin issues
    .use(mdxishMermaidTransformer) // Add mermaid-render className to pre wrappers
    .use(generateSlugForHeadings)
    .use(rehypeMdxishComponents, {
      components,
      // eslint-disable-next-line @typescript-eslint/no-use-before-define -- component bodies render through mdxish() again
      processMarkdown: (markdown: string) => mdxish(markdown, opts),
      // Unknown tags like `List<String>` swallow the rest of their block (parse5 nests it inside them)
      unwrapUnknownComponents: safeMode,
    });
}

/**
 * Processes markdown content with MDX syntax support and returns a HAST.
 * Detects and renders custom component tags from the components hash.
 *
 * @see .claude/context/MDXish/Processor Overview.md
 */
export function mdxish(mdContent: string, opts: MdxishOpts = {}): Root {
  // Remove JSX comments before processing (protect code blocks first)
  const { protectedCode, protectedContent } = protectCodeBlocks(mdContent);
  const withoutComments = removeJSXComments(protectedContent);
  const contentWithoutComments = restoreCodeBlocks(withoutComments, protectedCode);

  const { processor, parserReadyContent } = mdxishAstProcessor(contentWithoutComments, opts);

  const vfile = new VFile({ value: parserReadyContent });
  const mdast = processor.runSync(processor.parse(parserReadyContent), vfile) as MdastRoot;
  const hast = mdxishRenderProcessor(opts).runSync(mdast, vfile) as Root;

  if (!hast) {
    throw new Error('Markdown pipeline did not produce a HAST tree.');
  }

  // Stash the in-document exported components on the tree
  // so that the renderer consumer knows & renders them.
  // Required for exported components to get rendered.
  if (vfile.data.mdxishScope) {
    hast.data = { ...hast.data, mdxishScope: vfile.data.mdxishScope };
  }

  return hast;
}

export default mdxish;
