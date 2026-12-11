import type { CustomComponents } from '../../types';
import type { Root, Element, ElementContent, Text } from 'hast';
import type { Transformer } from 'unified';
import type { VFile } from 'vfile';

import { phrasing } from 'hast-util-phrasing';
import { visit, SKIP } from 'unist-util-visit';

import { INLINE_COMPONENT_TAGS } from '../../lib/constants';
import { parseTag } from '../../lib/utils/mdxish/mdxish-component-tag-parser';
import { getComponentName } from '../../lib/utils/mdxish/mdxish-get-component-name';
import {
  CUSTOM_PROP_BOUNDARIES,
  CSS_STYLE_PROP_BOUNDARIES,
  FOREIGN_CONTENT_TAGS,
  REACT_HTML_PROP_BOUNDARIES,
  RUNTIME_COMPONENT_TAGS,
  STANDARD_HTML_TAGS,
} from '../../utils/common-html-words';

interface Options {
  components: CustomComponents;
  processMarkdown: (markdownContent: string) => Root;
  safeMode?: boolean;
}

// Foreign-content (SVG/MathML) roots — subtrees the component transform leaves
// untouched (their children are namespaced XML, not HTML tags/components).
const FOREIGN_CONTENT_ROOTS = new Set<string>(FOREIGN_CONTENT_TAGS);
const CLOSING_TAG = /^<\/([\w.:-]+)\s*>$/;

// The markdown parser already parsed inline components' children. Parsing them
// again drops line breaks and turns escaped text back into markup (RM-19073).
const PARSED_CHILDREN_COMPONENTS: ReadonlySet<string> = INLINE_COMPONENT_TAGS;

function isElementContentNode(node: Root['children'][number]): node is ElementContent {
  return node.type === 'element' || node.type === 'text' || node.type === 'comment';
}

/**
 * Components are assumed to be block-level, so whitespace between them can be removed
 * We want to remove them because it can be treated as actual children of the component
 * when it doesn't need to.
 *
 * It can be a problem because it can be passed as args to the components, like the ones
 * defined in /components, which can break the type assumptions of the components and cause
 * type errors, accessing properties that don't exist.
 */
function areAllChildrenComponents(children: ElementContent[]): boolean {
  return children.every(child => {
    // Whitespace-only text nodes don't affect the check
    if (child.type === 'text' && !child.value.trim()) return true;
    // Text with actual content means we have mixed content
    if (child.type === 'text') return false;
    // Comments don't affect the check
    if (child.type === 'comment') return true;
    // Standard HTML tags are not considered components
    if (child.type === 'element' && 'tagName' in child) {
      return !STANDARD_HTML_TAGS.has(child.tagName.toLowerCase());
    }
    return false;
  });
}

/**
 * Convert lowercase compound words to camelCase using known word boundaries.
 * e.g., "iconcolor" → "iconColor", "background-color" → "backgroundColor"
 */
function smartCamelCase(str: string): string {
  if (str.includes('-')) {
    return str.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
  }

  // Keys that already carry casing (e.g. `cardWidth`) are correct as-is; running
  // boundary matching over them mangles inner matches (e.g. `id` inside `Width`).
  if (/[A-Z]/.test(str)) {
    return str;
  }

  const allBoundaries = [...REACT_HTML_PROP_BOUNDARIES, ...CSS_STYLE_PROP_BOUNDARIES, ...CUSTOM_PROP_BOUNDARIES];

  // Return as-is if already a boundary word to avoid incorrect splitting
  if (allBoundaries.includes(str.toLowerCase())) {
    return str;
  }

  // Sort by length (longest first) to prevent shorter matches (e.g., "column" in "columns")
  const sortedBoundaries = [...allBoundaries].sort((a, b) => b.length - a.length);

  // Use case-sensitive matching ('g' not 'gi') so that once a letter is
  // capitalized by a longer boundary, shorter boundaries won't re-match it.
  // This prevents issues like 'iconcolor' becoming 'iconColOr' instead of 'iconColor'.
  return sortedBoundaries.reduce((res, word) => {
    const regex = new RegExp(`(${word})([a-z])`, 'g');
    return res.replace(regex, (_, prefix, nextChar) => prefix.toLowerCase() + nextChar.toUpperCase());
  }, str);
}

/** Check if a tag name represents actual HTML (not a custom component) */
function isActualHtmlTag(tagName: string, originalExcerpt: string): boolean {
  if (STANDARD_HTML_TAGS.has(tagName.toLowerCase())) return true;
  if (tagName === tagName.toLowerCase() && originalExcerpt.startsWith(`<${tagName}>`)) return true;
  if (tagName === 'code' && originalExcerpt.startsWith('`')) return true;
  return false;
}

/**
 * Re-parsing a component's text child treats it as a standalone document, so
 * content that happens to start with the literal word `export`/`import`
 * (e.g. link text like "export Lorem Ipsum") sits at true column 1 and
 * gets mistaken for an MDX ESM statement, which then fails to parse as JS.
 * Fall back to `undefined` rather than letting one such child crash the page.
 */
function tryProcessMarkdown(processMarkdown: (content: string) => Root, content: string): Root | undefined {
  try {
    return processMarkdown(content);
  } catch {
    return undefined;
  }
}

/** Parse and replace text children with processed markdown */
function parseTextChildren(
  node: Element,
  processMarkdown: (content: string) => Root,
  components: CustomComponents,
): void {
  if (!node.children?.length) return;

  // First pass: Recursively process text children as they may contain stringified markdown / mdx content
  node.children = node.children.flatMap(child => {
    if (child.type !== 'text' || !child.value.trim()) return [child];

    // Store multiline template-literal children (e.g. {`...\n...`}) as a bare string prop
    // via node.properties.children so hast-to-hyperscript doesn't wrap them in an array.
    if (child.value.includes('\n')) {
      node.properties = { ...node.properties, children: child.value };
      return [];
    }

    const hast = tryProcessMarkdown(processMarkdown, child.value.trim());
    if (!hast) return [child];
    return (hast.children ?? []).filter(isElementContentNode);
  });

  // Unwrap <p> elements whose meaningful children are ALL components.
  // The markdown parser wraps inline content in <p> tags, but when that content
  // is actually component children (e.g., <Tab> inside <Tabs>), the wrapper
  // should be removed so components appear as direct children.
  // Only unwrap when every non-whitespace, non-br child is a known component
  // to avoid breaking paragraphs with mixed content (text + inline HTML like <code>).
  node.children = node.children.flatMap(child => {
    if (child.type !== 'element' || child.tagName !== 'p') return [child];

    const meaningfulChildren = child.children.filter(gc => {
      if (gc.type === 'text' && !gc.value.trim()) return false;
      if (gc.type === 'element' && gc.tagName === 'br') return false;
      return true;
    });

    const allComponents =
      meaningfulChildren.length > 0 &&
      meaningfulChildren.every(gc => gc.type === 'element' && getComponentName(gc.tagName, components));

    if (!allComponents) return [child];

    return meaningfulChildren;
  });

  // Post-processing: remove whitespace-only text nodes if all siblings are components
  // This prevents whitespace between component children from being counted as extra children
  if (areAllChildrenComponents(node.children)) {
    node.children = node.children.filter(child => {
      if (child.type === 'text' && !child.value.trim()) return false;
      return true;
    });
  }
}

// Literal tags go in their own `<p>` when the element held blocks or sat at the root.
const isBlockElement = (node: ElementContent) =>
  node.type === 'element' && STANDARD_HTML_TAGS.has(node.tagName) && !phrasing(node);

/** The opening tag at `start`, extended one `>` at a time so a quoted `>` doesn't end it. */
function openerAt(source: string, start: number) {
  for (let end = source.indexOf('>', start); end !== -1; end = source.indexOf('>', end + 1)) {
    const tag = source.slice(start, end + 1);
    const parsed = parseTag(tag);
    if (parsed) return { tag, name: parsed.tag, selfClosing: parsed.selfClosing };
  }
  return null;
}

/** The unknown element's own opening and closing tags as written in the source. */
function sourceTags(node: Element, source: string): [string, string] {
  const name = node.tagName.toLowerCase();
  const start = node.position?.start.offset;
  const end = node.position?.end.offset;
  const opener = start === undefined ? null : openerAt(source, start);
  if (!opener || opener.name.toLowerCase() !== name) return [`<${node.tagName}>`, ''];
  if (opener.selfClosing || end === undefined) return [opener.tag, ''];

  // Only an explicitly closed element ends on its own closing tag.
  const closeStart = source.lastIndexOf('<', end - 1);
  const closer = source.slice(closeStart, end);
  const isOwnCloser = closeStart >= start + opener.tag.length && CLOSING_TAG.exec(closer)?.[1].toLowerCase() === name;
  return [opener.tag, isOwnCloser ? closer : ''];
}

/** Safe mode: an unknown component shows its own source tags as text around its children. */
function literalize(node: Element, parent: Element | Root, source: string): ElementContent[] {
  const [opener, closer] = sourceTags(node, source);
  const flow = parent.type === 'root' || node.children.some(isBlockElement);
  const text = (value: string): ElementContent[] => {
    if (!value) return [];
    const t: Text = { type: 'text', value };
    return flow ? [{ type: 'element', tagName: 'p', properties: {}, children: [t] }] : [t];
  };
  return [...text(opener), ...node.children, ...text(closer)];
}

/** Convert node properties from kebab-case/lowercase to camelCase */
function normalizeProperties(node: Element): void {
  if (!node.properties) return;

  const normalized: Element['properties'] = {};
  Object.entries(node.properties).forEach(([key, value]) => {
    normalized[smartCamelCase(key)] = value;
  });
  node.properties = normalized;
}

/**
 * Identifies custom MDX components and recursively parses markdown children.
 * Replaces tagName with PascalCase component name for React component resolution.
 *
 * @see .claude/context/MDXish/Processor Overview.md
 * @param {Options} options - Configuration options
 * @param {CustomComponents} options.components - Available custom components
 * @param {Function} options.processMarkdown - Function to process markdown content
 * @returns {Transformer<Root, Root>} The transformer function
 */
export const rehypeMdxishComponents = ({ components, processMarkdown, safeMode }: Options): Transformer<Root, Root> => {
  return (tree: Root, vfile: VFile) => {
    // Merge any local bindings introduced by `export const/function` declarations
    // (collected by the evaluate-exports transformer) into the lookup map.
    const localScope = vfile.data.mdxishScope ?? {};
    const allComponents = { ...components, ...localScope } as CustomComponents;

    const nodesToRemove: { index: number; parent: Element | Root }[] = [];
    const source = vfile.toString();

    visit(tree, 'element', (node: Element, index, parent: Element | Root) => {
      if (index === undefined || !parent) return;

      // Skip foreign-content subtrees: their namespaced children (<path>, <mrow>, …)
      // aren't HTML tags or components, so the "unknown component" removal below would
      // otherwise delete them. (svg/math themselves are standard HTML tags, kept.)
      if (FOREIGN_CONTENT_ROOTS.has(node.tagName)) return SKIP;

      // Parse Image caption as markdown so it renders formatted (bold, code,
      // decoded entities) in the figcaption instead of as a raw string.
      // rehypeRaw strips children from <img> (void element), so we must
      // re-process the caption here, after rehypeRaw.
      if (node.tagName === 'img' && typeof node.properties?.caption === 'string' && !node.children?.length) {
        const caption = node.properties.caption as string;
        const captionHast = tryProcessMarkdown(processMarkdown, caption);
        node.children = captionHast
          ? (captionHast.children ?? []).filter(isElementContentNode)
          : [{ type: 'text', value: caption }];
      }

      // Skip runtime components and standard HTML tags
      if (RUNTIME_COMPONENT_TAGS.has(node.tagName)) return;

      if (STANDARD_HTML_TAGS.has(node.tagName.toLowerCase())) return;

      // Check original source for PascalCase tags (parser normalizes to lowercase)
      if (node.position?.start && node.position?.end) {
        const original = source.substring(node.position.start.offset, node.position.end.offset);
        if (isActualHtmlTag(node.tagName, original)) return;
      }

      const componentName = getComponentName(node.tagName, allComponents);
      if (!componentName && safeMode) {
        parent.children.splice(index, 1, ...literalize(node, parent, source));
        return [SKIP, index]; // revisit the spliced-in children, not the detached node
      }
      if (!componentName) {
        nodesToRemove.push({ index, parent });
        return;
      }

      node.tagName = componentName;
      normalizeProperties(node);
      if (!PARSED_CHILDREN_COMPONENTS.has(componentName)) parseTextChildren(node, processMarkdown, allComponents);
    });

    // Remove unknown components in reverse order to preserve indices
    for (let i = nodesToRemove.length - 1; i >= 0; i -= 1) {
      const { parent, index } = nodesToRemove[i];
      parent.children.splice(index, 1);
    }
  };
};
