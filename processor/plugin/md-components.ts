import type { Element, Parents, Root } from 'hast';
import type { Transformer } from 'unified';

import { CONTINUE, SKIP, visitParents } from 'unist-util-visit-parents';

import { themes } from '../../components/Callout';

/**
 * Lowercase tag names `rehypeRaw` leaves on ReadMe components in `md` format, mapped to the
 * component they render. Raw HTML with these names gets the same treatment, so only inert props
 * may be allowed for them in the sanitize schema.
 */
const MD_COMPONENT_NAMES: Record<string, string> = {
  callout: 'Callout',
  codetabs: 'CodeTabs',
  glossary: 'Glossary',
};

/** Props `rehypeRaw` turns from `true` into `''`. */
const BOOLEAN_PROPS: Record<string, string[]> = {
  callout: ['empty'],
  code: ['copyButtons'],
};

/** Callout `theme` and `icon` become class names, so only known themes and emoji icons pass. */
const EMOJI_ICON = /^(?!fa)\S+$/;

export const mdComponentsSanitizeSchema = {
  tagNames: Object.keys(MD_COMPONENT_NAMES),
  attributes: {
    callout: [['theme', ...new Set(Object.values(themes))], ['icon', EMOJI_ICON], 'empty'],
    code: ['meta', 'copyButtons'],
  },
};

/**
 * Whether the element has the shape the markdown transforms produce. CodeTabs and Glossary crash
 * on other children; a callout inside a paragraph is raw prose like an unclosed `<Callout>`.
 */
const isRenderable = (node: Element, ancestors: Parents[]) => {
  if (node.tagName === 'codetabs') {
    return node.children.length > 0 && node.children.every(c => c.type === 'element' && c.tagName === 'pre');
  }
  if (node.tagName === 'glossary') return node.children.length === 1 && node.children[0].type === 'text';
  return !ancestors.some(a => a.type === 'element' && a.tagName === 'p');
};

const restoreBooleans = (node: Element) => {
  BOOLEAN_PROPS[node.tagName]?.forEach(key => {
    if (key in node.properties) node.properties[key] = true;
  });
};

/**
 * Restores ReadMe component names after `md` sanitization so `run()` resolves them.
 * Runs after `rehypeSanitize`, which matches tag names case-sensitively.
 */
export const rehypeMdComponents = (): Transformer<Root, Root> => tree => {
  visitParents(tree, 'element', (node: Element, ancestors: Parents[]) => {
    restoreBooleans(node);

    const name = MD_COMPONENT_NAMES[node.tagName];
    if (!name) return CONTINUE;
    if (isRenderable(node, ancestors)) {
      node.tagName = name;
      return CONTINUE;
    }

    const parent = ancestors[ancestors.length - 1];
    const index = parent.children.indexOf(node);
    parent.children.splice(index, 1, ...node.children);
    return [SKIP, index];
  });
};
