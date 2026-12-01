export const site = {
  name: 'Cyntax Innovations',
  legalName: 'Cyntax Innovations',
  // Spellings people search for. Helps Google connect "Cyntax" queries to us (not "Syntax").
  alternateNames: ['Cyntax', 'CYNTAX INNOVATIONS', 'Cyntax Innovations Uganda'],
  url: 'https://cyntaxinnovations.com',
  email: 'hello@cyntaxinnovations.com',
  location: 'Kampala, Uganda',
  // WhatsApp / phone in international format, digits only, e.g. '2567XXXXXXXX'.
  // Leave empty to hide the WhatsApp button and phone number across the site.
  whatsapp: '' as string,
  tagline: 'Secure software, systems and strategy for growing businesses in Uganda and across Africa.',
  description:
    'Cyntax Innovations designs, builds and secures custom software, cybersecurity services, Microsoft Dynamics 365 Business Central ERP, integrations and automation for businesses in Uganda and across Africa. Makers of ZentroApp, the EFRIS-compliant POS.',
} as const;

export type SocialNetwork = 'linkedin' | 'facebook' | 'x' | 'instagram';

/**
 * Official Cyntax profiles. Shown in the footer and contact strip, and listed as `sameAs`
 * in the Organization structured data (the strongest signal of which "Cyntax" is us).
 * TODO: add Instagram (https://www.instagram.com/cyntaxinnovations/) once the account clears verification.
 */
export const socialProfiles: { network: SocialNetwork; label: string; url: string }[] = [
  { network: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/105796415/' },
  { network: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597074871560' },
  { network: 'x', label: 'X', url: 'https://x.com/cyntaxinnovate' },
];

export const sameAs = socialProfiles.map((p) => p.url);

/** "256712345678" -> "+256 712 345 678" */
export const formatPhone = (digits: string) =>
  `+${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`.trim();

export const whatsappLink = (text = 'Hello Cyntax Innovations, I would like to talk about a project.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
