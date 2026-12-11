import calloutTests from '../__tests__/fixtures/callout-tests.md';
import childTests from '../__tests__/fixtures/child-tests.mdx';
import codeBlockTests from '../__tests__/fixtures/code-block-tests.md';
import exportTests from '../__tests__/fixtures/export-tests.mdx';
import imageTests from '../__tests__/fixtures/image-tests.mdx';
import markdownInHtmlTests from '../__tests__/fixtures/markdown-in-html-tests.mdx';
import reusableContentSpacingTests from '../__tests__/fixtures/reusable-content-spacing-tests.mdx';
import sanitizingTests from '../__tests__/fixtures/sanitizing-tests.md';
import tableOfContentsTests from '../__tests__/fixtures/table-of-contents-tests.md';
import tailwindRootTests from '../__tests__/fixtures/tailwind-root-tests.mdx';
import tutorialTile from '../__tests__/fixtures/tutorial-tile.mdx';
import varsTest from '../__tests__/fixtures/variable-tests.md';
import builtInComponents from '../docs/built-in-components.mdx';
import callouts from '../docs/callouts.md';
import codeBlocks from '../docs/code-blocks.md';
import customComponents from '../docs/custom-components.mdx';
import embeds from '../docs/embeds.md';
import features from '../docs/features.md';
import fileDownloads from '../docs/file-downloads.md';
import gettingStarted from '../docs/getting-started.md';
import headings from '../docs/headings.md';
import htmlBlocks from '../docs/html-blocks.md';
import images from '../docs/images.md';
import lists from '../docs/lists.md';
import mdxComponents from '../docs/mdx-components.mdx';
import mermaid from '../docs/mermaid.md';
import tables from '../docs/tables.md';

const lowerCase = (str: string) =>
  str.replaceAll(/([a-z])([A-Z])/g, (_: string, p1: string, p2: string) => `${p1} ${p2.toLowerCase()}`);

const fixtures = Object.entries({
  calloutTests,
  callouts,
  childTests,
  codeBlockTests,
  codeBlocks,
  customComponents,
  embeds,
  exportTests,
  features,
  fileDownloads,
  gettingStarted,
  headings,
  htmlBlocks,
  images,
  imageTests,
  lists,
  markdownInHtmlTests,
  mdxComponents,
  builtInComponents,
  mermaid,
  reusableContentSpacingTests,
  sanitizingTests,
  tableOfContentsTests,
  tables,
  tailwindRootTests,
  tutorialTile,
  varsTest,
}).reduce((memo, [sym, doc]) => {
  const name = lowerCase(sym);
  memo[sym] = { name, doc };
  return memo;
}, {});

export default fixtures;
