import Icon from './ui/Icon';
import { WhatsAppGlyph } from './WhatsAppButton';
import { site, whatsappLink } from '@/lib/site';

const linkedin = site.sameAs.find((u) => u.includes('linkedin.com'));

/** Thin contact strip above the main header (desktop and tablet only). */
export default function UtilityBar() {
  return (
    <div className="hidden bg-midnight text-[0.8125rem] text-steel-200 sm:block">
      <div className="mx-auto flex h-9 w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <ul className="flex items-center gap-6">
          <li>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
              <Icon name="mail" className="size-4" /> {site.email}
            </a>
          </li>
          {site.whatsapp && (
            <li>
              <a href={`tel:+${site.whatsapp}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
                +{site.whatsapp}
              </a>
            </li>
          )}
          <li className="hidden items-center gap-2 md:inline-flex">
            <Icon name="pin" className="size-4" /> Kampala, Uganda
          </li>
        </ul>
        <ul className="flex items-center gap-4">
          {site.whatsapp && (
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                <WhatsAppGlyph className="size-4" />
                <span className="sr-only">WhatsApp (opens in a new tab)</span>
              </a>
            </li>
          )}
          {linkedin && (
            <li>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                <Icon name="linkedin" className="size-4" />
                <span>LinkedIn</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
