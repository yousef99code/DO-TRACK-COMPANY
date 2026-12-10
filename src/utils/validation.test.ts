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

test('checkRealName accepts valid English and Arabic full names', () => {
  assert.equal(checkRealName('Yousef Madin').ok, true);
  assert.equal(checkRealName('Ahmed Mohamed Ali').ok, true);
  assert.equal(checkRealName('يوسف مدين').ok, true);
});

test('checkRealName rejects fake names, single words, digits, and keyboard patterns', () => {
  assert.equal(checkRealName('Ahmed').ok, false);
  assert.equal(checkRealName('test user').ok, false);
  assert.equal(checkRealName('Ahmed 123').ok, false);
  assert.equal(checkRealName('Aaaa Bbbb').ok, false);
  assert.equal(checkRealName('Qwerty Asdf').ok, false);
});

test('checkRealPhone accepts valid Egypt mobile and international E.164 numbers', () => {
  const vodafone = checkRealPhone('01092837465');
  assert.equal(vodafone.ok, true);
  assert.equal(vodafone.badge, 'Vodafone EG');

  const intl = checkRealPhone('+201192837465');
  assert.equal(intl.ok, true);

  const us = checkRealPhone('+14158927364');
  assert.equal(us.ok, true);
});

test('checkRealPhone blocks sequential, repeated, and malformed numbers', () => {
  assert.equal(checkRealPhone('01012345678').ok, false);
  assert.equal(checkRealPhone('01099999999').ok, false);
  assert.equal(checkRealPhone('01912345678').ok, false);
  assert.equal(checkRealPhone('12345').ok, false);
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
