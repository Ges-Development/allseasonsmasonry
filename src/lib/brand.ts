/** Michigan LLC name (BBB and the company site). */
export const SISTER_COMPANY_NAME = 'Brick and Concrete Construction LLC';

/** Default mark used in the header, footer, and social cards until a CMS logo is uploaded. */
export const companyLogo = {
  src: '/brand/all-seasons-logo.png',
  width: 652,
  height: 519,
} as const;

/** Published company phone. Shown under the business name. */
export const companyPhone = '7347285244';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://allseasonsmasonry.com';
