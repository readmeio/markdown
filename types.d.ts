import type { NodeTypes } from './enums';
import type { Element, ElementContent, Properties } from 'hast';
import type {
  Code,
  Data,
  Literal,
  Parent,
  Blockquote,
  Node,
  PhrasingContent,
  Root,
  Text,
  Table,
  BlockContent,
  Link,
  RootContent,
} from 'mdast';
import type { MdxJsxFlowElementHast } from 'mdast-util-mdx-jsx';
import type { MDXModule } from 'mdx/types';
import type { Position } from 'unist';

/**
 * Custom hast node emitted by `mdxJsxElementHandler` for every MDX JSX element.
 * Registered with hast below so the unified/unist tooling (remark-rehype handlers,
 * unist-util-visit, rehype-raw's passThrough) recognizes it as a first-class
 * hast node. `properties` intentionally widens `hast`'s `Properties` type because
 * attribute expressions evaluate to real JS values (objects, arrays, numbers)
 * which don't fit hast's HTML-attribute-oriented `PropertyValue` union.
 */
export interface MdxJsxData {
  /**
   * Attribute expressions deferred by `mdxJsxElementHandler` (keyed by prop name) for
   * `resolveDeferredAttributeExpressionProps` to evaluate past rehypeRaw's clone.
   */
  deferredExpressions?: Record<string, string>;
}

export interface MdxJsx {
  children: ElementContent[];
  data?: MdxJsxData;
  position?: Position;
  properties: Properties;
  tagName: string;
  type: 'mdx-jsx';
}

declare module 'hast' {
  interface RootContentMap {
    'mdx-jsx': MdxJsx;
  }
  interface ElementContentMap {
    'mdx-jsx': MdxJsx;
  }
}

/**
 * Expression attributes (`href={item.url}`) that didn't fold to a literal, by name, holding their
 * source without braces. `hProperties` keeps the same source as a plain string.
 */
export type UnresolvedAttributes = Record<string, string>;

export type Callout = Omit<Blockquote, 'children' | 'type'> & {
  children: BlockContent[];
  data: Data & {
    hName: 'Callout' | 'rdme-callout';
    hProperties: {
      empty?: boolean;
      icon: string;
      theme: string;
    };
    unresolvedAttributes?: UnresolvedAttributes;
  };
  type: NodeTypes.callout;
};

export interface CodeTabs extends Parent {
  children: Code[];
  data?: Data & {
    hName: 'CodeTabs';
  };
  type: NodeTypes.codeTabs;
}

export interface Embed extends Link {
  title: '@embed';
}

export interface EmbedBlock extends Node {
  data: Data & {
    hName: 'Embed' | 'embed';
    hProperties: Record<string, unknown> & {
      favicon?: string;
      height?: string;
      href?: string;
      html?: string;
      iframe?: boolean;
      image?: string;
      provider?: string;
      providerName?: string;
      providerUrl?: string;
      title: string;
      typeOfEmbed?: string;
      url: string;
      width?: string;
    };
  };
  label?: string;
  title?: string;
  type: NodeTypes.embedBlock;
  url?: string;
}

export interface Figure extends Node {
  children: [ImageBlock & { url: string }, FigCaption];
  data: Data & {
    hName: 'figure';
  };
  type: NodeTypes.figure;
}

export interface FigCaption extends Node {
  children: BlockContent[];
  data: Data & {
    hName: 'figcaption';
  };
  type: NodeTypes.figcaption;
}

export interface HTMLBlock extends Node {
  children: Text[];
  data: Data & {
    hName: 'html-block';
    hProperties: {
      html: string;
      runScripts?: boolean | string;
      safeMode?: string;
    };
  };
  type: NodeTypes.htmlBlock;
}

export interface Plain extends Literal {
  type: NodeTypes.plain;
}

export type ImageAlign = 'center' | 'left' | 'right';

export interface ImageBlockAttrs {
  align?: ImageAlign;
  alt: string;
  border?: boolean;
  caption?: string;
  children?: RootContent[];
  className?: string;
  framed?: boolean;
  height?: string;
  lazy?: boolean;
  sizing?: string;
  src: string;
  title: string;
  width?: string;
  wrap?: boolean;
}

export interface ImageBlock extends ImageBlockAttrs, Omit<Parent, 'children'> {
  data: Data & {
    hName: 'img';
    hProperties: ImageBlockAttrs;
    unresolvedAttributes?: UnresolvedAttributes;
  };
  type: NodeTypes.imageBlock;
}

export interface Gemoji extends Node {
  name: string;
  type: NodeTypes.emoji;
  value?: string;
}

export interface FaEmoji extends Literal {
  type: NodeTypes.i;
}

export interface Tableau extends Omit<Table, 'type'> {
  type: NodeTypes.tableau;
}

export interface Recipe extends Node {
  backgroundColor: string;
  emoji: string;
  id: string;
  link: string;
  slug: string;
  title: string;
  // Keeping both types for backwards compatibility
  type: NodeTypes.recipe | NodeTypes.tutorialTile;
}

export interface ReusableContent extends Parent {
  children: RootContent[];
  tag: string;
  type: NodeTypes.reusableContent;
}

export interface Variable extends Node {
  data: Data & {
    hName: 'readme-variable' | 'Variable';
    hProperties: {
      name: string;
    };
  };
  value: string;
}

export interface Glossary extends Node {
  children: [Text];
  data: Data & {
    hName: 'Glossary';
    hProperties: { term: string };
  };
  position?: Position;
  type: NodeTypes.glossary;
}

export interface Anchor extends Node {
  children: PhrasingContent[];
  data: Data & {
    hName: 'Anchor';
    hProperties: {
      href: string;
      label?: string;
      target?: string;
      title?: string;
    };
    unresolvedAttributes?: UnresolvedAttributes;
  };
  position?: Position;
  type: NodeTypes.anchor;
}

export interface NoTranslate extends Node {
  children: PhrasingContent[];
  data: Data & { hName: 'NoTranslate' };
  position?: Position;
  type: NodeTypes.noTranslate;
}

declare module 'mdast' {
  interface Data {
    /** Set by a dedicated tokenizer (`lib/micromark/no-translate`) on an html node that holds a whole tag. */
    tokenized?: boolean;
  }

  interface HtmlData {
    /** Set by the `mdxComponent` tokenizer: length of the content after the closing tag on its line. */
    trailingLength?: number;
  }

  interface TableData {
    /** Authored as lowercase `<table>`; the serializer keeps that spelling when there is no alignment to encode. */
    lowercaseTable?: boolean;
    /** Per-column CSS widths (`"30%"`, `"200px"`), indexed like `align`. */
    widths?: (string | null)[];
  }

  interface BlockContentMap {
    [NodeTypes.callout]: Callout;
    [NodeTypes.codeTabs]: CodeTabs;
    [NodeTypes.embedBlock]: EmbedBlock;
    [NodeTypes.figure]: Figure;
    [NodeTypes.htmlBlock]: HTMLBlock;
    [NodeTypes.imageBlock]: ImageBlock;
    [NodeTypes.plain]: Plain;
    [NodeTypes.recipe]: Recipe;
    [NodeTypes.reusableContent]: ReusableContent;
    [NodeTypes.tableau]: Tableau;
    [NodeTypes.tutorialTile]: Recipe;
    link: Embed | Link;
  }

  interface PhrasingContentMap {
    [NodeTypes.anchor]: Anchor;
    [NodeTypes.emoji]: Gemoji;
    [NodeTypes.glossary]: Glossary;
    [NodeTypes.i]: FaEmoji;
    [NodeTypes.noTranslate]: NoTranslate;
    [NodeTypes.plain]: Plain;
    [NodeTypes.variable]: Variable;
  }

  interface RootContentMap {
    [NodeTypes.anchor]: Anchor;
    [NodeTypes.callout]: Callout;
    [NodeTypes.codeTabs]: CodeTabs;
    [NodeTypes.embedBlock]: EmbedBlock;
    [NodeTypes.emoji]: Gemoji;
    [NodeTypes.figure]: Figure;
    [NodeTypes.glossary]: Glossary;
    [NodeTypes.htmlBlock]: HTMLBlock;
    [NodeTypes.i]: FaEmoji;
    [NodeTypes.imageBlock]: ImageBlock;
    [NodeTypes.noTranslate]: NoTranslate;
    [NodeTypes.plain]: Plain;
    [NodeTypes.recipe]: Recipe;
    [NodeTypes.reusableContent]: ReusableContent;
    [NodeTypes.tableau]: Tableau;
    [NodeTypes.tutorialTile]: Recipe;
    [NodeTypes.variable]: Variable;
    Link: Embed | Link;
  }
}

interface HastHeading extends Element {
  depth: number;
  tagName: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

interface TocList extends Element {
  children: TocListItem[];
  tagName: 'ul';
}

interface Variables {
  defaults: { default: string; name: string }[];
  user: Record<string, unknown>;
}

interface TocListItem extends Element {
  children: (TocEntry | TocList)[];
  tagName: 'li';
}

interface TocEntry extends Element {
  children: (Element | Literal)[];
  tagName: 'a';
}

type IndexableElements = HastHeading | MdxJsxFlowElementHast;

interface RMDXModule extends MDXModule {
  Toc: React.FC<Record<string, unknown>> | null;
  toc: IndexableElements[];
}

interface CustomComponents extends Record<string, RMDXModule> {}

interface MdastComponents extends Record<string, Root> {}

declare module '*.md' {
  const content: string;
  export default content;
}
