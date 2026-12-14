/** Display phone as-is when already formatted; otherwise leave digits (OLD showed raw). */
export function formatPhoneDisplay(phone: string | null | undefined) {
  if (!phone) return '';
  return phone.trim();
}

export function phoneHref(phone: string | null | undefined) {
  if (!phone) return undefined;
  return `tel:${phone.replace(/\D/g, '')}`;
}
