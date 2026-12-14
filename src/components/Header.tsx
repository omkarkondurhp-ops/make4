import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageSlug } from '../types';
import { TreatmentEmblem, type TreatmentIconKey } from './TreatmentIcons';

export const BRAND_LOGO_PATH =
  '/assets/aistudio/3edd1d5b-cf8e-4f1f-9ab3-d872b20e3a64_4a54441c.jpg';

export const NAV_ITEMS: { slug: PageSlug; label: string; icon: TreatmentIconKey }[] = [
  { slug: 'home', label: 'Home', icon: 'home' },
  { slug: 'about', label: 'About Us', icon: 'journey' },
  { slug: 'services', label: 'Services', icon: 'scissors' },
  { slug: 'reviews', label: 'Reviews', icon: 'star' },
  { slug: 'booking', label: 'Appointment Booking', icon: 'calendar' },
  { slug: 'contact', label: 'Location & Contact Us', icon: 'mapPin' },
];

interface HeaderProps {
  currentPage: PageSlug;
  onNavigate: (page: PageSlug) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (slug: PageSlug) => {
    setMobileOpen(false);
    onNavigate(slug);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF] border-b-2 border-[#F5C928] text-[#071B3A] shadow-[0_2px_18px_rgba(7,27,58,0.06)] overflow-visible">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-5 xl:px-8 min-h-[72px] lg:min-h-[84px] py-1.5 flex items-center justify-between gap-3 xl:gap-5 overflow-visible">
        {/* Attractive Luxury Brand Logo Lockup (White Background) */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex items-center gap-2 xl:gap-3 text-left shrink-0 bg-[#FFFFFF] px-2 py-1 xl:px-2.5 xl:py-1.5 rounded-sm border border-[#F5C928]/70 hover:border-[#F5C928] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#071B3A] focus-visible:outline-offset-2 cursor-pointer"
          aria-label="Make 4 Unisex Salon Home"
        >
          <div className="relative bg-[#071B3A] p-0.5 rounded-sm border-2 border-[#F5C928] overflow-hidden shrink-0 shadow-[0_2px_10px_rgba(245,201,40,0.3)]">
            <img
              src={BRAND_LOGO_PATH}
              alt="Make 4 Unisex Salon Logo"
              referrerPolicy="no-referrer"
              className="h-9 xl:h-11 w-auto rounded-[2px] object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
            />
          </div>
          <div className="pr-0.5 xl:pr-1">
            <span className="block font-header-roman text-[12.5px] sm:text-sm xl:text-lg font-bold tracking-[0.06em] text-[#071B3A] whitespace-nowrap leading-tight">
              MAKE 4 UNISEX SALON
            </span>
            <span className="hidden sm:flex items-center gap-1.5 mt-0.5 text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.16em] xl:tracking-[0.2em] text-[#071B3A] whitespace-nowrap">
              <span className="w-2.5 xl:w-3 h-[1.5px] bg-[#F5C928] inline-block" aria-hidden="true" />
              Est. 2019 · Luxury Care
            </span>
          </div>
        </button>

        {/* Desktop Navigation — Clean Beveled Porcelain Pills */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-1.5 xl:gap-3.5 overflow-visible"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => handleSelect(item.slug)}
                aria-current={active ? 'page' : undefined}
                className={`header-nav-pill shrink-0 ${
                  active ? 'header-nav-pill-active' : ''
                }`}
              >
                <span className="header-nav-pill-inner px-2.5 py-1.5 xl:px-4 xl:py-2 gap-1.5 xl:gap-2">
                  <TreatmentEmblem
                    icon={item.icon}
                    className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0 text-[#071B3A]"
                  />
                  <span
                    aria-hidden="true"
                    className={`w-px h-3.5 xl:h-4 shrink-0 ${
                      active ? 'bg-[#071B3A]/45' : 'bg-[#F5C928]'
                    }`}
                  />
                  <span className="font-display font-bold tracking-wide text-[12px] xl:text-[14px] text-[#071B3A] leading-none whitespace-nowrap">
                    {item.label}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#F5C928] border border-[#F5C928] text-[#071B3A] hover:bg-[#071B3A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#FFFFFF] border-t-2 border-[#F5C928] px-5 py-4 space-y-2.5 shadow-lg"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.slug;
            return (
              <div key={item.slug}>
                <button
                  type="button"
                  onClick={() => handleSelect(item.slug)}
                  aria-current={active ? 'page' : undefined}
                  className={`header-nav-pill w-full ${
                    active ? 'header-nav-pill-active' : ''
                  }`}
                >
                  <span className="header-nav-pill-inner w-full px-4 py-2.5 gap-2.5">
                    <TreatmentEmblem
                      icon={item.icon}
                      className="w-4 h-4 shrink-0 text-[#071B3A]"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-px h-4 shrink-0 ${
                        active ? 'bg-[#071B3A]/40' : 'bg-[#F5C928]'
                      }`}
                    />
                    <span className="font-display font-bold tracking-wide text-[15px] text-[#071B3A] leading-none">
                      {item.label}
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </nav>
      )}
    </header>
  );
}
