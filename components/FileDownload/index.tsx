import React from 'react';

import './style.scss';

const SUPPORTED_EXTENSIONS = new Set(['csv', 'json', 'pdf', 'txt', 'zip']);

const EXTENSION_LABELS: Record<string, string> = {
  csv: 'CSV',
  json: 'JSON',
  pdf: 'PDF',
  txt: 'TXT',
  zip: 'ZIP',
};

interface FileDownloadProps {
  caption?: string;
  children?: React.ReactNode;
  extension?: string;
  filename?: string;
  size?: string;
  url?: string;
}

const extensionFromFilename = (filename: string) => {
  const match = /\.([a-z0-9]+)$/i.exec(filename);
  return match?.[1]?.toLowerCase() ?? '';
};

const normalizeExtension = (extension: string | undefined, filename: string) => {
  const raw = (extension || extensionFromFilename(filename)).toLowerCase().replace(/^\./, '');
  return raw;
};

const formatSize = (size: string | undefined) => {
  if (!size?.trim()) return '';
  const trimmed = size.trim();
  if (/^\d+$/.test(trimmed)) {
    const bytes = Number(trimmed);
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) {
      const kb = bytes / 1024;
      return Number.isInteger(kb) ? `${kb} KB` : `${kb.toFixed(1)} KB`;
    }
    const mb = bytes / (1024 * 1024);
    return Number.isInteger(mb) ? `${mb} MB` : `${mb.toFixed(1)} MB`;
  }
  return trimmed;
};

const FileDownload = ({ caption, children, extension, filename = '', size, url = '' }: FileDownloadProps) => {
  if (!url) return null;

  const downloadName = filename || url.split('/').pop()?.split('?')[0] || 'download';
  const ext = normalizeExtension(extension, downloadName);
  const typeLabel = EXTENSION_LABELS[ext] || (ext ? ext.toUpperCase() : '');
  const sizeLabel = formatSize(size);
  const details = [typeLabel, sizeLabel].filter(Boolean).join(' · ');
  const captionText = caption ?? (typeof children === 'string' ? children : undefined);

  const modifier = ext && SUPPORTED_EXTENSIONS.has(ext) ? `FileDownload_${ext}` : '';

  return (
    <figure className={`FileDownload${modifier ? ` ${modifier}` : ''}`}>
      <div className="FileDownload-card">
        <div aria-hidden className={`FileDownload-type${ext ? ` FileDownload-type_${ext}` : ''}`}>
          <span className="FileDownload-typeLabel">{typeLabel || 'FILE'}</span>
        </div>
        <div className="FileDownload-meta">
          <span className="FileDownload-name">{downloadName}</span>
          {details ? <span className="FileDownload-details">{details}</span> : null}
        </div>
        <a className="FileDownload-action" download={downloadName} href={url} rel="noopener noreferrer">
          <span aria-hidden className="FileDownload-actionIcon" />
          Download
        </a>
      </div>
      {captionText ? <figcaption className="FileDownload-caption">{captionText}</figcaption> : null}
    </figure>
  );
};

export default FileDownload;
