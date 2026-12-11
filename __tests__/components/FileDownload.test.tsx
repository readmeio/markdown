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

  it('renders a GitBook-style card with type, size, download action, and caption', () => {
    const { container } = render(
      <FileDownload
        caption="This is a caption on a file."
        extension="pdf"
        filename="example.pdf"
        size="2MB"
        url="https://files.readme.io/project-files/example.pdf"
      />,
    );

    expect(container.querySelector('figure.FileDownload.FileDownload_pdf')).not.toBeNull();
    expect(container.querySelector('.FileDownload-name')?.textContent).toBe('example.pdf');
    expect(container.querySelector('.FileDownload-details')?.textContent).toBe('PDF · 2MB');
    expect(container.querySelector('.FileDownload-caption')?.textContent).toBe('This is a caption on a file.');

    const action = container.querySelector('a.FileDownload-action');
    expect(action).toHaveAttribute('href', 'https://files.readme.io/project-files/example.pdf');
    expect(action).toHaveAttribute('download', 'example.pdf');
    expect(action?.textContent).toContain('Download');
  });

  it('formats numeric byte sizes for the metadata row', () => {
    const { container } = render(
      <FileDownload filename="data.csv" size="2097152" url="https://files.readme.io/project-files/data.csv" />,
    );

    expect(container.querySelector('.FileDownload-details')?.textContent).toBe('CSV · 2 MB');
    expect(container.querySelector('.FileDownload-type_csv')).not.toBeNull();
  });

  it('mdxish: parses and renders FileDownload', () => {
    const md =
      '<FileDownload url="https://files.readme.io/project-files/spec.json" filename="spec.json" extension="json" size="12KB" />';
    const [, renderMdxishContent] = renderingEngines.find(([label]) => label === 'mdxish')!;
    const Content = renderMdxishContent(md);
    const { container } = render(<Content />);

    const action = container.querySelector('a.FileDownload-action');
    expect(action).toHaveAttribute('href', 'https://files.readme.io/project-files/spec.json');
    expect(action).toHaveAttribute('download', 'spec.json');
    expect(container.querySelector('.FileDownload-details')?.textContent).toContain('JSON');
  });

  it('mdxish editor: transforms to file-download node with size and caption', () => {
    const md =
      '<FileDownload url="https://files.readme.io/project-files/archive.zip" filename="archive.zip" extension="zip" size="1MB" caption="Shipped archive" />';
    const ast = parseMdxish(md, { newEditorTypes: true });

    expect(ast.children[0].type).toBe(NodeTypes.fileDownload);
    const node = ast.children[0] as FileDownloadNode;
    expect(node.data.hProperties.url).toBe('https://files.readme.io/project-files/archive.zip');
    expect(node.data.hProperties.size).toBe('1MB');
    expect(node.data.hProperties.caption).toBe('Shipped archive');
  });

  it('mdxish editor: round-trips through mdxishMdastToMd', () => {
    const md =
      '<FileDownload url="https://files.readme.io/project-files/export.csv" filename="export.csv" extension="csv" size="400KB" caption="Export" />';
    const result = roundTripMdxish(md, { newEditorTypes: true });

    expect(result).toContain('<FileDownload');
    expect(result).toContain('size="400KB"');
    expect(result).toContain('caption="Export"');
  });

  it('mdxish editor: renders from file-download AST nodes', () => {
    const md =
      '<FileDownload url="https://files.readme.io/project-files/notes.txt" filename="notes.txt" extension="txt" />';
    const ast = parseMdxish(md, { newEditorTypes: true });
    const hast = mdxishRenderProcessor({ newEditorTypes: true }).runSync(ast) as Root;
    const el = findElementByTagName(hast, 'FileDownload');
    expect(el?.properties.url).toBe('https://files.readme.io/project-files/notes.txt');
    expect(el?.properties.filename).toBe('notes.txt');
  });

  it('matches snapshot for card markup', () => {
    const { container } = render(
      <FileDownload
        extension="pdf"
        filename="quarterly-report.pdf"
        size="2MB"
        url="https://files.readme.io/project-files/quarterly-report.pdf"
      />,
    );

    expect(container.innerHTML).toMatchInlineSnapshot(
      `"<figure class="FileDownload FileDownload_pdf"><div class="FileDownload-card"><div aria-hidden="true" class="FileDownload-type FileDownload-type_pdf"><span class="FileDownload-typeLabel">PDF</span></div><div class="FileDownload-meta"><span class="FileDownload-name">quarterly-report.pdf</span><span class="FileDownload-details">PDF · 2MB</span></div><a class="FileDownload-action" download="quarterly-report.pdf" href="https://files.readme.io/project-files/quarterly-report.pdf" rel="noopener noreferrer"><span aria-hidden="true" class="FileDownload-actionIcon"></span>Download</a></div></figure>"`,
    );
  });
});
