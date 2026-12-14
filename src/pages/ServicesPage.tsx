import { useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { RoyalButton } from '../components/RoyalButton';
import { SalonImage } from '../components/SalonImage';
import {
  LUXURY_EASE,
  SCROLL_VIEWPORT,
  ScrollStagger,
  ScrollStaggerItem,
} from '../components/ScrollReveal';
import {
  SERVICE_CATEGORIES,
  SERVICE_CATEGORY_IMAGES,
  type SalonService,
  type ServiceCategory,
} from '../types';

interface ServicesPageProps {
  services: SalonService[];
}

const CATEGORY_META: Record<
  ServiceCategory,
  { number: string; title: string; subtitle: string; highlight?: boolean }
> = {
  Hair: {
    number: '01.',
    title: 'HAIR',
    subtitle:
      'Precision haircuts, bespoke styling, dimensional hair colour, restorative keratin treatments, nourishing hair spas, and gentle wash rituals.',
  },
  'Skin Care & Facial': {
    number: '02.',
    title: 'SKIN CARE & FACIAL',
    subtitle:
      'Clarifying cleanups, gold & diamond facials, Hydra Facial 7-in-1 & 10-in-1, Korean glass-skin rituals, and targeted hydration care.',
  },
  Makeup: {
    number: '03.',
    title: 'MAKEUP',
    subtitle:
      'HD and traditional bridal artistry, reception and party glamour, engagement looks, natural daily finishes, eye artistry, and saree draping.',
  },
  'Bathtub & Luxury Bath Experience': {
    number: '04.',
    title: 'BATHTUB & LUXURY BATH EXPERIENCE',
    subtitle:
      'A serene private sanctuary featuring luxury bathtub baths, bubble baths, relaxing bath experiences, body scrubbing, and full body polishing.',
    highlight: true,
  },
  'Manicure & Pedicure': {
    number: '05.',
    title: 'MANICURE & PEDICURE',
    subtitle:
      'Signature hand and foot rituals, heel & dead skin care, nail shaping and nail art, paraffin wax therapy, and relaxing foot spas.',
  },
};

const CATEGORY_IMAGE_POSITION: Record<ServiceCategory, string> = {
  Hair: 'object-center',
  'Skin Care & Facial': 'object-center',
  Makeup: 'object-center',
  'Bathtub & Luxury Bath Experience': 'object-[50%_22%]',
  'Manicure & Pedicure': 'object-[35%_92%]',
};

export function ServicesPage({ services }: ServicesPageProps) {

  const groupedByCategory = useMemo(() => {
    const map = new Map<ServiceCategory, Map<string, SalonService[]>>();
    for (const cat of SERVICE_CATEGORIES) {
      map.set(cat, new Map());
    }
    for (const srv of services) {
      const catMap = map.get(srv.category);
      if (!catMap) continue;
      const group = srv.subGroup || 'Signature Services';
      const list = catMap.get(group) || [];
      list.push(srv);
      catMap.set(group, list);
    }
    return map;
  }, [services]);

  const scrollToCategory = (cat: ServiceCategory) => {
    const id = `service-section-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FFFFFF] text-[#071B3A] overflow-hidden">
      {/* Page Header + Category Overview Grid */}
      <section className="relative bg-[#071B3A] text-[#FFFFFF] py-14 lg:py-20 border-b border-[#F5C928]/30">
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="hidden lg:block absolute -top-24 -right-24 w-96 h-96 rounded-full border border-dashed border-[#F5C928]/20 pointer-events-none"
        />
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollStagger immediate stagger={0.08} delayChildren={0.04}>
            <ScrollStaggerItem distance={18}>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C928] mb-3">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="font-brand font-bold tracking-[0.18em]">Make 4 Unisex Salon</span> · Services
              </p>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFFFFF]">
                Salon Services &amp; Treatments
              </h1>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <p className="mt-4 text-base sm:text-lg text-[#FFFFFF] max-w-2xl leading-relaxed">
                Explore our five signature service collections. Select any category below to view
                every service curated across hair artistry, skincare, bridal makeup, luxury bath,
                and nail spa.
              </p>
            </ScrollStaggerItem>
          </ScrollStagger>

          {/* All 5 Categories Quick Overview Grid */}
          <ScrollStagger
            immediate
            stagger={0.07}
            delayChildren={0.14}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const meta = CATEGORY_META[cat];
              return (
                <ScrollStaggerItem key={cat} className="h-full">
                  <div className="luxury-card-dark h-full border border-[#F5C928]/40 bg-[#071B3A] rounded-sm overflow-hidden flex flex-col group">
                    <div className="aspect-[16/10] overflow-hidden bg-[#071B3A]">
                      <SalonImage
                        src={SERVICE_CATEGORY_IMAGES[cat]}
                        alt={meta.title}
                        className={`w-full h-full object-cover ${CATEGORY_IMAGE_POSITION[cat]} transition-transform duration-500 group-hover:scale-105`}
                        fallbackLabel={meta.title}
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5C928]">
                          {meta.number}
                        </span>
                        <h2 className="mt-1 font-display text-lg font-bold text-[#FFFFFF] leading-snug">
                          {meta.title}
                        </h2>
                      </div>
                      <RoyalButton
                        iconCategory={cat}
                        size="sm"
                        fullWidth
                        onClick={() => scrollToCategory(cat)}
                      >
                        View Services
                      </RoyalButton>
                    </div>
                  </div>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStagger>
        </div>
      </section>

      {/* Five Separate Category Sections */}
      <div className="divide-y divide-[#071B3A]/10">
        {SERVICE_CATEGORIES.map((category) => {
          const meta = CATEGORY_META[category];
          const isLuxuryDark = Boolean(meta.highlight);
          const subGroups = Array.from(groupedByCategory.get(category)?.entries() ?? []);
          const sectionId = `service-section-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

          return (
            <section
              key={category}
              id={sectionId}
              className={`py-14 lg:py-20 ${
                isLuxuryDark ? 'bg-[#071B3A] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#071B3A]'
              }`}
            >
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                {/* Category Banner Split */}
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={SCROLL_VIEWPORT}
                  transition={{ duration: 0.76, ease: LUXURY_EASE }}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border rounded-sm overflow-hidden ${
                    isLuxuryDark
                      ? 'luxury-card-dark border-[#F5C928]/45 bg-[#071B3A]'
                      : 'luxury-card border-[#071B3A]/15 bg-[#FFFFFF]'
                  }`}
                >
                  <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-[#071B3A]">
                    <SalonImage
                      src={SERVICE_CATEGORY_IMAGES[category]}
                      alt={`${meta.title} at Make 4 Unisex Salon`}
                      className={`w-full h-full object-cover ${CATEGORY_IMAGE_POSITION[category]} transition-transform duration-500 hover:scale-[1.04]`}
                      fallbackLabel={meta.title}
                    />
                  </div>

                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
                    <h2
                      className={`font-display text-3xl sm:text-4xl font-bold flex items-center gap-3 ${
                        isLuxuryDark ? 'text-[#FFFFFF]' : 'text-[#071B3A]'
                      }`}
                    >
                      {isLuxuryDark && (
                        <Sparkles className="w-6 h-6 text-[#F5C928] shrink-0" aria-hidden="true" />
                      )}
                      <span>{meta.title}</span>
                    </h2>

                    <p
                      className={`mt-4 text-base leading-relaxed ${
                        isLuxuryDark ? 'text-[#FFFFFF]' : 'text-[#071B3A]'
                      }`}
                    >
                      {meta.subtitle}
                    </p>
                  </div>
                </motion.div>

                {/* Organized Sub-Category Cards (Zero Prices Shown) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {subGroups.map(([subGroup, items], groupIdx) => (
                    <motion.article
                      key={subGroup}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={SCROLL_VIEWPORT}
                      transition={{
                        duration: 0.65,
                        delay: Math.min((groupIdx % 3) * 0.09, 0.27),
                        ease: LUXURY_EASE,
                      }}
                      className={`p-6 rounded-sm border ${
                        isLuxuryDark
                          ? 'luxury-card-dark border-[#F5C928]/35 bg-[#071B3A]'
                          : 'luxury-card border-[#071B3A]/15 bg-[#FFFFFF]'
                      }`}
                    >
                      <h3
                        className={`font-display text-2xl font-bold pb-3 border-b ${
                          isLuxuryDark
                            ? 'text-[#F5C928] border-[#F5C928]/25'
                            : 'text-[#071B3A] border-[#071B3A]/15'
                        }`}
                      >
                        {subGroup}
                      </h3>

                      <ul className="mt-4 space-y-2.5">
                        {items.map((srv) => (
                          <li
                            key={srv.id}
                            className="flex items-center gap-2.5 text-sm sm:text-base"
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[#F5C928] shrink-0"
                            />
                            <span
                              className={`font-semibold ${
                                isLuxuryDark ? 'text-[#FFFFFF]' : 'text-[#071B3A]'
                              }`}
                            >
                              {srv.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </motion.article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
