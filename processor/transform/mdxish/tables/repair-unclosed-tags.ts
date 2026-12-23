import { HTML_VOID_ELEMENTS, STANDARD_HTML_TAGS } from '../../../../utils/common-html-words';

import { maskNonTagRegions, walkTags } from './tag-walker';
import { applyInserts, type Insert, type RepairResult } from './utils';

const isStandardHtmlTag = (name: string): boolean => STANDARD_HTML_TAGS.has(name.toLowerCase());

const TEXT_BODY_TAGS = new Set(['textarea', 'title']);

/**
 * MDX requires a JSX inline tag and its closer to live on the same line — not
 * just the same paragraph. (`<td>\nArray <object>\n</object></td>` still
 * throws even though there's no blank line between open and close.)
 *
 * When a pair of tags sit on different lines, return the offset of the first newline
 * after the open so the synthetic closer lands at the end of the open's line.
 * If they share a line (e.g. `<b><i>x</b>`), just use the position htmlparser2
 * decides the unclosed tag must be closed at by
 */
const findOffsetToPlaceCloser = (html: string, openTagEnd: number, forcedCloseAt: number): number => {
  const newlineIdx = html.slice(openTagEnd, forcedCloseAt).indexOf('\n');
  return newlineIdx === -1 ? forcedCloseAt : openTagEnd + newlineIdx;
};

/** Escapes each `<` in a `<textarea>`/`<title>` body, which browsers read as text but MDX parses as JSX. */
const escapeTextBody = (masked: string, from: number, to: number): Insert[] => {
  const escapes: Insert[] = [];
  let at = masked.indexOf('<', from);
  while (at !== -1 && at < to) {
    escapes.push({ offset: at, text: '\\' });
    at = masked.indexOf('<', at + 1);
  }
  return escapes;
};

/**
 * Rewrites `html` so every open tag has a matching close. Returns the input
 * unchanged when nothing needed repair, so callers can cheaply detect no-ops.
 *
 * Detection runs through htmlparser2: any close event flagged `implicit` is
 * a tag the user opened but didn't explicitly close. We pair it with the
 * matching opener (popped from a stack we maintain) and insert `</name>` at
 * the end of the opener's line, or at the trigger if they're on the same line.
 */
export const repairUnclosedTags = (html: string): RepairResult => {
  const inserts: Insert[] = [];
  const openTags: { end: number; name: string; start: number }[] = [];
  const masked = maskNonTagRegions(html);

  walkTags(html, {
    onOpen({ name, start, end, isSelfClosing, isStrayCloser }) {
      // Escape non-HTML names (custom components, typos, `<arbitrary-tag>`)
      // so MDX treats them as literal text instead of expecting a closer
      if (!isStandardHtmlTag(name)) {
        inserts.push({ offset: start, text: '\\' });
        return;
      }
      if (HTML_VOID_ELEMENTS.has(name.toLowerCase())) {
        // MDX requires void elements to be self-closing (`<br/>`, not `<br>`)
        // so we need to rewrite them to self closing tags.
        if (isStrayCloser) {
          // htmlparser2 may normalize some stray closers like `</br>` into opener
          // events <br> per the HTML5 spec. In this case remove the closing /
          // and fully rewrite the tag to self closing.
          inserts.push({ offset: start, text: `<${name}/>`, consumes: end - start });
          return;
        } else if (!isSelfClosing) {
          // Slots in the / right before the closing >
          inserts.push({ offset: end - 1, text: '/' });
        }
        return;
      }
      openTags.push({ name, start, end });
    },
    onClose({ name, start, implicit }) {
      if (HTML_VOID_ELEMENTS.has(name.toLowerCase())) return;
      if (!isStandardHtmlTag(name)) return;
      const openTag = openTags.pop();
      if (!openTag) return;
      if (implicit) {
        inserts.push({ offset: findOffsetToPlaceCloser(html, openTag.end, start), text: `</${name}>` });
      } else if (TEXT_BODY_TAGS.has(name.toLowerCase())) {
        inserts.push(...escapeTextBody(masked, openTag.end, start));
      }
    },
    onStrayClose({ name, start, end }) {
      // A stray `</br>` is a line break, not a closer
      if (isStandardHtmlTag(name) && name.toLowerCase() !== 'br') {
        inserts.push({ offset: start, text: '', consumes: end - start });
      }
    },
  });

  return applyInserts(html, inserts);
};
