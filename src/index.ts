// biome-ignore lint/correctness/useJsonImportAttributes: import attributes are not allowed when compiling to CommonJS
import data from './emotes.json';

/**
 * destiny.gg emote names.
 *
 * @example
 * ```ts
 * emotes;
 * // => ['Abathur', 'AbaW', 'AMAZIN', ...]
 * ```
 */
export const emotes: string[] = data;
