export const SITE = {
  /** From astro.config `site` (SITE_URL env), without trailing slash. */
  url: import.meta.env.SITE.replace(/\/$/, ''),
  name: 'NB Networks',
  title: 'ინტერნეტ პროვაიდერი მცხეთა-მთიანეთში | NB Networks',
  description:
    'ინტერნეტის შემოყვანა მცხეთისა და დუშეთის რაიონების სოფლებში. სტაბილური ინტერნეტი 9–15 Mbps, 30 ლარიდან. WI-FI და ქსელის მონტაჟი, 24/7 მხარდაჭერა. ☎ 599-298-456',
  /** Shows the "test mode" badge in the hero corner on every page. Set to false at launch. */
  testMode: true,
  phone: '599298456',
  phoneDisplay: '599-298-456',
  phoneIntl: '+995599298456',
  email: 'lnugzar@gmail.com',
  legalName: 'ი.მ. ნუგზარ ლაფანაშვილი',
  facebook: 'https://www.facebook.com/ispnbnet',
  address: {
    street: 'ს. ჭოპორტი, მე–6 ქ. N 35',
    locality: 'დუშეთი',
    region: 'მცხეთა-მთიანეთი',
    country: 'GE',
  },
} as const;

export interface Package {
  speed: number;
  price: number;
}

export const PACKAGES: readonly Package[] = [
  { speed: 9, price: 30 },
  { speed: 12, price: 40 },
  { speed: 15, price: 50 },
];

/** `id` links are in-page sections of the home page; `href` links are separate pages. */
export const NAV_LINKS = [
  { id: 'education', label: 'სერვისი' },
  { id: 'packages', label: 'პაკეტები' },
  { href: '/internet/', label: 'დაფარვა' },
  { id: 'contact', label: 'კონტაქტი' },
] as const;

export interface LegalDoc {
  title: string;
  /** Link to the document; null shows the title as plain text. */
  href: string | null;
}

/**
 * Legal documents listed in the footer. The PDFs are built from legal/*.html
 * by `npm run legal` (scripts/legal-pdf.mjs).
 */
export const LEGAL_DOCS: readonly LegalDoc[] = [
  { title: 'აბონენტის ხელშეკრულება', href: '/legal/contract.pdf' },
  { title: 'სტანდარტული პირობები', href: '/legal/terms.pdf' },
  { title: 'საჩივრების განხილვის დებულება', href: '/legal/complaints.pdf' },
  { title: 'აბონენტის ეთიკის კოდექსი', href: '/legal/ethics.pdf' },
];

export const PAYNET_URL = 'https://paynet.ge/';

export interface Service {
  title: string;
  items: readonly string[];
}

export const SERVICES: readonly Service[] = [
  {
    title: 'მაღალ ხარისხიან სტაბილურ ინტერნეტს',
    items: ['მაღალი დონის მომსახურებას', 'მაქსიმალურად მოკლე დროში პრობლემაზე რეაგირებას'],
  },
  {
    title: 'ქსელი და WI-FI ინსტალაცია/მონტაჟი',
    items: ['WI-FI მოდემების მონტაჟი, პაროლის და სახელის ცვლილება', 'ქსელის მონტაჟი/გაყვანა'],
  },
];
