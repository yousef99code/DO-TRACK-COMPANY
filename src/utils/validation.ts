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

export function checkRealName(raw: string): ValidationResult {
  const val = raw.trim().replace(/\s+/g, ' ');
  if (!val) return { ok: false, msg: 'Full name is required.' };
  if (val.length < 2 || val.length > 100) {
    return { ok: false, msg: 'Name must be between 2 and 100 characters.' };
  }
  if (!/^[\p{L}\s.'-]+$/u.test(val)) {
    return { ok: false, msg: 'Please use letters only (no numbers or special symbols).' };
  }
  const lettersOnly = val.replace(/[^\p{L}]/gu, '');
  if (lettersOnly.length < 2) {
    return { ok: false, msg: 'Enter at least 2 letters.' };
  }
  if (/(.)\1{4,}/u.test(lettersOnly.toLowerCase())) {
    return { ok: false, msg: 'Repeated characters detected. Enter a valid name.' };
  }
  return { ok: true, msg: 'Name looks good', badge: 'Valid' };
}

export function normalizePhoneInput(raw: string): string {
  const stripped = raw.trim().replace(/[\s\-().]/g, '');
  if (stripped.startsWith('00')) {
    return `+${stripped.slice(2)}`;
  }
  return stripped;
}

export function checkRealPhone(raw: string): ValidationResult {
  const cleaned = normalizePhoneInput(raw);
  if (!cleaned) return { ok: false, msg: 'Phone number is required.' };
  if (!/^\+?\d+$/.test(cleaned)) {
    return { ok: false, msg: 'Phone number must contain digits only (optional leading +).' };
  }

  const digitsOnly = cleaned.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 20 || cleaned.length > 25) {
    return { ok: false, msg: 'Enter a valid phone number (7 to 20 digits).' };
  }

  // Block obvious all-identical spam like 00000000000 or 99999999999
  if (/^(\d)\1+$/.test(digitsOnly)) {
    return { ok: false, msg: 'Please enter a valid phone number.' };
  }

  let region = 'Valid Phone';
  if (/^(010|011|012|015)\d{8}$/.test(cleaned)) {
    const prefix = cleaned.slice(0, 3);
    const carriers: Record<string, string> = {
      '010': 'Vodafone EG',
      '011': 'Etisalat EG',
      '012': 'Orange EG',
      '015': 'WE EG',
    };
    region = carriers[prefix] || 'Egypt Mobile';
  } else if (/^(\+?20)(10|11|12|15)\d{8}$/.test(cleaned)) {
    region = 'Egypt (+20)';
  } else if (cleaned.startsWith('+')) {
    region = 'International';
  }

  return { ok: true, msg: `${region} verified`, badge: region };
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
