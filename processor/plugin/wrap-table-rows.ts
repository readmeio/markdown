import type { Element, ElementContent, Root } from 'hast';
import type { Transformer } from 'unified';

import { visit } from 'unist-util-visit';

import { isWhitespaceText } from '../utils';

const CELL_TAGS = new Set(['td', 'th']);
const COL_TAGS = new Set(['col']);
const ROW_TAGS = new Set(['tr']);
const SECTION_TAGS = new Set(['thead', 'tbody', 'tfoot']);

/**
 * Wrap each run of `tags` children in a new `tagName` element. Whitespace between
 * them stays in the run; anything else ends it.
 */
const wrapRuns = (children: ElementContent[], tags: Set<string>, tagName: string): ElementContent[] => {
  const wrapped: ElementContent[] = [];
  let run: Element | undefined;

  children.forEach(child => {
    if (child.type === 'element' && tags.has(child.tagName)) {
      if (!run) {
        run = { type: 'element', tagName, properties: {}, children: [] };
        wrapped.push(run);
      }
      run.children.push(child);
    } else if (run && isWhitespaceText(child)) {
      run.children.push(child);
    } else {
      run = undefined;
      wrapped.push(child);
    }
  });

  return wrapped;
};

/**
 * Add the `<tbody>`/`<tr>`/`<colgroup>` wrappers the HTML parser implies around bare
 * rows, cells and cols. Tables kept as JSX skip parse5 in rehypeRaw, so without this the SSR
 * markup differs from the browser's DOM and React hydration fails (CX-2092).
 */
export const rehypeWrapTableRows = (): Transformer<Root, Root> => tree => {
  visit(tree, 'element', node => {
    if (node.tagName === 'table') {
      const withColgroups = wrapRuns(node.children, COL_TAGS, 'colgroup');
      node.children = wrapRuns(wrapRuns(withColgroups, CELL_TAGS, 'tr'), ROW_TAGS, 'tbody');
    } else if (SECTION_TAGS.has(node.tagName)) {
      node.children = wrapRuns(node.children, CELL_TAGS, 'tr');
    }
  });
};
