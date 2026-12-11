---
title: File downloads
category:
  uri: uri-that-does-not-map-to-5fdf7610134322007389a6ed
privacy:
  view: public
---

## Syntax

Hosted project files (PDF, TXT, CSV, JSON, ZIP) render as a download link:

```
<FileDownload
  url="https://files.readme.io/project-files/example/report.pdf"
  filename="Q4-report.pdf"
  extension="pdf"
/>
```

`url` is the public CDN URL for the file. `filename` is the name shown to readers and sent as the `download` attribute. `extension` is optional when it can be inferred from `filename`; it controls the type badge (pdf, txt, csv, json, zip).

## Example

<FileDownload
  extension="pdf"
  filename="sample-report.pdf"
  url="https://files.readme.io/b8674d6-sample-report.pdf"
/>