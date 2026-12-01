import Icon from './ui/Icon';
import SocialLinks from './SocialLinks';
import { WhatsAppGlyph } from './WhatsAppButton';
import { site, whatsappLink } from '@/lib/site';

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
            <Icon name="pin" className="size-4" /> {site.location}
          </li>
        </ul>
        <div className="flex items-center gap-4">
          {site.whatsapp && (
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
              <WhatsAppGlyph className="size-4" />
              <span className="sr-only">WhatsApp (opens in a new tab)</span>
            </a>
          )}
          <SocialLinks className="gap-4" linkClassName="block transition-colors hover:text-white" iconClassName="size-4" />
        </div>
      </div>
    </div>
  );
}
