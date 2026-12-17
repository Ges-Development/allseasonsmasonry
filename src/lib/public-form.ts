const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function clip(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

export function validEmail(value: string): boolean {
  return value.length <= 200 && EMAIL.test(value);
}

export function validPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  const national = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
  return national.length >= 10 && national.length <= 15;
}

/** Only store an on-site path. Anything else becomes the contact page. */
export function safeSourcePage(value: unknown): string {
  const path = clip(value, 200);
  if (/^\/[A-Za-z0-9/_-]{0,180}$/.test(path)) return path;
  return '/contact';
}
