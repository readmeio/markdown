import type { FileDownload as FileDownloadNode } from '../../types';
import type { Root } from 'hast';

import { cleanup, render } from '@testing-library/react';
import React from 'react';

import FileDownload from '../../components/FileDownload';
import { NodeTypes } from '../../enums';
import { mdxishRenderProcessor } from '../../lib/mdxish';
import { findElementByTagName, parseMdxish, roundTripMdxish } from '../helpers';

import { renderingEngines } from './utils';

describe('FileDownload', () => {
  afterEach(() => cleanup());

  it('renders a download link with filename and extension badge', () => {
    const { container } = render(
      <FileDownload
        extension="pdf"
        filename="quarterly-report.pdf"
        url="https://files.readme.io/project-files/quarterly-report.pdf"
      />,
    );

    const link = container.querySelector('a.file-download_pdf');
    expect(link).toHaveAttribute('href', 'https://files.readme.io/project-files/quarterly-report.pdf');
    expect(link).toHaveAttribute('download', 'quarterly-report.pdf');
    expect(link?.textContent).toContain('quarterly-report.pdf');
    expect(link?.textContent).toContain('PDF');
  });

  it('infers extension from filename when extension is omitted', () => {
    const { container } = render(
      <FileDownload filename="data.csv" url="https://files.readme.io/project-files/data.csv" />,
    );

    expect(container.querySelector('a.file-download_csv')).not.toBeNull();
  });

  it('mdxish: parses and renders FileDownload', () => {
    const md =
      '<FileDownload url="https://files.readme.io/project-files/spec.json" filename="spec.json" extension="json" />';
    const [, renderMdxishContent] = renderingEngines.find(([label]) => label === 'mdxish')!;
    const Content = renderMdxishContent(md);
    const { container } = render(<Content />);

    const link = container.querySelector('a.file-download');
    expect(link).toHaveAttribute('href', 'https://files.readme.io/project-files/spec.json');
    expect(link).toHaveAttribute('download', 'spec.json');
  });

  it('mdxish editor: transforms to file-download node', () => {
    const md =
      '<FileDownload url="https://files.readme.io/project-files/archive.zip" filename="archive.zip" extension="zip" />';
    const ast = parseMdxish(md, { newEditorTypes: true });

    expect(ast.children[0].type).toBe(NodeTypes.fileDownload);
    const node = ast.children[0] as FileDownloadNode;
    expect(node.data.hProperties.url).toBe('https://files.readme.io/project-files/archive.zip');
    expect(node.data.hProperties.filename).toBe('archive.zip');
    expect(node.data.hProperties.extension).toBe('zip');
  });

  it('mdxish editor: round-trips through mdxishMdastToMd', () => {
    const md =
      '<FileDownload url="https://files.readme.io/project-files/export.csv" filename="export.csv" extension="csv" />';
    const result = roundTripMdxish(md, { newEditorTypes: true });

    expect(result).toContain('<FileDownload');
    expect(result).toContain('filename="export.csv"');
    expect(result).toContain('extension="csv"');
  });

  it('mdxish editor: renders from file-download AST nodes', () => {
    const md =
      '<FileDownload url="https://files.readme.io/project-files/notes.txt" filename="notes.txt" extension="txt" />';
    const ast = parseMdxish(md, { newEditorTypes: true });
    const hast = mdxishRenderProcessor({ newEditorTypes: true }).runSync(ast) as Root;
    const link = findElementByTagName(hast, 'FileDownload');
    expect(link?.properties.url).toBe('https://files.readme.io/project-files/notes.txt');
    expect(link?.properties.filename).toBe('notes.txt');
  });
});
