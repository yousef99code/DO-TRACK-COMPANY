import assert from 'node:assert/strict';
import test from 'node:test';
import {
  checkRealEmail,
  checkRealName,
  checkRealPhone,
  isValidGithubUrl,
  isValidHttpUrl,
  sanitizeId,
} from './validation';

test('checkRealName accepts valid English, Arabic, single-word, and dotted names', () => {
  assert.equal(checkRealName('Yousef Madin').ok, true);
  assert.equal(checkRealName('Yousef').ok, true);
  assert.equal(checkRealName('Dr. Ahmed Ali').ok, true);
  assert.equal(checkRealName('يوسف مدين').ok, true);
  assert.equal(checkRealName('أحمد').ok, true);
});

test('checkRealName rejects empty names, digits, symbols, and spam repetitions', () => {
  assert.equal(checkRealName('').ok, false);
  assert.equal(checkRealName('A').ok, false);
  assert.equal(checkRealName('Ahmed 123').ok, false);
  assert.equal(checkRealName('Aaaaaa').ok, false);
});

test('checkRealPhone accepts Egypt, Gulf, 00-prefix, and international numbers', () => {
  const vodafone = checkRealPhone('01092837465');
  assert.equal(vodafone.ok, true);
  assert.equal(vodafone.badge, 'Vodafone EG');

  assert.equal(checkRealPhone('+201192837465').ok, true);
  assert.equal(checkRealPhone('00201012345678').ok, true);
  assert.equal(checkRealPhone('0551234567').ok, true);
  assert.equal(checkRealPhone('+1 415-892-7364').ok, true);
});

test('checkRealPhone blocks all-identical spam, non-digits, and too-short numbers', () => {
  assert.equal(checkRealPhone('00000000000').ok, false);
  assert.equal(checkRealPhone('99999999999').ok, false);
  assert.equal(checkRealPhone('12345').ok, false);
  assert.equal(checkRealPhone('abc1234567').ok, false);
});

test('checkRealEmail blocks disposable domains and catches common typos', () => {
  assert.equal(checkRealEmail('yousef.madin@gmail.com').ok, true);
  assert.equal(checkRealEmail('student@mailinator.com').ok, false);

  const typo = checkRealEmail('yousef@gmial.com');
  assert.equal(typo.ok, false);
  assert.equal(typo.typoFix, 'yousef@gmail.com');
});

test('URL and ID helpers validate repository links and sanitize document IDs', () => {
  assert.equal(isValidHttpUrl('https://github.com/octocat/hello-world'), true);
  assert.equal(isValidHttpUrl('javascript:alert(1)'), false);
  assert.equal(isValidGithubUrl('https://github.com/octocat/hello-world'), true);
  assert.equal(isValidGithubUrl('https://github.com/octocat'), false);
  assert.equal(sanitizeId('Back-End — Node.js!'), 'back-end-node-js');
});
