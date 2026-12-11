import type { FileDownload } from '../../../types';
import type { Parent } from 'mdast';
import type { Transform } from 'mdast-util-from-markdown';
import type { MdxJsxFlowElement } from 'mdast-util-mdx-jsx';

import { visit } from 'unist-util-visit';

import { NodeTypes } from '../../../enums';
import { toAttributes } from '../../utils';

/**
 * Serializes file-download MDAST nodes back to `<FileDownload />` JSX for editor round-trips.
 */
const mdxishFileDownloadToJsx = (): Transform => tree => {
  visit(tree, NodeTypes.fileDownload, (node: FileDownload, index, parent: Parent | undefined) => {
    if (!parent || index === undefined) return;

    const props = node.data?.hProperties ?? { filename: '', url: '' };
    const jsx: MdxJsxFlowElement = {
      type: 'mdxJsxFlowElement',
      name: 'FileDownload',
      attributes: toAttributes(props, ['url', 'filename', 'extension', 'size', 'caption']),
      children: [],
    };

    parent.children[index] = jsx;
  });

  return tree;
};

export default mdxishFileDownloadToJsx;
