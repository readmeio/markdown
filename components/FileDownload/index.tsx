import React from 'react';

const SUPPORTED_EXTENSIONS = new Set(['csv', 'json', 'pdf', 'txt', 'zip']);

const EXTENSION_LABELS: Record<string, string> = {
  csv: 'CSV',
  json: 'JSON',
  pdf: 'PDF',
  txt: 'TXT',
  zip: 'ZIP',
};

interface FileDownloadProps {
  children?: React.ReactNode;
  extension?: string;
  filename?: string;
  url?: string;
}

const extensionFromFilename = (filename: string) => {
  const match = /\.([a-z0-9]+)$/i.exec(filename);
  return match?.[1]?.toLowerCase() ?? '';
};

const normalizeExtension = (extension: string | undefined, filename: string) => {
  const raw = (extension || extensionFromFilename(filename)).toLowerCase().replace(/^\./, '');
  return SUPPORTED_EXTENSIONS.has(raw) ? raw : raw;
};

const FileDownload = ({ children, extension, filename = '', url = '' }: FileDownloadProps) => {
  if (!url) return null;

  const downloadName = filename || url.split('/').pop() || 'download';
  const ext = normalizeExtension(extension, downloadName);
  const typeLabel = EXTENSION_LABELS[ext];
  const label = children ?? downloadName;

  return (
    <a
      className={`file-download${ext ? ` file-download_${ext}` : ''}`}
      download={downloadName}
      href={url}
      rel="noopener noreferrer"
    >
      <span className="file-download-icon" />
      <span className="file-download-label">{label}</span>
      {typeLabel ? <span className="file-download-extension">{typeLabel}</span> : null}
    </a>
  );
};

export default FileDownload;
