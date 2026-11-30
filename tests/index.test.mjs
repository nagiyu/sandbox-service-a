import { test } from 'node:test';
import assert from 'node:assert/strict';
import { greeting, topMessage } from '../dist/index.js';

test('挨拶を日本語で返す', () => {
  assert.equal(greeting('nagiyu'), 'こんにちは、nagiyu 様');
});

test('共通ライブラリの挨拶文にサービスの文言を足す', () => {
  assert.equal(topMessage('nagiyu'), 'こんにちは、nagiyu 様。sandbox-service-a へようこそ');
});
