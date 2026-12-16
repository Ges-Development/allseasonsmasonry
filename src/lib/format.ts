/** Format a 10-digit US number as (734) 299-6272. Leave other values trimmed. */
export function formatPhoneDisplay(phone: string | null | undefined) {
  if (!phone) return '';
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, '');
  const national = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
  if (national.length !== 10) return trimmed;
  return `(${national.slice(0, 3)}) ${national.slice(3, 6)}-${national.slice(6)}`;
}

export function formatAddress(
  address:
    | {
        street?: string | null;
        city?: string | null;
        state?: string | null;
        zip?: string | null;
      }
    | null
    | undefined,
) {
  if (!address) return '';
  const cityLine = [address.city, address.state].filter(Boolean).join(', ');
  const cityZip = [cityLine, address.zip].filter(Boolean).join(' ');
  return [address.street, cityZip].filter(Boolean).join(', ');
}

export function phoneHref(phone: string | null | undefined) {
  if (!phone) return undefined;
  return `tel:${phone.replace(/\D/g, '')}`;
}
