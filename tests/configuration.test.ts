import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { cartSchema } from '../lib/validation';
import { escapeHtml, mailConfigured } from '../lib/mail';

const example = parseEnv(readFileSync('.env.example', 'utf8'));

test('example config selects local SQLite with external services off', () => {
  assert.ok(example.DATABASE_URL?.startsWith('file:./'));
  assert.ok(example.NEXT_PUBLIC_SITE_URL === 'http://localhost:3100');
  for (const key of [
    'LIVE_COMMERCE_ENABLED',
    'NEXT_PUBLIC_ALLOW_TEST_CHECKOUT',
    'ALLOW_LOCAL_RESET_PREVIEW',
  ]) {
    assert.ok(example[key] === 'false', key);
  }
  for (const key of [
    'DATABASE_URL_UNPOOLED',
    'RAZORPAY_KEY_ID',
    'RAZORPAY_KEY_SECRET',
    'RAZORPAY_WEBHOOK_SECRET',
    'CRON_SECRET',
    'GMAIL_USER',
    'GMAIL_APP_PASSWORD',
    'OWNER_NOTIFY_EMAIL',
    'SMTP_HOST',
    'SMTP_USER',
    'SMTP_PASSWORD',
    'SMTP_FROM',
  ]) {
    assert.ok(example[key] === '', key);
  }
});

test('mail stays disabled with the sample configuration', (t) => {
  const keys = [
    'GMAIL_USER',
    'GMAIL_APP_PASSWORD',
    'SMTP_HOST',
    'SMTP_USER',
    'SMTP_PASSWORD',
    'SMTP_FROM',
  ];
  const original = keys.map((key) => process.env[key]);
  t.after(() => {
    keys.forEach((key, index) => {
      if (original[index] === undefined) delete process.env[key];
      else process.env[key] = original[index];
    });
  });
  for (const key of keys) process.env[key] = example[key];
  assert.equal(mailConfigured(), false);
  assert.equal(escapeHtml('Tea & <milk>'), 'Tea &amp; &lt;milk&gt;');
});

test('a new cart defaults to demo and rejects unsupported modes', () => {
  const items = [{ variantId: 'sample', quantity: 1 }];
  assert.equal(cartSchema.parse({ items }).mode, 'DEMO');
  assert.equal(cartSchema.safeParse({ items, mode: 'UNKNOWN' }).success, false);
});
