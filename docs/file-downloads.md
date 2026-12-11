---
title: File downloads
category:
  uri: uri-that-does-not-map-to-5fdf7610134322007389a6ed
privacy:
  view: public
---

## Syntax

Hosted project files (PDF, TXT, CSV, JSON, ZIP) render as a bordered download block:

```
<FileDownload
  url="https://files.readme.io/project-files/example/report.pdf"
  filename="Q4-report.pdf"
  extension="pdf"
  size="2MB"
  caption="Optional caption under the block."
/>
```

`url` is the public CDN URL for the file. `filename` is the name shown to readers and sent as the `download` attribute on the Download button. `extension` is optional when it can be inferred from `filename`. `size` is optional reader-facing text (or a byte count). `caption` is optional centered copy below the block.

## Examples

<FileDownload
  extension="pdf"
  filename="sample-report.pdf"
  size="2MB"
  url="https://files.readme.io/b8674d6-sample-report.pdf"
  caption="This is a caption on a file."
/>

<FileDownload
  extension="json"
  filename="openapi.json"
  size="148 KB"
  url="https://files.readme.io/project-files/openapi.json"
/>