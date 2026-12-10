export interface ValidationResult {
  ok: boolean;
  msg: string;
  badge?: string;
  typoFix?: string;
}

export const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'tempmail.com',
  'temp-mail.org',
  'guerrillamail.com',
  '10minutemail.com',
  'yopmail.com',
  'trashmail.com',
  'sharklasers.com',
  'getnada.com',
  'dispostable.com',
  'fakeinbox.com',
  'example.com',
  'test.com',
  'abc.com',
  'maildrop.cc',
  'throwawaymail.com',
  'mintemail.com',
  'mytemp.email',
  'mohmal.com',
  'emailondeck.com',
  'burnermail.io',
  'inboxkitten.com',
  'tempail.com',
  'tempr.email',
  'discard.email',
  'spamgourmet.com',
  'getairmail.com',
  'harakirimail.com',
  'mailnesia.com',
  'nada.email',
  'tempmailo.com',
  'fakemail.net',
  'dropmail.me',
  'anonbox.net',
  'guerrillamailblock.com',
  'grr.la',
]);

const EMAIL_TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'hotmial.com': 'hotmail.com',
  'hotmal.com': 'hotmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'outllok.com': 'outlook.com',
};

const FAKE_NAME_WORDS = new Set([
  'test',
  'testing',
  'user',
  'admin',
  'administrator',
  'fake',
  'name',
  'fullname',
  'abc',
  'abcd',
  'xyz',
  'none',
  'null',
  'undefined',
  'asdf',
  'qwerty',
  'zxcv',
  'sample',
  'demo',
  'anonymous',
  'guest',
  'root',
  'hello',
  'world',
  'john',
  'doe',
]);

export function checkRealName(raw: string): ValidationResult {
  const val = raw.trim().replace(/\s+/g, ' ');
  if (!val) return { ok: false, msg: 'Full name is required.' };
  if (val.length < 3 || val.length > 100) {
    return { ok: false, msg: 'Full name must be between 3 and 100 characters.' };
  }
  if (!/^[A-Za-z\u0600-\u06FF\s-]+$/.test(val)) {
    return { ok: false, msg: 'Letters only — numbers and symbols are blocked.' };
  }
  const words = val.split(' ').filter(Boolean);
  if (words.length < 2) {
    return { ok: false, msg: 'Enter at least First Name and Last Name.' };
  }
  for (const w of words) {
    if (w.length < 2) {
      return { ok: false, msg: 'Each name part must be at least 2 letters.' };
    }
    const low = w.toLowerCase();
    if (FAKE_NAME_WORDS.has(low)) {
      return { ok: false, msg: `"${w}" is not allowed. Enter your real name.` };
    }
    if (/(.)\1{2,}/.test(low)) {
      return { ok: false, msg: 'Repeated characters detected. Enter a real name.' };
    }
    if (/(asdf|qwer|zxcv|hjkl|uiop|bnm)/.test(low)) {
      return { ok: false, msg: 'Keyboard pattern detected. Enter a real name.' };
    }
  }
  return { ok: true, msg: 'Verified real name format', badge: 'Verified' };
}

export function checkRealPhone(raw: string): ValidationResult {
  const cleaned = raw.trim().replace(/[\s\-()]/g, '');
  if (!cleaned) return { ok: false, msg: 'Phone number is required.' };
  if (cleaned.length < 8 || cleaned.length > 25) {
    return { ok: false, msg: 'Phone number length is out of valid range.' };
  }

  let region = '';
  let subscriber = '';

  if (/^(010|011|012|015)\d{8}$/.test(cleaned)) {
    const prefix = cleaned.slice(0, 3);
    const carriers: Record<string, string> = {
      '010': 'Vodafone EG',
      '011': 'Etisalat EG',
      '012': 'Orange EG',
      '015': 'WE EG',
    };
    region = carriers[prefix] || 'Egypt Mobile';
    subscriber = cleaned.slice(3);
  } else if (/^\+20(10|11|12|15)\d{8}$/.test(cleaned)) {
    region = 'Egypt (+20)';
    subscriber = cleaned.slice(5);
  } else if (/^\+[1-9]\d{9,14}$/.test(cleaned)) {
    region = 'International E.164';
    subscriber = cleaned.slice(3);
  } else {
    return {
      ok: false,
      msg: 'Enter a valid Egypt mobile (010/011/012/015) or +E.164 number.',
    };
  }

  const digitsOnly = cleaned.replace(/\D/g, '');
  const seqPatterns = [
    '01234',
    '12345',
    '23456',
    '34567',
    '45678',
    '56789',
    '98765',
    '87654',
    '76543',
    '65432',
    '54321',
    '43210',
  ];
  if (seqPatterns.some((seq) => digitsOnly.includes(seq))) {
    return { ok: false, msg: 'Sequential dummy numbers (e.g. 12345) are blocked.' };
  }
  if (/(\d)\1{3,}/.test(subscriber)) {
    return { ok: false, msg: 'Too many repeated consecutive digits.' };
  }
  const uniqueDigits = new Set(subscriber.split('')).size;
  if (uniqueDigits < 4) {
    return { ok: false, msg: 'Phone number looks fake (too few unique digits).' };
  }

  return { ok: true, msg: `Valid ${region} number`, badge: region };
}

export function checkRealEmail(raw: string): ValidationResult {
  const val = raw.trim().toLowerCase();
  if (!val) return { ok: false, msg: 'Email address is required.' };
  if (val.length < 5 || val.length > 120) {
    return { ok: false, msg: 'Email length must be between 5 and 120 characters.' };
  }
  const rfcRegex = /^[a-z0-9._%+-]{3,64}@[a-z0-9.-]+\.[a-z]{2,12}$/;
  if (!rfcRegex.test(val)) return { ok: false, msg: 'Enter a valid email address.' };

  const [local, domain] = val.split('@');
  if (
    /^(test|fake|user|admin|1234|12345|abcd|aaaa|none|null)/.test(local) ||
    /(.)\1{3,}/.test(local)
  ) {
    return { ok: false, msg: 'Fake or dummy email prefix detected.' };
  }
  if (EMAIL_TYPOS[domain]) {
    const fixed = `${local}@${EMAIL_TYPOS[domain]}`;
    return { ok: false, typoFix: fixed, msg: `Did you mean ${fixed}?` };
  }
  if (DISPOSABLE_DOMAINS.has(domain)) {
    return { ok: false, msg: 'Disposable or temporary email domains are blocked.' };
  }
  return { ok: true, msg: 'Real email verified', badge: domain === 'gmail.com' ? 'Gmail' : 'Valid' };
}

export function isValidHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidGithubUrl(url: string): boolean {
  if (!isValidHttpUrl(url)) return false;
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.toLowerCase();
    return (
      (host === 'github.com' ||
        host === 'www.github.com' ||
        host === 'gitlab.com' ||
        host === 'bitbucket.org') &&
      parsed.pathname.split('/').filter(Boolean).length >= 2
    );
  } catch {
    return false;
  }
}

export function sanitizeId(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
  return cleaned || `item-${Date.now().toString().slice(-6)}`;
}

export function clampString(raw: string, maxLen: number): string {
  return raw.trim().slice(0, maxLen);
}

export function clampStringList(items: string[], maxItems: number, maxItemLen = 160): string[] {
  return items
    .map((item) => item.trim().slice(0, maxItemLen))
    .filter(Boolean)
    .slice(0, maxItems);
}
