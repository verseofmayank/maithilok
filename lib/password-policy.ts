// Apply only when choosing a new password. Login must accept historical inputs.
export const MIN_PASSWORD_LENGTH = 15;
export const MAX_PASSWORD_BYTES = 72;
export const passwordHelp =
  `Use at least ${MIN_PASSWORD_LENGTH} characters. Spaces and Unicode are welcome. ` +
  `The limit is ${MAX_PASSWORD_BYTES} UTF-8 bytes. Some characters use more than one byte.`;

export function newPasswordError(value: string): string | undefined {
  if (new TextEncoder().encode(value).length > MAX_PASSWORD_BYTES) {
    return `Use at most ${MAX_PASSWORD_BYTES} UTF-8 bytes. Some characters use more than one byte.`;
  }
  if (Array.from(value).length < MIN_PASSWORD_LENGTH) {
    return `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (!value.trim() || new Set(value).size === 1) {
    return 'Choose a unique passphrase instead of a blank or repeated character.';
  }
}
