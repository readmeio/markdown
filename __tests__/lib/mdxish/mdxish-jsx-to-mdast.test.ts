import type { Anchor, Callout, EmbedBlock, ImageBlock, Recipe } from '../../../types';
import type { Root as HastRoot } from 'hast';
import type { Heading, Paragraph, Root, RootContent, Table, TableCell } from 'mdast';

import { NodeTypes } from '../../../enums';
import { mdxish, mdxishAstProcessor } from '../../../lib/mdxish';
import { normalizeWidth, widthFromStyleString } from '../../../processor/transform/mdxish/tables/cell-width';
import { sourceSlicesUnder } from '../../helpers';

describe('normalizeWidth', () => {
  it.each([
    ['a percentage', '30%', '30%'],
    ['a length with padding around it', '  200px ', '200px'],
    ['a bare number', 200, '200px'],
    ['a numeric string', '12.5', '12.5px'],
    ['a CSS function', 'clamp(100px, 50%, 60vw)', 'clamp(100px, 50%, 60vw)'],
  ])('normalizes %s', (_label, value, expected) => {
    expect(normalizeWidth(value)).toBe(expected);
  });

  it.each([
    ['an empty string', ''],
    ['whitespace', '   '],
    ['a value smuggling another declaration', '30%; color: red'],
    ['a stringified object', '{ width: "30%" }'],
    ['undefined', undefined],
    ['null', null],
    ['an array', ['30%']],
    ['an object', { width: '30%' }],
  ])('returns null for %s', (_label, value) => {
    expect(normalizeWidth(value)).toBeNull();
  });
});

describe('widthFromStyleString', () => {
  it.each([
    ['a lone declaration', 'width: 30%', ' 30%'],
    ['a declaration after another property', 'text-align: center; width: 30%', ' 30%'],
    ['an uppercase property', 'WIDTH: 30%', ' 30%'],
    ['a value with commas', 'width: clamp(100px, 50%, 60vw)', ' clamp(100px, 50%, 60vw)'],
    ['a double-quoted object value', '{ textAlign: "center", width: "var(--w, 240px)" }', 'var(--w, 240px)'],
    ['a single-quoted object value', "{ width: '30%' }", '30%'],
    ['an unquoted object value', '{ width: 30 }', '30 '],
  ])('reads %s', (_label, style, expected) => {
    expect(widthFromStyleString(style)).toBe(expected);
  });

  it('does not mistake minWidth or maxWidth for width in a stringified object', () => {
    expect(widthFromStyleString('{ minWidth: "10px", maxWidth: "50%" }')).toBeUndefined();
    expect(widthFromStyleString('{ minWidth: "10px", width: "30%" }')).toBe('30%');
    expect(widthFromStyleString('{"width":"30%"}')).toBe('30%');
  });

  it.each([
    ['a declaration list without width', 'text-align: center; min-width: 10px'],
    ['an object without width', '{ textAlign: "center" }'],
  ])('returns undefined for %s', (_label, style) => {
    expect(widthFromStyleString(style)).toBeUndefined();
  });
});

describe('mdxish-jsx-to-mdast transformer', () => {
  const processWithNewTypes = (md: string): Root => {
    const { processor, parserReadyContent } = mdxishAstProcessor(md, { newEditorTypes: true });
    return processor.runSync(processor.parse(parserReadyContent), parserReadyContent) as Root;
  };

  describe('with newEditorTypes enabled', () => {
    describe('Image component', () => {
      it('should transform <Image /> to image-block node', () => {
        const md = '<Image src="test.png" alt="Test" />';
        const ast = processWithNewTypes(md);

        expect(ast.children).toHaveLength(1);
        expect(ast.children[0].type).toBe(NodeTypes.imageBlock);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.data?.hProperties?.src).toBe('test.png');
        expect(imageNode.data?.hProperties?.alt).toBe('Test');
        expect(imageNode.data?.hName).toBe('img');
      });

      it('should preserve all Image attributes', () => {
        const md = '<Image src="test.png" alt="Test" align="center" border="true" width="300" height="200" />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.data?.hProperties).toMatchObject({
          src: 'test.png',
          alt: 'Test',
          align: 'center',
          border: true,
          sizing: '300',
          width: '300',
          height: '200',
        });
        expect(imageNode.align).toBe('center');
        expect(imageNode.sizing).toBe('300');
      });

      it('should validate align to a known ImageAlign value', () => {
        const md = '<Image src="test.png" alt="Test" align="invalid" />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.align).toBeUndefined();
        expect(imageNode.data?.hProperties?.align).toBeUndefined();
      });

      it('should map width to sizing on the node', () => {
        const md = '<Image src="test.png" alt="Test" width="50%" />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.sizing).toBe('50%');
        expect(imageNode.width).toBe('50%');
        expect(imageNode.data?.hProperties?.sizing).toBe('50%');
      });

      it('should handle boolean border attribute', () => {
        const md = '<Image src="test.png" alt="Test" border />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.data?.hProperties?.border).toBe(true);
        expect(imageNode.border).toBe(true);
      });

      it('should normalize border="false" to boolean false', () => {
        const md = '<Image src="test.png" alt="Test" border="false" />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.border).toBe(false);
        expect(imageNode.data?.hProperties?.border).toBe(false);
      });

      it('should leave border undefined when not specified', () => {
        const md = '<Image src="test.png" alt="Test" />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.border).toBeUndefined();
        expect(imageNode.data?.hProperties?.border).toBeUndefined();
      });

      it('should handle framed="true" attribute', () => {
        const md = '<Image src="test.png" alt="Test" framed="true" />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.data?.hProperties?.framed).toBe(true);
        expect(imageNode.framed).toBe(true);
      });

      it('should normalize framed="false" to boolean false', () => {
        const md = '<Image src="test.png" alt="Test" framed="false" />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.framed).toBe(false);
        expect(imageNode.data?.hProperties?.framed).toBe(false);
      });

      it('should leave framed undefined when not specified', () => {
        const md = '<Image src="test.png" alt="Test" />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.framed).toBeUndefined();
        expect(imageNode.data?.hProperties?.framed).toBeUndefined();
      });

      it('should handle wrap={true} attribute', () => {
        const md = '<Image src="test.png" alt="Test" align="left" wrap={true} />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.wrap).toBe(true);
        expect(imageNode.data?.hProperties?.wrap).toBe(true);
      });

      it('should normalize wrap={false} to boolean false', () => {
        const md = '<Image src="test.png" alt="Test" align="left" wrap={false} />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.wrap).toBe(false);
        expect(imageNode.data?.hProperties?.wrap).toBe(false);
      });

      it('should leave wrap undefined when not specified', () => {
        const md = '<Image src="test.png" alt="Test" align="left" />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.wrap).toBeUndefined();
        expect(imageNode.data?.hProperties?.wrap).toBeUndefined();
      });

      it('should parse caption with markdown and HTML entities into children', () => {
        const md =
          '<Image src="test.png" alt="test" caption="With **Default Handling** enabled, the `default` value &#x22;Buster&#x22; is used." />';
        const ast = processWithNewTypes(md);

        const imageNode = ast.children[0] as ImageBlock;
        expect(imageNode.caption).toBe('With **Default Handling** enabled, the `default` value "Buster" is used.');
        expect(imageNode.children).toHaveLength(1);

        const paragraph = imageNode.children![0] as Paragraph;
        expect(paragraph.type).toBe('paragraph');
        expect(paragraph.children[0]).toMatchObject({ type: 'text', value: 'With ' });
        expect(paragraph.children[1]).toMatchObject({ type: 'strong' });
        expect(paragraph.children[3]).toMatchObject({ type: 'inlineCode', value: 'default' });
      });

      describe('caption positions', () => {
        const isImageBlock = ({ type }: { type: string }) => type === NodeTypes.imageBlock;
        const captionSlices = (caption: string): [string, string][] => [
          ['paragraph', caption],
          ['text', 'A '],
          ['strong', '**bold**'],
          ['text', 'bold'],
          ['text', ' cap'],
        ];

        it('resolves caption children against the caption at the top level', () => {
          const md = 'Hello world\n\n<Image src="https://x.com/a.png" caption="A **bold** cap" />';
          expect(sourceSlicesUnder(md, isImageBlock).slice(1)).toStrictEqual(captionSlices('A **bold** cap'));
        });

        it('resolves caption children inside a component body', () => {
          const md = ['Hello world', '', '<Accordion title="A">', '  <Image src="https://x.com/a.png" caption="A **bold** cap" />', '</Accordion>'].join('\n'); // prettier-ignore
          expect(sourceSlicesUnder(md, isImageBlock)).toStrictEqual([
            ['image-block', '  <Image src="https://x.com/a.png" caption="A **bold** cap" />'],
            ...captionSlices('A **bold** cap'),
          ]);
        });

        // Only the `caption` attribute itself: not `data-caption`, nor `caption=` inside another value.
        it.each([
          ['a `data-caption` attribute', 'data-caption="wrong"'],
          ['`caption=` inside another attribute', 'alt="the caption=\'wrong\' here"'],
        ])('resolves the caption past %s', (_, otherAttribute) => {
          const md = `<Image src="https://x.com/a.png" ${otherAttribute} caption="A **bold** cap" />`;
          expect(sourceSlicesUnder(md, isImageBlock).slice(1)).toStrictEqual(captionSlices('A **bold** cap'));
        });

        // RM-18923: captions went through the strict MDX parser, so a stray `<` threw and
        // took down the whole editor parse.
        it.each([
          ['a <b', [['paragraph', 'a <b'], ['text', 'a <b']]],
          ['a **b** <x', [['paragraph', 'a **b** <x'], ['text', 'a '], ['strong', '**b**'], ['text', 'b'], ['text', ' <x']]],
        ])('parses a caption holding a stray `<` (%s)', (caption, slices) => {
          const md = `<Image src="https://x.com/a.png" caption="${caption}" />`;
          expect(sourceSlicesUnder(md, isImageBlock).slice(1)).toStrictEqual(slices);
        }); // prettier-ignore

        // Entities are decoded before the re-parse, so the line isn't verbatim in the
        // document and every node takes the caption's whole range.
        it('falls back to the caption range when it holds entities', () => {
          const caption = '&#x22;A&#x22; **b**';
          const md = `<Image src="https://x.com/a.png" caption="${caption}" />`;
          expect(sourceSlicesUnder(md, isImageBlock).slice(1)).toStrictEqual([
            ['paragraph', caption],
            ['text', caption],
            ['strong', caption],
            ['text', caption],
          ]);
        });
      });
    });

    describe('Callout component', () => {
      it('should transform <Callout> to rdme-callout node', () => {
        const md = `<Callout icon="📘" theme="info">
Content here
</Callout>`;
        const ast = processWithNewTypes(md);

        expect(ast.children).toHaveLength(1);
        expect(ast.children[0].type).toBe(NodeTypes.callout);

        const calloutNode = ast.children[0] as Callout;
        expect(calloutNode.data?.hProperties?.icon).toBe('📘');
        expect(calloutNode.data?.hProperties?.theme).toBe('info');
        expect(calloutNode.data?.hName).toBe('Callout');
      });

      it('should preserve Callout children', () => {
        const md = `<Callout icon="⚠️" theme="warning">
This is a warning message.
</Callout>`;
        const ast = processWithNewTypes(md);

        const calloutNode = ast.children[0] as Callout;
        expect(calloutNode.children).toBeDefined();
        expect(calloutNode.children.length).toBeGreaterThan(0);
      });

      it('should decode HTML numeric entities in Callout icon attribute', () => {
        const md = `<Callout icon="&#128679;" theme="warn">
   text
</Callout>`;
        const ast = processWithNewTypes(md);

        const calloutNode = ast.children[0] as Callout;
        expect(calloutNode.data?.hProperties?.icon).toBe('\u{1F6A7}');
      });

      it('should decode HTML hex entities in Callout icon attribute', () => {
        const md = `<Callout icon="&#x1F4D8;" theme="info">
   text
</Callout>`;
        const ast = processWithNewTypes(md);

        const calloutNode = ast.children[0] as Callout;
        expect(calloutNode.data?.hProperties?.icon).toBe('\u{1F4D8}');
      });

      it('should decode named HTML entities in JSX attributes', () => {
        const md = `<Callout icon="&amp;" theme="info">
   text
</Callout>`;
        const ast = processWithNewTypes(md);

        const calloutNode = ast.children[0] as Callout;
        expect(calloutNode.data?.hProperties?.icon).toBe('&');
      });

      it('should prepend an empty title placeholder when body has no heading', () => {
        const md = `<Callout icon="📘" theme="info">
Content here
</Callout>`;
        const ast = processWithNewTypes(md);

        const calloutNode = ast.children[0] as Callout;
        expect(calloutNode.data?.hProperties?.empty).toBe(true);
        expect(calloutNode.children[0]).toMatchObject({
          type: 'paragraph',
          children: [{ type: 'text', value: '' }],
        });
        expect(calloutNode.children[1]).toMatchObject({
          type: 'paragraph',
          children: [{ type: 'text', value: 'Content here' }],
        });
      });

      it('should leave children alone when callout already starts with a heading', () => {
        const md = `<Callout icon="📘" theme="info">
## My Title

Body content
</Callout>`;
        const ast = processWithNewTypes(md);

        const calloutNode = ast.children[0] as Callout;
        expect(calloutNode.data?.hProperties?.empty).toBe(false);
        expect(calloutNode.children[0]).toMatchObject({ type: 'heading', depth: 2 });
        expect(calloutNode.children[1]).toMatchObject({ type: 'paragraph' });
      });
    });

    describe('Embed component', () => {
      it('should transform <Embed /> to embed-block node', () => {
        const md = '<Embed url="https://example.com" title="Example" />';
        const ast = processWithNewTypes(md);

        expect(ast.children).toHaveLength(1);
        expect(ast.children[0].type).toBe(NodeTypes.embedBlock);

        const embedNode = ast.children[0] as EmbedBlock;
        expect(embedNode.data?.hProperties?.url).toBe('https://example.com');
        expect(embedNode.data?.hProperties?.title).toBe('Example');
        expect(embedNode.data?.hName).toBe('embed');
      });

      it('should preserve all Embed attributes', () => {
        const md = '<Embed url="https://youtube.com/watch?v=123" title="Video" providerName="YouTube" />';
        const ast = processWithNewTypes(md);

        const embedNode = ast.children[0] as EmbedBlock;
        expect(embedNode.data?.hProperties).toMatchObject({
          url: 'https://youtube.com/watch?v=123',
          title: 'Video',
          providerName: 'YouTube',
        });
      });

      it('should preserve typeOfEmbed attribute', () => {
        const md = '<Embed typeOfEmbed="youtube" url="https://www.youtube.com/watch?v=dQw4w9WgXcQ" />';
        const ast = processWithNewTypes(md);

        const embedNode = ast.children[0] as EmbedBlock;
        expect(embedNode.data?.hProperties?.typeOfEmbed).toBe('youtube');
        expect(embedNode.data?.hProperties?.url).toBe('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
      });

      it('should preserve height and width attributes', () => {
        const md = '<Embed typeOfEmbed="iframe" url="https://example.com" height="400px" width="100%" />';
        const ast = processWithNewTypes(md);

        const embedNode = ast.children[0] as EmbedBlock;
        expect(embedNode.data?.hProperties).toMatchObject({
          typeOfEmbed: 'iframe',
          url: 'https://example.com',
          height: '400px',
          width: '100%',
        });
      });

      it('should preserve all embed types (github, pdf, jsfiddle)', () => {
        const testCases = [
          { type: 'github', url: 'https://gist.github.com/user/abc123' },
          { type: 'pdf', url: 'https://example.com/doc.pdf' },
          { type: 'jsfiddle', url: 'https://jsfiddle.net/user/abc123' },
        ];

        testCases.forEach(({ type, url }) => {
          const md = `<Embed typeOfEmbed="${type}" url="${url}" />`;
          const ast = processWithNewTypes(md);

          const embedNode = ast.children[0] as EmbedBlock;
          expect(embedNode.data?.hProperties?.typeOfEmbed).toBe(type);
          expect(embedNode.data?.hProperties?.url).toBe(url);
        });
      });
    });

    describe('Anchor component', () => {
      it('should transform <Anchor> to readme-anchor node', () => {
        const md = 'Start by <Anchor href="https://readme.com">ReadMe</Anchor> today.';
        const ast = processWithNewTypes(md);

        expect(ast.children).toHaveLength(1);
        expect(ast.children[0].type).toBe('paragraph');

        const para = ast.children[0] as Paragraph;
        const anchorNode = para.children.find(c => c.type === NodeTypes.anchor) as Anchor;
        expect(anchorNode).toBeDefined();
        expect(anchorNode.data?.hProperties?.href).toBe('https://readme.com');
        expect(anchorNode.children[0]).toMatchObject({ type: 'text', value: 'ReadMe' });
      });

      it('should preserve target="_blank" on the Anchor node', () => {
        const md = '<Anchor label="**Guides**" target="_blank" href="https://docs.readme.com">Guides</Anchor>';
        const ast = processWithNewTypes(md);

        const para = ast.children[0] as Paragraph;
        const anchorNode = para.children.find(c => c.type === NodeTypes.anchor) as Anchor;
        expect(anchorNode).toBeDefined();
        expect(anchorNode.data?.hProperties?.href).toBe('https://docs.readme.com');
        expect(anchorNode.data?.hProperties?.target).toBe('_blank');
        expect(anchorNode.children[0]).toMatchObject({ type: 'text', value: 'Guides' });
      });

      it('should omit target when not provided', () => {
        const md = '<Anchor href="https://readme.com">ReadMe</Anchor>';
        const ast = processWithNewTypes(md);

        const para = ast.children[0] as Paragraph;
        const anchorNode = para.children.find(c => c.type === NodeTypes.anchor) as Anchor;
        expect(anchorNode).toBeDefined();
        expect(anchorNode.data?.hProperties?.href).toBe('https://readme.com');
        expect(anchorNode.data?.hProperties?.target).toBeUndefined();
      });

      it('should preserve title attribute', () => {
        const md = '<Anchor href="https://readme.com" title="Home">ReadMe</Anchor>';
        const ast = processWithNewTypes(md);

        const para = ast.children[0] as Paragraph;
        const anchorNode = para.children.find(c => c.type === NodeTypes.anchor) as Anchor;
        expect(anchorNode.data?.hProperties?.title).toBe('Home');
      });

      // A childless readme-anchor is an invisible editor link that saves as `[](url)`.
      it.each(['<Anchor href="https://readme.com"></Anchor>', 'Read <Anchor href="https://readme.com" /> more'])(
        'should keep an empty Anchor as JSX: %s',
        md => {
          const para = processWithNewTypes(md).children[0] as Paragraph;

          expect(para.children.find(c => c.type === NodeTypes.anchor)).toBeUndefined();
          expect(para.children.find(c => c.type === 'mdxJsxTextElement')).toMatchObject({
            name: 'Anchor',
            children: [],
          });
        },
      );

      it('should keep an empty NoTranslate as JSX', () => {
        const para = processWithNewTypes('Use <NoTranslate /> now').children[0] as Paragraph;

        expect(para.children.find(c => c.type === NodeTypes.noTranslate)).toBeUndefined();
        expect(para.children.find(c => c.type === 'mdxJsxTextElement')).toMatchObject({ name: 'NoTranslate' });
      });
    });

    describe('NoTranslate component', () => {
      it('should transform <NoTranslate> to a readme-no-translate node inside its paragraph', () => {
        const ast = processWithNewTypes('<NoTranslate>Acme **Cloud**</NoTranslate> is great');

        expect(ast.children).toHaveLength(1);
        expect(ast.children[0]).toMatchObject({
          type: 'paragraph',
          children: [
            {
              type: NodeTypes.noTranslate,
              data: { hName: 'NoTranslate' },
              children: [
                { type: 'text', value: 'Acme ' },
                { type: 'strong', children: [{ type: 'text', value: 'Cloud' }] },
              ],
            },
            { type: 'text', value: ' is great' },
          ],
        });
      });

      it.each([
        [
          'markdown in the body',
          'Hello <NoTranslate>Acme **Cloud**</NoTranslate> world',
          [
            [NodeTypes.noTranslate, '<NoTranslate>Acme **Cloud**</NoTranslate>'],
            ['text', 'Acme '],
            ['strong', '**Cloud**'],
            ['text', 'Cloud'],
          ],
        ],
        [
          'a NoTranslate nested in the body',
          'Hello <NoTranslate>a <NoTranslate>**b**</NoTranslate> c</NoTranslate> end',
          [
            [NodeTypes.noTranslate, '<NoTranslate>a <NoTranslate>**b**</NoTranslate> c</NoTranslate>'],
            ['text', 'a '],
            [NodeTypes.noTranslate, '<NoTranslate>**b**</NoTranslate>'],
            ['strong', '**b**'],
            ['text', 'b'],
            ['text', ' c'],
          ],
        ],
        [
          'a NoTranslate alone in the body',
          'Use <NoTranslate><NoTranslate>**b**</NoTranslate></NoTranslate> now',
          [
            [NodeTypes.noTranslate, '<NoTranslate><NoTranslate>**b**</NoTranslate></NoTranslate>'],
            [NodeTypes.noTranslate, '<NoTranslate>**b**</NoTranslate>'],
            ['strong', '**b**'],
            ['text', 'b'],
          ],
        ],
        [
          'a NoTranslate in a heading',
          '## Hello <NoTranslate>Acme __Cloud__</NoTranslate>',
          [
            [NodeTypes.noTranslate, '<NoTranslate>Acme __Cloud__</NoTranslate>'],
            ['text', 'Acme '],
            ['strong', '__Cloud__'],
            ['text', 'Cloud'],
          ],
        ],
        [
          'a NoTranslate in a table cell',
          '| Name |\n| --- |\n| <NoTranslate>Acme *Cloud*</NoTranslate> |',
          [
            [NodeTypes.noTranslate, '<NoTranslate>Acme *Cloud*</NoTranslate>'],
            ['text', 'Acme '],
            ['emphasis', '*Cloud*'],
            ['text', 'Cloud'],
          ],
        ],
      ])('should slice every node under a NoTranslate with %s to its own source', (_label, md, slices) => {
        expect(sourceSlicesUnder(md, node => node.type === NodeTypes.noTranslate)).toStrictEqual(slices);
      });
    });

    describe('block NoTranslate component', () => {
      it('should keep a block <NoTranslate> as a plain JSX element holding its blocks', () => {
        const ast = processWithNewTypes('<NoTranslate>\nPara one **bold**\n\n- item\n</NoTranslate>\n\nafter');

        expect(ast.children).toHaveLength(2);
        expect(ast.children[0]).toMatchObject({
          type: 'mdxJsxFlowElement',
          name: 'NoTranslate',
          attributes: [],
          children: [
            {
              type: 'paragraph',
              children: [
                { type: 'text', value: 'Para one ' },
                { type: 'strong', children: [{ type: 'text', value: 'bold' }] },
              ],
            },
            { type: 'list' },
          ],
        });
        expect(ast.children[1]).toMatchObject({ type: 'paragraph', children: [{ type: 'text', value: 'after' }] });
      });
    });

    describe('nested NoTranslate and Anchor', () => {
      it.each([
        [
          'an Anchor inside a NoTranslate',
          '<NoTranslate><Anchor target="_blank" href="https://example.com">Acme</Anchor></NoTranslate> after',
          NodeTypes.noTranslate,
          NodeTypes.anchor,
        ],
        [
          'a NoTranslate inside an Anchor',
          '<Anchor target="_blank" href="https://example.com"><NoTranslate>Acme</NoTranslate></Anchor> after',
          NodeTypes.anchor,
          NodeTypes.noTranslate,
        ],
      ])('should turn %s into nested readme nodes', (_label, md, outer, inner) => {
        const ast = processWithNewTypes(md);

        expect(ast.children[0]).toMatchObject({
          type: 'paragraph',
          children: [
            { type: outer, children: [{ type: inner, children: [{ type: 'text', value: 'Acme' }] }] },
            { type: 'text', value: ' after' },
          ],
        });
      });
    });

    describe('FileDownload component', () => {
      it('should transform <FileDownload /> to file-download node', () => {
        const md =
          '<FileDownload url="https://files.readme.io/project-files/a.pdf" filename="a.pdf" extension="pdf" />';
        const ast = processWithNewTypes(md);

        expect(ast.children).toHaveLength(1);
        expect(ast.children[0].type).toBe(NodeTypes.fileDownload);
      });
    });

    describe('Recipe component', () => {
      it('should transform <Recipe /> to recipe node', () => {
        const md = '<Recipe slug="recipe-1" title="Recipe 1" />';
        const ast = processWithNewTypes(md);

        expect(ast.children).toHaveLength(1);
        expect(ast.children[0].type).toBe(NodeTypes.recipe);

        const recipeNode = ast.children[0] as Recipe;
        expect(recipeNode.slug).toBe('recipe-1');
        expect(recipeNode.title).toBe('Recipe 1');
      });

      it('should preserve all Recipe attributes', () => {
        const md = '<Recipe slug="my-recipe" title="My Recipe" emoji="🍳" backgroundColor="#fff" />';
        const ast = processWithNewTypes(md);

        const recipeNode = ast.children[0] as Recipe;
        expect(recipeNode.slug).toBe('my-recipe');
        expect(recipeNode.title).toBe('My Recipe');
        expect(recipeNode.emoji).toBe('🍳');
        expect(recipeNode.backgroundColor).toBe('#fff');
      });
    });

    describe('unknown components', () => {
      it('should leave unknown components as mdxJsxFlowElement', () => {
        const md = '<CustomComponent prop="value" />';
        const ast = processWithNewTypes(md);

        expect(ast.children).toHaveLength(1);
        expect(ast.children[0].type).toBe('mdxJsxFlowElement');
      });
    });

    describe('multiple components', () => {
      it('should transform multiple components in a document', () => {
        const md = `<Image src="test.png" alt="Test" />

<Recipe slug="recipe-1" title="Recipe 1" />`;
        const ast = processWithNewTypes(md);

        expect(ast.children).toHaveLength(2);
        expect(ast.children[0].type).toBe(NodeTypes.imageBlock);
        expect(ast.children[1].type).toBe(NodeTypes.recipe);
      });
    });
  });

  describe('magic blocks', () => {
    it('should transform magic block image to image-block node', () => {
      // Magic block images are now transformed to 'image-block' type
      // Magic block image array format: [url, title, alt]
      const md = `[block:image]
{
  "images": [
    {
      "image": [
        "https://example.com/photo.jpg",
        "Image title",
        "Alt text"
      ],
      "align": "center"
    }
  ]
}
[/block]`;
      const ast = processWithNewTypes(md);

      expect(ast.children).toHaveLength(1);
      expect(ast.children[0].type).toBe(NodeTypes.imageBlock);

      const imageNode = ast.children[0] as ImageBlock;
      expect(imageNode.src).toBe('https://example.com/photo.jpg');
      expect(imageNode.title).toBe('Image title');
      expect(imageNode.alt).toBe('Alt text');
      expect(imageNode.align).toBe('center');
      expect(imageNode.data?.hName).toBe('img');
      expect(imageNode.data?.hProperties?.src).toBe('https://example.com/photo.jpg');
    });

    it('should validate magic block image align to a known ImageAlign value', () => {
      const md = `[block:image]
{
  "images": [
    {
      "image": [
        "https://example.com/photo.jpg",
        "",
        ""
      ],
      "align": "center"
    }
  ]
}
[/block]`;
      const ast = processWithNewTypes(md);

      const imageNode = ast.children[0] as ImageBlock;
      expect(imageNode.align).toBe('center');
      expect(imageNode.data?.hProperties?.align).toBe('center');
    });

    it('should map magic block image width to sizing', () => {
      const md = `[block:image]
{
  "images": [
    {
      "image": [
        "https://example.com/photo.jpg",
        "",
        ""
      ],
      "sizing": "80"
    }
  ]
}
[/block]`;
      const ast = processWithNewTypes(md);

      const imageNode = ast.children[0] as ImageBlock;
      expect(imageNode.sizing).toBe('80%');
      expect(imageNode.width).toBe('80%');
      expect(imageNode.data?.hProperties?.sizing).toBe('80%');
      expect(imageNode.data?.hProperties?.width).toBe('80%');
    });

    it('should normalize magic block image border to boolean', () => {
      const md = `[block:image]
{
  "images": [
    {
      "image": [
        "https://example.com/photo.jpg",
        "",
        ""
      ],
      "border": true
    }
  ]
}
[/block]`;
      const ast = processWithNewTypes(md);

      const imageNode = ast.children[0] as ImageBlock;
      expect(imageNode.border).toBe(true);
      expect(imageNode.data?.hProperties?.border).toBe(true);
    });

    it('should flatten figure (magic block image with caption) into image-block with caption', () => {
      const md = `[block:image]
{
  "images": [
    {
      "image": [
        "https://example.com/photo.jpg",
        "",
        ""
      ],
      "caption": "A caption",
      "border": true
    }
  ]
}
[/block]`;
      const ast = processWithNewTypes(md);

      expect(ast.children).toHaveLength(1);
      expect(ast.children[0].type).toBe(NodeTypes.imageBlock);

      const imageNode = ast.children[0] as ImageBlock;
      expect(imageNode.border).toBe(true);
      expect(imageNode.data?.hProperties?.border).toBe(true);
      expect(imageNode.caption).toBe('A caption');
      expect(imageNode.data?.hProperties?.caption).toBe('A caption');
    });

    it('should handle mix of magic blocks and JSX components', () => {
      // Both magic block images and JSX <Image /> become 'image-block' type
      const md = `[block:image]
{
  "images": [
    {
      "image": [
        "https://example.com/magic.jpg",
        "Magic image title",
        "Magic alt"
      ]
    }
  ]
}
[/block]

<Image src="https://example.com/jsx.jpg" alt="JSX image" />

<Callout icon="📘" theme="info">
Some callout content
</Callout>`;
      const ast = processWithNewTypes(md);

      expect(ast.children).toHaveLength(3);
      expect(ast.children[0].type).toBe(NodeTypes.imageBlock); // Magic block becomes 'image-block'
      expect(ast.children[1].type).toBe(NodeTypes.imageBlock); // JSX becomes 'image-block'
      expect(ast.children[2].type).toBe(NodeTypes.callout);

      const magicImage = ast.children[0] as ImageBlock;
      expect(magicImage.src).toBe('https://example.com/magic.jpg');
      expect(magicImage.data?.hProperties?.src).toBe('https://example.com/magic.jpg');

      const jsxImage = ast.children[1] as ImageBlock;
      expect(jsxImage.data?.hProperties?.src).toBe('https://example.com/jsx.jpg');
    });

    it('should transform magic block embed to embed-block node', () => {
      const md = `[block:embed]
{
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "title": "Never Gonna Give You Up",
  "html": "<iframe></iframe>"
}
[/block]`;
      const ast = processWithNewTypes(md);

      expect(ast.children).toHaveLength(1);
      expect(ast.children[0].type).toBe(NodeTypes.embedBlock);

      const embedNode = ast.children[0] as EmbedBlock;
      expect(embedNode.url).toBe('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
      expect(embedNode.title).toBe('Never Gonna Give You Up');
      expect(embedNode.data?.hName).toBe('embed');
      expect(embedNode.data?.hProperties?.url).toBe('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    });

    it('should transform magic block recipe to recipe node', () => {
      const md = `[block:tutorial-tile]
{
  "slug": "my-recipe",
  "title": "My Recipe"
}
[/block]`;
      const ast = processWithNewTypes(md);

      expect(ast.children).toHaveLength(1);
      expect(ast.children[0].type).toBe(NodeTypes.recipe);

      const recipeNode = ast.children[0] as Recipe;
      expect(recipeNode.slug).toBe('my-recipe');
      expect(recipeNode.title).toBe('My Recipe');
    });

    it('should handle magic block callout (blockquote syntax)', () => {
      const md = `> 📘 Info Title
>
> This is callout content.`;
      const ast = processWithNewTypes(md);

      expect(ast.children).toHaveLength(1);
      expect(ast.children[0].type).toBe(NodeTypes.callout);

      const calloutNode = ast.children[0] as Callout;
      expect(calloutNode.data?.hProperties?.icon).toBe('📘');
      expect(calloutNode.data?.hProperties?.theme).toBe('info');
    });

    it('should transform magic block callout ([block:callout] syntax) to rdme-callout node', () => {
      const md = `[block:callout]
{
  "type": "info",
  "title": "Info Title",
  "body": "This is the callout body."
}
[/block]`;
      const ast = processWithNewTypes(md);

      expect(ast.children).toHaveLength(1);
      expect(ast.children[0].type).toBe(NodeTypes.callout);

      const calloutNode = ast.children[0] as Callout;
      expect(calloutNode.data?.hProperties?.icon).toBe('📘');
      expect(calloutNode.data?.hProperties?.theme).toBe('info');
      expect(calloutNode.data?.hName).toBe('Callout');
    });

    it('should handle basic markdown image', () => {
      const md = '![Alt text](https://example.com/image.jpg)';
      const ast = processWithNewTypes(md);

      expect(ast.children).toHaveLength(1);
      // Basic markdown images become image-block via imageTransformer
      expect(ast.children[0].type).toBe(NodeTypes.imageBlock);

      const imageNode = ast.children[0] as ImageBlock;
      expect(imageNode.src).toBe('https://example.com/image.jpg');
      expect(imageNode.alt).toBe('Alt text');
    });
  });

  describe('magic-block image promotion in tableCells (RM-16543)', () => {
    const cellMd = (cell: string) => `[block:parameters]
{
  "data": {
    "h-0": "Header",
    "0-0": ${JSON.stringify(cell)}
  },
  "cols": 1,
  "rows": 1,
  "align": ["left"]
}
[/block]`;

    const findCell = (root: Root): TableCell => {
      const table = root.children.find(c => c.type === 'table') as Table;
      const bodyRow = table.children[1];
      return bodyRow.children[0];
    };

    it('keeps `![](url)` alone in a tableCell as inline `image` (no image-block promotion)', () => {
      // Magic-block image syntax in tableCells stays inline. Authors who want a
      // captionable figure use `<Image caption="…" />` JSX instead.
      const ast = processWithNewTypes(cellMd('![](https://example.com/img.png)'));
      const cell = findCell(ast);
      expect(cell.children).toHaveLength(1);
      expect(cell.children[0].type).toBe('image');
    });

    it('keeps `![](url)` mixed with other inline content in a tableCell as inline `image`', () => {
      const ast = processWithNewTypes(cellMd('![](https://example.com/img.png)<br><br>The **bold** word.'));
      const cell = findCell(ast);
      // Image stays as inline `image` so downstream consumers can put it in a paragraph.
      expect(cell.children[0].type).toBe('image');
      expect(cell.children.some(c => c.type === 'strong')).toBe(true);
    });

    it('still promotes `![](url)` at root level to image-block', () => {
      const ast = processWithNewTypes('![](https://example.com/img.png)');
      expect(ast.children[0].type).toBe(NodeTypes.imageBlock);
    });

    it('keeps `![](url)` in a GFM tableCell as inline `image`', () => {
      const md = '| Header |\n| :-- |\n| ![](https://example.com/img.png)This is a cat |';
      const ast = processWithNewTypes(md);
      const cell = findCell(ast);
      expect(cell.children[0].type).toBe('image');
    });
  });

  describe('magic-block image promotion is skipped inside inline-only parents', () => {
    const findFirst = <T extends RootContent>(root: Root, predicate: (n: RootContent) => n is T): T | undefined => {
      const stack: RootContent[] = [...root.children];
      while (stack.length) {
        const node = stack.shift()!;
        if (predicate(node)) return node;
        if ('children' in node && Array.isArray((node as { children?: unknown[] }).children)) {
          stack.push(...(node as { children: RootContent[] }).children);
        }
      }
      return undefined;
    };

    it('keeps `![](url)` alone in a heading as inline `image`', () => {
      const ast = processWithNewTypes('## ![Logo](https://example.com/logo.png)');
      const heading = ast.children[0] as Heading;
      expect(heading.type).toBe('heading');
      expect(heading.children).toHaveLength(1);
      expect(heading.children[0].type).toBe('image');
    });

    it('keeps `![](url)` mixed with text in a heading as inline `image`', () => {
      const ast = processWithNewTypes('## What? ![Logo](https://example.com/logo.png)');
      const heading = ast.children[0] as Heading;
      expect(heading.type).toBe('heading');
      expect(heading.children.some(c => c.type === 'image')).toBe(true);
      expect(heading.children.some(c => c.type === 'text')).toBe(true);
    });

    it('keeps `![](url)` inside a link as inline `image`', () => {
      const ast = processWithNewTypes('[![Logo](https://example.com/logo.png)](https://example.com)');
      const link = findFirst(
        ast,
        (n): n is RootContent & { children: RootContent[]; type: 'link' } => n.type === 'link',
      );
      expect(link).toBeDefined();
      expect(link!.children[0].type).toBe('image');
    });

    it('keeps `![](url)` inside emphasis as inline `image`', () => {
      const ast = processWithNewTypes('*![Logo](https://example.com/logo.png)*');
      const em = findFirst(
        ast,
        (n): n is RootContent & { children: RootContent[]; type: 'emphasis' } => n.type === 'emphasis',
      );
      expect(em).toBeDefined();
      expect(em!.children[0].type).toBe('image');
    });

    it('keeps `![](url)` inside strong as inline `image`', () => {
      const ast = processWithNewTypes('**![Logo](https://example.com/logo.png)**');
      const strong = findFirst(
        ast,
        (n): n is RootContent & { children: RootContent[]; type: 'strong' } => n.type === 'strong',
      );
      expect(strong).toBeDefined();
      expect(strong!.children[0].type).toBe('image');
    });

    it('keeps `![](url)` inside delete (GFM strikethrough) as inline `image`', () => {
      const ast = processWithNewTypes('~~![Logo](https://example.com/logo.png)~~');
      const del = findFirst(
        ast,
        (n): n is RootContent & { children: RootContent[]; type: 'delete' } => n.type === 'delete',
      );
      expect(del).toBeDefined();
      expect(del!.children[0].type).toBe('image');
    });

    it('keeps `![](url)` inside a linkReference as inline `image`', () => {
      const md = '[![Logo](https://example.com/logo.png)][ref]\n\n[ref]: https://example.com';
      const ast = processWithNewTypes(md);
      const linkRef = findFirst(
        ast,
        (n): n is RootContent & { children: RootContent[]; type: 'linkReference' } => n.type === 'linkReference',
      );
      expect(linkRef).toBeDefined();
      expect(linkRef!.children[0].type).toBe('image');
    });
  });

  describe('HTML figure reassembly', () => {
    it('should reassemble <figure> with image and figcaption into an image-block', () => {
      const md = `<figure>
![Alt text](https://example.com/image.png)
<figcaption>Hello World</figcaption>
</figure>`;

      const ast = processWithNewTypes(md);
      const imageNode = ast.children[0] as ImageBlock;

      expect(imageNode.type).toBe(NodeTypes.imageBlock);
      expect(imageNode.data?.hProperties?.src).toBe('https://example.com/image.png');
      expect(imageNode.caption).toBe('Hello World');
      expect(imageNode.data?.hProperties?.caption).toBe('Hello World');
    });

    it('should handle <figure> with image but no figcaption', () => {
      const md = `<figure>
![Alt text](https://example.com/image.png)
</figure>`;

      const ast = processWithNewTypes(md);
      const imageNode = ast.children[0] as ImageBlock;

      expect(imageNode.type).toBe(NodeTypes.imageBlock);
      expect(imageNode.data?.hProperties?.src).toBe('https://example.com/image.png');
      expect(imageNode.caption).toBeUndefined();
    });

    it('should handle <figure> with combined figcaption and closing tag', () => {
      const md = `<figure>
![](https://example.com/photo.jpg)
<figcaption>Caption text</figcaption></figure>`;

      const ast = processWithNewTypes(md);
      const imageNode = ast.children[0] as ImageBlock;

      expect(imageNode.type).toBe(NodeTypes.imageBlock);
      expect(imageNode.caption).toBe('Caption text');
    });

    it('should preserve alt text from the image', () => {
      const md = `<figure>
![My alt text](https://example.com/image.png)
<figcaption>A caption</figcaption>
</figure>`;

      const ast = processWithNewTypes(md);
      const imageNode = ast.children[0] as ImageBlock;

      expect(imageNode.data?.hProperties?.alt).toBe('My alt text');
    });

    it('should handle entire figure block on a single line', () => {
      const md = '<figure>![](https://example.com/image.png)<figcaption>Hello World</figcaption></figure>';

      const ast = processWithNewTypes(md);
      const imageNode = ast.children[0] as ImageBlock;
      expect(imageNode.type).toBe(NodeTypes.imageBlock);
      expect(imageNode.caption).toBe('Hello World');
    });

    it('should render <figure> with figcaption as a figure element without newEditorTypes', () => {
      const md = `<figure>
![Alt text](https://example.com/image.png)
<figcaption>Hello World</figcaption>
</figure>`;

      const hast = mdxish(md) as HastRoot;
      expect(hast.children.length).toBeGreaterThan(0);

      const figure = hast.children[0] as { tagName?: string };
      expect(figure.tagName).toBe('figure');
    });

    it('should not affect standalone html blocks', () => {
      const md = '<div>Hello</div>';
      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe('html');
    });

    it('should not match escaped opening tag', () => {
      const md = `\\<figure>
![](https://example.com/image.png)
<figcaption>Hello</figcaption>
</figure>`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).not.toBe(NodeTypes.imageBlock);
    });

    it('should not match opening tag wrapped in inline code', () => {
      const md = `\`<figure>\`
![](https://example.com/image.png)
<figcaption>Hello</figcaption>
</figure>`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).not.toBe(NodeTypes.imageBlock);
    });

    it('should not match opening tag wrapped in bold', () => {
      const md = `**<figure>**
![](https://example.com/image.png)
<figcaption>Hello</figcaption>
</figure>`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).not.toBe(NodeTypes.imageBlock);
    });

    it('should not extract caption when figcaption is wrapped in inline code', () => {
      const md = `<figure>
![](https://example.com/image.png)
\`<figcaption>Hello</figcaption>\`
</figure>`;

      const ast = processWithNewTypes(md);
      const imageNode = ast.children[0] as ImageBlock;
      expect(imageNode.type).toBe(NodeTypes.imageBlock);
      expect(imageNode.caption).toBeUndefined();
    });

    it('should not extract caption when figcaption is wrapped in bold', () => {
      const md = `<figure>
![](https://example.com/image.png)
**<figcaption>Hello</figcaption>**
</figure>`;

      const ast = processWithNewTypes(md);
      const imageNode = ast.children[0] as ImageBlock;
      expect(imageNode.type).toBe(NodeTypes.imageBlock);
      expect(imageNode.caption).toBeUndefined();
    });

    it('should not match when closing tag is wrapped in inline code', () => {
      const md = `<figure>
![](https://example.com/image.png)
<figcaption>Hello</figcaption>
\`</figure>\``;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).not.toBe(NodeTypes.imageBlock);
    });

    it('should not match when closing tag is wrapped in bold', () => {
      const md = `<figure>
![](https://example.com/image.png)
<figcaption>Hello</figcaption>
**</figure>**`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).not.toBe(NodeTypes.imageBlock);
    });

    it('should reassemble figure inside a callout', () => {
      const md = `> 📘 Note
>
> <figure>
> ![](https://example.com/image.png)
> <figcaption>Hello</figcaption>
> </figure>`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe(NodeTypes.callout);
      const callout = ast.children[0] as Callout;
      const imageBlock = callout.children.find(c => c.type === NodeTypes.imageBlock) as ImageBlock;
      expect(imageBlock).toBeDefined();
      expect(imageBlock.caption).toBe('Hello');
    });

    it('should reassemble single-line figure inside a callout', () => {
      const md = `> 📘 Note
>
> <figure>![](https://example.com/image.png)<figcaption>Hello</figcaption></figure>`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe(NodeTypes.callout);
      const callout = ast.children[0] as Callout;
      const imageBlock = callout.children.find(c => c.type === NodeTypes.imageBlock) as ImageBlock;
      expect(imageBlock).toBeDefined();
      expect(imageBlock.caption).toBe('Hello');
    });

    it('should handle <figure> with attributes', () => {
      const md = `<figure class="special">
![](https://example.com/image.png)
<figcaption>With attrs</figcaption>
</figure>`;

      const ast = processWithNewTypes(md);
      const imageNode = ast.children[0] as ImageBlock;
      expect(imageNode.type).toBe(NodeTypes.imageBlock);
      expect(imageNode.caption).toBe('With attrs');
    });

    it('should handle <figure> with attributes inside a callout', () => {
      const md = `> 📘 Note
>
> <figure class="special">![](https://example.com/image.png)<figcaption>Attrs</figcaption></figure>`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe(NodeTypes.callout);
      const callout = ast.children[0] as Callout;
      const imageBlock = callout.children.find(c => c.type === NodeTypes.imageBlock) as ImageBlock;
      expect(imageBlock).toBeDefined();
      expect(imageBlock.caption).toBe('Attrs');
    });

    it('should reassemble figure inside a GFM table cell into an image-block', () => {
      const md = `| Column |
| --- |
| <figure>![](https://example.com/image.png)<figcaption>Hello</figcaption></figure> |`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe('table');
      const table = ast.children[0] as { children: { children: { children: RootContent[] }[] }[] };
      const cell = table.children[1].children[0];
      const imageBlock = cell.children.find(c => c.type === NodeTypes.imageBlock) as ImageBlock;
      expect(imageBlock).toBeDefined();
      expect(imageBlock.caption).toBe('Hello');
    });

    it('should leave figure inside a JSX table as opaque table content', () => {
      const md = `<Table>
<thead>
  <tr>
    <th>Column</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td><figure>![](https://example.com/image.png)<figcaption>Hello</figcaption></figure></td>
  </tr>
</tbody>
</Table>`;

      const ast = processWithNewTypes(md);
      expect(ast.children).toHaveLength(1);
      // Without blank lines inside <td>, JSX tables treat content as opaque —
      // <figure> is not parsed into separate MDAST nodes
      expect(ast.children[0].type).toBe('table');
    });

    it('should reassemble figure inside a JSX table with blank lines', () => {
      const md = `<Table>
<thead>
  <tr>
    <th>Figure</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>

<figure>
![](https://example.com/image.png)
<figcaption>Hello World</figcaption>
</figure>

    </td>
  </tr>
</tbody>
</Table>`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe('table');
      // With blank lines inside <td>, the parser treats <figure> as an mdxJsxFlowElement
      // and its content is tokenized — so the image and figcaption are accessible
      const table = ast.children[0] as { children: { children: { children: RootContent[] }[] }[] };
      const cell = table.children[1].children[0];
      const imageBlock = cell.children.find(c => c.type === NodeTypes.imageBlock) as ImageBlock;
      expect(imageBlock).toBeDefined();
      expect(imageBlock.caption).toBe('Hello World');
    });

    it('should treat incomplete figure syntax in a GFM table as text', () => {
      const md = `| Content |
| --- |
| <figure>![](https://example.com/image.png) |`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe('table');
    });

    it('should treat figure with missing closing tag in a GFM table as text', () => {
      const md = `| Content |
| --- |
| <figure>![](https://example.com/image.png)<figcaption>Hello</figcaption> |`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe('table');
    });

    it('should treat mangled figure syntax in a GFM table as text', () => {
      const md = `| Content |
| --- |
| \\<figure>![](https://example.com/image.png)<figcaption>Hello</figcaption></figure> |`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe('table');
    });

    it('should handle figure after a callout', () => {
      const md = `> 📘 Note
>
> Some text

<figure>
![](https://example.com/image.png)
<figcaption>Hello</figcaption>
</figure>`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe(NodeTypes.callout);
      expect(ast.children[1].type).toBe(NodeTypes.imageBlock);
      expect((ast.children[1] as ImageBlock).caption).toBe('Hello');
    });

    it('should handle figure between two callouts', () => {
      const md = `> 📘 First
>
> Text

<figure>
![](https://example.com/image.png)
<figcaption>Caption</figcaption>
</figure>

> ⚠️ Second
>
> More text`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe(NodeTypes.callout);
      expect(ast.children[1].type).toBe(NodeTypes.imageBlock);
      expect((ast.children[1] as ImageBlock).caption).toBe('Caption');
      expect(ast.children[2].type).toBe(NodeTypes.callout);
    });

    it('should handle figure after a GFM table', () => {
      const md = `| A | B |
| --- | --- |
| 1 | 2 |

<figure>
![](https://example.com/image.png)
<figcaption>After table</figcaption>
</figure>`;

      const ast = processWithNewTypes(md);
      expect(ast.children[0].type).toBe('table');
      expect(ast.children[1].type).toBe(NodeTypes.imageBlock);
      expect((ast.children[1] as ImageBlock).caption).toBe('After table');
    });

    it('should handle figure after a JSX table', () => {
      const md = `<Table>
<thead>
  <tr>
    <th>Header</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>Cell</td>
  </tr>
</tbody>
</Table>

<figure>
![](https://example.com/image.png)
<figcaption>After JSX table</figcaption>
</figure>`;

      const ast = processWithNewTypes(md);
      const figureNode = ast.children.find(c => c.type === NodeTypes.imageBlock) as ImageBlock;
      expect(figureNode).toBeDefined();
      expect(figureNode.caption).toBe('After JSX table');
    });
  });

  describe('with newEditorTypes disabled (default)', () => {
    const processWithoutNewTypes = (md: string): Root => {
      const { processor, parserReadyContent } = mdxishAstProcessor(md);
      return processor.runSync(processor.parse(parserReadyContent), parserReadyContent) as Root;
    };

    it('should leave Image as mdxJsxFlowElement', () => {
      const md = '<Image src="test.png" alt="Test" />';
      const ast = processWithoutNewTypes(md);

      expect(ast.children).toHaveLength(1);
      expect(ast.children[0].type).toBe('mdxJsxFlowElement');
    });

    it('should leave Recipe as mdxJsxFlowElement', () => {
      const md = '<Recipe slug="recipe-1" title="Recipe 1" />';
      const ast = processWithoutNewTypes(md);

      expect(ast.children).toHaveLength(1);
      expect(ast.children[0].type).toBe('mdxJsxFlowElement');
    });

    it('should leave Anchor as raw html nodes (rendering path unaffected)', () => {
      const md = '<Anchor href="https://readme.com">ReadMe</Anchor>';
      const ast = processWithoutNewTypes(md);

      // Anchor is excluded from mdxishComponentBlocks so it stays as raw html nodes
      // inside the paragraph — no mdxJsxFlowElement is created
      expect(ast.children[0].type).toBe('paragraph');
      const para = ast.children[0] as Paragraph;
      const htmlNodes = para.children.filter(c => c.type === 'html');
      expect(htmlNodes.length).toBeGreaterThan(0);
      expect(para.children.find(c => c.type === 'mdxJsxFlowElement')).toBeUndefined();
    });

    it.each([
      ['at the start of a line', '<NoTranslate>Acme</NoTranslate> is great', [{ type: 'text', value: ' is great' }]],
      ['alone on its line', '<NoTranslate>Acme</NoTranslate>', []],
    ])('should keep a NoTranslate %s as one JSX element in one paragraph', (_label, md, trailing) => {
      const ast = processWithoutNewTypes(md);

      expect(ast.children).toHaveLength(1);
      expect(ast.children[0]).toMatchObject({
        type: 'paragraph',
        children: [
          {
            type: 'mdxJsxTextElement',
            name: 'NoTranslate',
            children: [{ type: 'text', value: 'Acme' }],
            position: { start: { offset: 0 }, end: { offset: '<NoTranslate>Acme</NoTranslate>'.length } },
          },
          ...trailing,
        ],
      });
      expect((ast.children[0] as Paragraph).children).toHaveLength(1 + trailing.length);
    });
  });
});
