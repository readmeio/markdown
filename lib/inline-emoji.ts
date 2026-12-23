import emojiRegex from 'emoji-regex';

/** Class on the display-only span around an emoji in body text. */
export const INLINE_EMOJI_CLASS = 'rm-InlineEmoji';

const EMOJI_REGEX = emojiRegex();
const TEXT_VARIATION_SELECTOR = '\uFE0E';

/** `emoji-regex` also matches characters browsers draw as plain text, such as © and ™. */
const DRAWN_AS_EMOJI = /\p{Emoji_Presentation}|\uFE0F/u;

export interface InlineEmojiMatch {
  index: number;
  value: string;
}

/** Finds the emoji in a string that browsers draw with the colour emoji font. */
export const findInlineEmoji = (text: string): InlineEmojiMatch[] =>
  Array.from(text.matchAll(EMOJI_REGEX), match => ({ index: match.index, value: match[0] })).filter(
    ({ index, value }) => DRAWN_AS_EMOJI.test(value) && text[index + value.length] !== TEXT_VARIATION_SELECTOR,
  );
