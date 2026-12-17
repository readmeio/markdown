import type { MdxishOpts } from '../../lib/mdxish';
import type { Root } from 'hast';

import { h } from 'hastscript';
import React, { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import { mdxish, renderMdxish } from '../../lib';
import { rehypeWrapTableRows } from '../../processor/plugin/wrap-table-rows';

const wrap = (tree: Root): Root => {
  rehypeWrapTableRows()(tree, undefined as never, () => {});
  return tree;
};

const root = (...children: Root['children']): Root => ({ type: 'root', children });

describe('rehypeWrapTableRows', () => {
  it('wraps a run of bare rows in one tbody', () => {
    const tree = wrap(root(h('table', [h('tr', [h('th', 'A')]), '\n', h('tr', [h('td', '1')])])));

    expect(tree).toStrictEqual(
      root(h('table', [h('tbody', [h('tr', [h('th', 'A')]), '\n', h('tr', [h('td', '1')])])])),
    );
  });

  it('wraps bare cells under a table in tbody > tr', () => {
    const tree = wrap(root(h('table', [h('td', 'a'), h('th', 'b')])));

    expect(tree).toStrictEqual(root(h('table', [h('tbody', [h('tr', [h('td', 'a'), h('th', 'b')])])])));
  });

  it('puts bare cells and the rows around them in the same tbody', () => {
    const tree = wrap(root(h('table', [h('td', 'a'), h('tr', [h('td', 'b')]), h('td', 'c')])));

    expect(tree).toStrictEqual(
      root(h('table', [h('tbody', [h('tr', [h('td', 'a')]), h('tr', [h('td', 'b')]), h('tr', [h('td', 'c')])])])),
    );
  });

  it('wraps a run of bare cols in one colgroup', () => {
    const tree = wrap(root(h('table', [h('col'), '\n', h('col'), h('tr', [h('td', 'a')])])));

    expect(tree).toStrictEqual(
      root(h('table', [h('colgroup', [h('col'), '\n', h('col')]), h('tbody', [h('tr', [h('td', 'a')])])])),
    );
  });

  it.each(['thead', 'tbody', 'tfoot'])('wraps bare cells inside a <%s> in a tr', section => {
    const tree = wrap(root(h('table', [h(section, [h('td', 'a'), h('td', 'b')])])));

    expect(tree).toStrictEqual(root(h('table', [h(section, [h('tr', [h('td', 'a'), h('td', 'b')])])])));
  });

  it.each(['caption', 'colgroup', 'tbody'])('ends a run of rows at a <%s>', tagName => {
    const tree = wrap(root(h('table', [h('tr', [h('td', 'a')]), h(tagName), h('tr', [h('td', 'b')])])));

    expect(tree).toStrictEqual(
      root(h('table', [h('tbody', [h('tr', [h('td', 'a')])]), h(tagName), h('tbody', [h('tr', [h('td', 'b')])])])),
    );
  });

  it('keeps whitespace before a run outside it and whitespace after it inside', () => {
    const tree = wrap(root(h('table', ['\n', h('tr', [h('td', 'a')]), '\n'])));

    expect(tree).toStrictEqual(root(h('table', ['\n', h('tbody', [h('tr', [h('td', 'a')]), '\n'])])));
  });

  it('leaves already-wrapped tables unchanged', () => {
    const table = () =>
      h('table', [
        h('caption', 'Cap'),
        h('thead', [h('tr', [h('th', 'A')])]),
        '\n',
        h('tbody', [h('tr', [h('td', '1')])]),
        h('tfoot', [h('tr', [h('td', 'f')])]),
      ]);

    expect(wrap(root(table()))).toStrictEqual(root(table()));
  });

  it('wraps rows of a table nested in a cell', () => {
    const tree = wrap(root(h('table', [h('tbody', [h('tr', [h('td', [h('table', [h('tr', [h('td', 'x')])])])])])])));

    expect(tree).toStrictEqual(
      root(h('table', [h('tbody', [h('tr', [h('td', [h('table', [h('tbody', [h('tr', [h('td', 'x')])])])])])])])),
    );
  });
});

// CX-2092: tables kept as JSX rendered `<table><tr>`, which browsers re-parse with a
// `<tbody>`, so the SSR markup never matched the client tree.
describe('mdxish tables without section wrappers (CX-2092)', () => {
  // Lets React flush effects (e.g. Code's) inside `act` without warning.
  beforeAll(() => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  });

  afterAll(() => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: undefined });
  });

  const engines: [string, MdxishOpts][] = [
    ['default', {}],
    ['safeMode', { safeMode: true }],
    ['newEditorTypes', { newEditorTypes: true }],
  ];

  const docs: Record<string, string> = {
    'bare rows': '<table>\n<tr><th>Code</th><th>Meaning</th></tr>\n<tr><td>200</td><td>OK</td></tr>\n</table>',
    'single line': '<table><tr><td>a</td><td>b</td></tr></table>',
    'blank lines between rows': '<table>\n\n<tr><td>a</td></tr>\n\n<tr><td>b</td></tr>\n\n</table>',
    'CRLF line endings': '<table>\r\n<tr><td>a</td></tr>\r\n<tr><td>b</td></tr>\r\n</table>',
    'bare cells': '<table>\n<td>a</td><td>b</td>\n</table>',
    'bare cells in a section': '<table>\n<tbody>\n<td>a</td>\n<td>b</td>\n</tbody>\n</table>',
    'rows around an explicit tbody':
      '<table>\n<tr><td>a</td></tr>\n<tbody><tr><td>b</td></tr></tbody>\n<tr><td>c</td></tr>\n</table>',
    'caption and colgroup': '<table>\n<caption>Cap</caption>\n<colgroup></colgroup>\n<tr><td>a</td></tr>\n</table>',
    'bare cols': '<table>\n<col width="50%" />\n<col width="50%" />\n<tr><td>a</td><td>b</td></tr>\n</table>',
    'attributes on rows': '<table class="x">\n<tr style="color: red"><td align="left">a</td></tr>\n</table>',
    'markdown and components in cells':
      '<table>\n<tr><td>**bold** `code`</td></tr>\n<tr><td>\n\n<Callout icon="📘">Note</Callout>\n\n</td></tr>\n</table>',
    'capitalized Table': '<Table>\n<tr><td>a</td></tr>\n</Table>',
    'inside a div': '<div>\n<table>\n<tr><td>a</td></tr>\n</table>\n</div>',
    'inside a list': '- item\n\n  <table>\n  <tr><td>a</td></tr>\n  </table>',
    'inside a callout': '<Callout icon="📘">\n<table>\n<tr><td>a</td></tr>\n</table>\n</Callout>',
    'nested in a cell': '<table>\n<tr><td>\n<table>\n<tr><td>inner</td></tr>\n</table>\n</td></tr>\n</table>',
  };

  const render = (doc: string, opts: MdxishOpts) => {
    const Content = renderMdxish(mdxish(doc, opts)).default;
    return { Content, html: renderToString(<Content />) };
  };

  describe.each(engines)('%s', (_, opts) => {
    it.each(Object.entries(docs))('hydrates without a mismatch: %s', async (__, doc) => {
      const { Content, html } = render(doc, opts);
      const container = document.createElement('div');
      container.innerHTML = html;
      // The browser's parser leaves well-formed table markup as is (React self-closes void tags).
      expect(container.innerHTML).toBe(html.replaceAll('/>', '>'));

      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
      const recoverable = vi.fn();
      try {
        await act(() => {
          hydrateRoot(container, <Content />, { onRecoverableError: recoverable });
        });
        expect(recoverable).not.toHaveBeenCalled();
        expect(consoleError).not.toHaveBeenCalled();
      } finally {
        consoleError.mockRestore();
      }
    });
  });
});
