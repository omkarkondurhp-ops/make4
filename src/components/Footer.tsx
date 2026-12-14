import { MapPin, Phone, MessageCircle, Mail, Clock, Instagram } from 'lucide-react';
import type { PageSlug, SalonSettings } from '../types';
import { BRAND_LOGO_PATH, NAV_ITEMS } from './Header';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  settings: SalonSettings;
  onNavigate: (page: PageSlug) => void;
}

export function Footer({ settings, onNavigate }: FooterProps) {
  const cleanPhoneHref = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;
  const cleanSecondaryHref = settings.secondaryPhone
    ? `tel:${settings.secondaryPhone.replace(/[^\d+]/g, '')}`
    : '';
  const cleanWhatsapp = settings.whatsapp.replace(/\D/g, '');
  const whatsappUrl = cleanWhatsapp.startsWith('91')
    ? `https://wa.me/${cleanWhatsapp}`
    : `https://wa.me/91${cleanWhatsapp}`;
  const mondayHours = settings.openingHours[0];

  return (
    <footer className="bg-[#071B3A] text-[#FFFFFF] border-t border-[#F5C928]/30">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <ScrollReveal variant="up" delay={0} className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src={BRAND_LOGO_PATH}
                alt="Make 4 Unisex Salon"
                referrerPolicy="no-referrer"
                className="h-14 w-auto rounded-sm border border-[#F5C928]/40 object-cover"
              />
              <div>
                <h2 className="font-brand text-xl font-bold text-[#F5C928] tracking-wider">
                  MAKE 4 UNISEX SALON
                </h2>
              </div>
            </div>
            <p className="text-sm text-[#FFFFFF] leading-relaxed max-w-sm">
              Founded by Shrinivas Kondur &amp; Co-Founded by Padma Kondur. Built on Quality,
              Care, and Customer Satisfaction.
            </p>
          </ScrollReveal>

          {/* Navigation Mirror */}
          <ScrollReveal variant="up" delay={0.1} className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5C928] mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.slug)}
                    className="text-[#FFFFFF] hover:text-[#F5C928] transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Contact & Hours */}
          <ScrollReveal variant="up" delay={0.2} className="lg:col-span-4 space-y-3.5 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5C928] mb-5">
              Location &amp; Contact
            </h3>
            <div className="flex items-start gap-3 text-[#FFFFFF]">
              <MapPin className="w-4 h-4 text-[#F5C928] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{settings.address}</span>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Phone className="w-4 h-4 text-[#F5C928] shrink-0" aria-hidden="true" />
              <a
                href={cleanPhoneHref}
                className="text-[#FFFFFF] hover:text-[#F5C928] transition-colors tabular-nums"
              >
                {settings.phone}
              </a>
              {settings.secondaryPhone && (
                <>
                  <span aria-hidden="true" className="text-[#FFFFFF]/65">
                    /
                  </span>
                  <a
                    href={cleanSecondaryHref}
                    className="text-[#FFFFFF] hover:text-[#F5C928] transition-colors tabular-nums"
                  >
                    {settings.secondaryPhone}
                  </a>
                </>
              )}
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle className="w-4 h-4 text-[#F5C928] shrink-0" aria-hidden="true" />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFFFFF] hover:text-[#F5C928] transition-colors tabular-nums"
              >
                WhatsApp: {settings.whatsapp}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#F5C928] shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${settings.email}`}
                className="text-[#FFFFFF] hover:text-[#F5C928] transition-colors"
              >
                {settings.email}
              </a>
            </div>
            {settings.instagramUrl && (
              <div className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-[#F5C928] shrink-0" aria-hidden="true" />
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFFFFF] hover:text-[#F5C928] transition-colors"
                >
                  @make4unisexsalon (Instagram)
                </a>
              </div>
            )}
            {mondayHours && (
              <div className="flex items-center gap-3 text-[#FFFFFF] tabular-nums">
                <Clock className="w-4 h-4 text-[#F5C928] shrink-0" aria-hidden="true" />
                <span>
                  {mondayHours.closed
                    ? 'Mon: Closed'
                    : `Daily Hours: ${mondayHours.open} – ${mondayHours.close}`}
                </span>
              </div>
            )}
          </ScrollReveal>
        </div>

        <ScrollReveal
          variant="fade"
          delay={0.22}
          duration={0.65}
          className="mt-12 pt-8 border-t border-[#FFFFFF]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFFFFF]"
        >
          <p>
            © {new Date().getFullYear()}{' '}
            <span className="font-brand font-bold tracking-wide">Make 4 Unisex Salon</span>. All
            rights reserved.
          </p>
          <p>Solapur, Maharashtra · Hair · Skin Care · Makeup · Luxury Bath · Nail Care</p>
        </ScrollReveal>
      </div>
    </footer>
  );
}
