import { emotes } from 'destiny.gg-emotes';
import { describe, expect, it } from 'vitest';

describe('emotes', () => {
  it('should be an array', () => {
    expect(Array.isArray(emotes)).toBe(true);
  });
});
