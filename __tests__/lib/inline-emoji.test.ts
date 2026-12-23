import { describe, expect, it } from 'vitest';

import { findInlineEmoji } from '../../lib/inline-emoji';

describe('findInlineEmoji', () => {
  it.each(['✅', '⚠️', '1️⃣', '👩‍💻', '🇮🇩', '👍🏽'])('finds %s as one emoji', emoji => {
    expect(findInlineEmoji(`a ${emoji} b`)).toStrictEqual([{ index: 2, value: emoji }]);
  });

  it.each(['©', '™', '®', '↔', '1', '#', '⚠', '✅\uFE0E'])('ignores %s, which is drawn as text', text => {
    expect(findInlineEmoji(`a ${text} b`)).toStrictEqual([]);
  });

  it('finds emoji that touch each other or a word', () => {
    expect(findInlineEmoji('Hi✅🚀!')).toStrictEqual([
      { index: 2, value: '✅' },
      { index: 3, value: '🚀' },
    ]);
  });
});
