import { Parser } from 'htmlparser2';

/**
 * Skip certain regions / parts of the content that htmlparser2 should not handle
 */
export const maskNonTagRegions = (html: string): string =>
  html
    .replace(/```[\s\S]*?```|~{3,}[\s\S]*?~{3,}|``(?:[^`]|`(?!`))*``|`[^`\n]*`/g, m => ' '.repeat(m.length))
    // `<<NAME>>` is legacy variable syntax — without masking,
    // htmlparser2 sees the inner `<NAME>` as a tag. Blanking any `<<` also
    // covers malformed variants like `<<string>`.
    .replace(/<</g, '  ')
    // skip escaped tag openers
    .replace(/\\</g, '  ');

interface TagEvent {
  end: number;
  name: string;
  start: number;
}

/**
 * `isSelfClosing` — source ends with `/>`.
 * `isStrayCloser` — source starts with `</`. htmlparser2 follows the HTML5
 *   spec and rewrites stray void closers (`</br>`, `</p>`) into `onopentag`
 *   events; this flag lets consumers tell that apart from a real opener.
 */
interface OpenEvent extends TagEvent {
  isSelfClosing: boolean;
  isStrayCloser: boolean;
}

// Implicit means the tag was opened but not closed
interface CloseEvent extends TagEvent {
  implicit: boolean;
}

interface TagWalkHandlers {
  onClose?: (event: CloseEvent) => void;
  onOpen?: (event: OpenEvent) => void;
  /** A `</name>` that closes nothing open. */
  onStrayClose?: (event: TagEvent) => void;
}

type ParserCallbacks = NonNullable<ConstructorParameters<typeof Parser>[0]>;

/** htmlparser2 parser with hooks for tag events it otherwise handles silently. */
class TagWalkParser extends Parser {
  private closedExplicitly = false;

  private openedDuringClose = false;

  constructor(
    cbs: ParserCallbacks,
    options: ConstructorParameters<typeof Parser>[1],
    private readonly source: string,
    private readonly handlers: TagWalkHandlers,
  ) {
    super(
      {
        ...cbs,
        onopentag: (...args) => {
          this.openedDuringClose = true;
          cbs.onopentag?.(...args);
        },
        onclosetag: (name, implicit) => {
          if (!implicit) this.closedExplicitly = true;
          cbs.onclosetag?.(name, implicit);
        },
      },
      options,
    );
  }

  // Reports closers that closed nothing: htmlparser2 drops them, or turns a stray `</p>`/`</br>` into an opener
  override onclosetag(nameStart: number, endIndex: number): void {
    this.closedExplicitly = false;
    this.openedDuringClose = false;
    const start = this.startIndex;
    super.onclosetag(nameStart, endIndex);

    const closedAnOpenTag = this.closedExplicitly && !this.openedDuringClose;
    if (closedAnOpenTag) return;

    const gt = this.source.indexOf('>', endIndex);
    const end = gt === -1 ? this.source.length : gt + 1;
    this.handlers.onStrayClose?.({ name: this.source.slice(nameStart, endIndex), start, end });
  }
}

/**
 * Drive htmlparser2 over `html` (after masking non-tag regions) and emit
 * tag-balance events. `start`/`end` use the original-string offsets, so
 * callers can splice against the input directly.
 */
export const walkTags = (html: string, handlers: TagWalkHandlers) => {
  const masked = maskNonTagRegions(html);
  // htmlparser2's endIndex points at the `>` (inclusive); +1 lands just past
  // it, which is what callers want for splicing.
  const tagEnd = (parser: Parser) => (parser.endIndex ?? parser.startIndex) + 1;

  const parser: TagWalkParser = new TagWalkParser(
    {
      onopentag(name) {
        const start = parser.startIndex;
        const end = tagEnd(parser);
        handlers.onOpen?.({
          name,
          start,
          end,
          isSelfClosing: html[end - 2] === '/',
          isStrayCloser: html[start + 1] === '/',
        });
      },
      onclosetag(name, implicit) {
        handlers.onClose?.({ name, start: parser.startIndex, end: tagEnd(parser), implicit });
      },
    },
    {
      lowerCaseAttributeNames: false,
      lowerCaseTags: false,
      recognizeSelfClosing: true,
    },
    masked,
    handlers,
  );
  parser.write(masked);
  parser.end();
};
