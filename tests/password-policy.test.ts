import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { passwordSchema, loginPasswordSchema } from '../lib/validation';
import { MIN_PASSWORD_LENGTH, MAX_PASSWORD_BYTES, newPasswordError } from '../lib/password-policy';

test('new passwords and historical login use separate length policies', () => {
  const legacy = randomBytes(3).toString('hex');
  assert.equal(MIN_PASSWORD_LENGTH, 15);
  assert.ok(loginPasswordSchema.safeParse(legacy).success);
  assert.ok(!passwordSchema.safeParse(legacy).success);
  assert.ok(!passwordSchema.safeParse('ab'.repeat(7)).success);
  assert.ok(passwordSchema.safeParse('ab'.repeat(7) + 'c').success);
  assert.ok(!loginPasswordSchema.safeParse('').success);
  assert.ok(loginPasswordSchema.safeParse('ab'.repeat(64)).success);
  assert.ok(!loginPasswordSchema.safeParse('ab'.repeat(65)).success);
});

test('new passwords count code points and respect the bcrypt byte boundary', () => {
  assert.equal(MAX_PASSWORD_BYTES, 72);
  assert.ok(!passwordSchema.safeParse('🍎🍐'.repeat(7)).success);
  assert.ok(passwordSchema.safeParse('🍎🍐'.repeat(9)).success);
  assert.ok(!passwordSchema.safeParse('🍎🍐'.repeat(9) + 'x').success);
  assert.ok(passwordSchema.safeParse('xy'.repeat(36)).success);
  assert.ok(!passwordSchema.safeParse('xy'.repeat(36) + 'x').success);
});

test('passphrases retain their exact whitespace without character class requirements', () => {
  const value = '  ' + randomBytes(18).toString('hex') + '  ';
  assert.ok(passwordSchema.parse(value) === value);
  assert.ok(passwordSchema.safeParse('a long lowercase example').success);
  for (const input of [' '.repeat(17), 'x'.repeat(18), 'short']) {
    assert.ok(newPasswordError(input));
    assert.ok(!passwordSchema.safeParse(input).success);
  }
});
