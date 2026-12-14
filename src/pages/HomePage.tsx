import { type MouseEvent } from 'react';
import { CheckCircle2, Scissors, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { RoyalButton } from '../components/RoyalButton';
import { SalonImage } from '../components/SalonImage';
import {
  LUXURY_EASE,
  SCROLL_VIEWPORT,
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
} from '../components/ScrollReveal';
import type { ExpertProfile, PageSlug, ReviewItem } from '../types';

interface HomePageProps {
  experts: ExpertProfile[];
  reviews: ReviewItem[];
  onNavigate: (page: PageSlug) => void;
}

const HOME_START_IMAGE =
  '/assets/aistudio/3edd1d5b-cf8e-4f1f-9ab3-d872b20e3a64_4a54441c.jpg';

const WHY_CHOOSE_PILLARS = [
  {
    index: '01.',
    title: 'Quality, Care & Trust',
    description:
      'Every guest receives dedicated personal attention rooted in our family commitment to quality grooming and beauty care.',
  },
  {
    index: '02.',
    title: 'Clinical Hygiene Standards',
    description:
      'Sanitized tools, spotless treatment rooms, and clean salon stations ensure complete comfort and peace of mind.',
  },
  {
    index: '03.',
    title: 'Complete Unisex Destination',
    description:
      'From hair styling and skin facials to luxury bathtub rituals, bridal makeup, and nail care, all under one roof.',
  },
  {
    index: '04.',
    title: 'Warm Hospitality',
    description:
      'An inviting luxury atmosphere designed so every visitor leaves feeling refreshed, polished, and confident.',
  },
];

export function HomePage({ experts, reviews, onNavigate }: HomePageProps) {
  const previewReviews = reviews.slice(0, 3);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(rawRotateY, { stiffness: 160, damping: 18 });

  const handleLogoMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * 10);
    rawRotateY.set(px * 12);
  };

  const handleLogoMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div>
      {/* 1. Starting Hero Section featuring Large Luxury Crest Showcase (No Services, No Appointment Booking) */}
      <section className="relative bg-[#071B3A] text-[#FFFFFF] overflow-hidden border-b border-[#F5C928]/25">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center min-h-[580px] lg:min-h-[680px]">
          <div className="lg:col-span-7 relative bg-[#071B3A] px-4 sm:px-8 lg:pl-8 lg:pr-4 pt-10 pb-6 lg:py-16 flex items-center justify-center">
            {/* Rotating Royal Seal Rings Behind Logo */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] lg:w-[560px] lg:h-[560px] rounded-full border border-dashed border-[#F5C928]/35 pointer-events-none"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[290px] h-[290px] sm:w-[420px] sm:h-[420px] lg:w-[480px] lg:h-[480px] rounded-full border border-[#F5C928]/20 pointer-events-none"
            />

            {/* Large 3D Interactive Luxury Logo Crest */}
            <ScrollReveal
              variant="scale"
              immediate
              duration={0.85}
              distance={20}
              className="relative w-full max-w-[820px]"
            >
              <div
                onMouseMove={handleLogoMouseMove}
                onMouseLeave={handleLogoMouseLeave}
                className="relative w-full [perspective:1100px]"
              >
                <motion.div
                  style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative group"
                >
                  {/* Main Luxury Frame with Rich Bold Gold Border & White Corner Edges */}
                  <div className="relative bg-[#071B3A] border-2 border-[#F5C928] rounded-sm p-2 sm:p-3 shadow-[0_0_65px_rgba(245,201,40,0.22)] overflow-hidden">
                    {/* Crisp White Corner Edges */}
                    <span aria-hidden="true" className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#FFFFFF] z-20" />
                    <span aria-hidden="true" className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#FFFFFF] z-20" />
                    <span aria-hidden="true" className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#FFFFFF] z-20" />
                    <span aria-hidden="true" className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#FFFFFF] z-20" />

                    <div className="relative overflow-hidden rounded-sm">
                      <SalonImage
                        src={HOME_START_IMAGE}
                        alt="Make 4 Unisex Salon official royal blue and gold logo"
                        className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        fallbackLabel="Make 4 Unisex Salon"
                      />

                      {/* Periodic Golden Light Sweep Effect */}
                      <motion.div
                        aria-hidden="true"
                        initial={{ x: '-140%', skewX: -22 }}
                        animate={{ x: ['-140%', '220%'] }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          repeatDelay: 4.2,
                          ease: 'easeInOut',
                        }}
                        className="absolute inset-y-0 w-1/3 bg-[#F5C928]/20 blur-md pointer-events-none"
                      />
                    </div>

                    {/* Signature Crest Footer Strip */}
                    <div className="mt-2 pt-2 border-t border-[#F5C928]/35 flex items-center justify-center gap-3 px-2">
                      <span className="h-px flex-1 bg-[#F5C928]/50" aria-hidden="true" />
                      <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C928] whitespace-nowrap">
                        Est. 2019 · Royal Luxury Care
                      </span>
                      <span className="h-px flex-1 bg-[#F5C928]/50" aria-hidden="true" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollStagger
            immediate
            stagger={0.1}
            delayChildren={0.08}
            className="lg:col-span-5 px-4 sm:px-8 lg:px-10 py-12 lg:py-20 flex flex-col justify-center"
          >
            <ScrollStaggerItem distance={20}>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#F5C928] mb-4">
                <span className="font-brand font-bold tracking-[0.18em]">Make 4 Unisex Salon</span> ·
                Solapur
              </p>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-normal leading-[1.1] text-[#FFFFFF] max-w-xl">
                STYLE. BEAUTY.{' '}
                <span className="text-[#F5C928]">CONFIDENCE.</span>
              </h1>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <p className="mt-6 text-base sm:text-lg text-[#FFFFFF] leading-relaxed max-w-lg">
                Welcome to{' '}
                <span className="font-brand font-bold tracking-wide text-[#FFFFFF]">
                  Make 4 Unisex Salon
                </span>
                , a modern luxury grooming and beauty sanctuary built on quality, care, and customer
                satisfaction.
              </p>
            </ScrollStaggerItem>

            <ScrollStaggerItem distance={20}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <RoyalButton
                  icon="lotus"
                  size="lg"
                  onClick={() => onNavigate('services')}
                >
                  Explore Services
                </RoyalButton>

                <RoyalButton
                  icon="journey"
                  size="lg"
                  onClick={() => onNavigate('about')}
                >
                  Our Journey &amp; Experts
                </RoyalButton>
              </div>
            </ScrollStaggerItem>
          </ScrollStagger>
        </div>
      </section>

      {/* 2. Why Choose Make 4 Unisex Salon */}
      <section className="bg-[#FFFFFF] text-[#071B3A] py-16 lg:py-24 border-b border-[#071B3A]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <ScrollReveal variant="up" duration={0.75} className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#071B3A] mb-3">
                The <span className="font-brand font-bold tracking-[0.18em]">Make 4</span> Standard
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#071B3A] leading-tight">
                Why Choose{' '}
                <span className="font-brand tracking-wide">Make 4 Unisex Salon</span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#071B3A] leading-relaxed">
                More than a salon,{' '}
                <span className="font-brand font-bold tracking-wide text-[#071B3A]">Make 4</span> is
                a family legacy dedicated to refined grooming, serene comfort, and attentive beauty
                care for every guest.
              </p>
              <div className="mt-8">
                <RoyalButton
                  icon="journey"
                  size="md"
                  onClick={() => onNavigate('about')}
                >
                  Read Our Journey
                </RoyalButton>
              </div>
            </ScrollReveal>

            <ScrollStagger
              stagger={0.1}
              delayChildren={0.08}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {WHY_CHOOSE_PILLARS.map((item) => (
                <ScrollStaggerItem key={item.index} className="h-full">
                  <div className="luxury-card h-full p-6 border border-[#071B3A]/15 rounded-sm bg-[#FFFFFF]">
                    <span className="font-display text-2xl font-bold text-[#071B3A] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold text-[#071B3A]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#071B3A] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </div>
        </div>
      </section>

      {/* 3. Leadership & Experts Preview (Text & Founder Cards Only — No Portrait Image on Home) */}
      <section className="relative bg-[#071B3A] text-[#FFFFFF] py-16 lg:py-24 overflow-hidden">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <ScrollReveal variant="up" duration={0.75} className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C928]">
              Leadership &amp; Team
            </p>
            <h2 className="font-brand text-4xl sm:text-5xl font-bold tracking-wide text-[#FFFFFF]">
              Make 4 Unisex Salon
            </h2>
            <p className="text-base sm:text-lg text-[#FFFFFF] leading-relaxed max-w-2xl">
              Founded by <strong className="text-[#F5C928]">Shrinivas Kondur</strong> and
              supported by <strong className="text-[#F5C928]">Padma Kondur, Co-Founder</strong>,
              our salon brings dedication, trust, and craftsmanship to every appointment.
            </p>
            <RoyalButton
              icon="users"
              size="md"
              onClick={() => onNavigate('about')}
            >
              Meet Our Experts
            </RoyalButton>
          </ScrollReveal>

          <ScrollStagger
            stagger={0.14}
            delayChildren={0.12}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {experts.slice(0, 2).map((expert) => (
              <ScrollStaggerItem key={expert.id}>
                <div className="luxury-card-dark p-6 border border-[#F5C928]/45 bg-[#071B3A]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F5C928]">
                    {expert.designation}
                  </p>
                  <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                    {expert.name}
                  </p>
                  <p className="mt-2 text-sm sm:text-base text-[#FFFFFF] leading-relaxed">
                    {expert.specialization}
                  </p>
                </div>
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>
        </div>
      </section>

      {/* 4. Client Reviews Preview (No Calculated Average Rating) */}
      <section className="bg-[#FFFFFF] text-[#071B3A] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal
            variant="up"
            duration={0.7}
            className="pb-8 border-b border-[#071B3A]/15"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#071B3A] mb-2">
                Client Voices
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#071B3A]">
                Guest Feedback
              </h2>
            </div>
          </ScrollReveal>

          {previewReviews.length > 0 ? (
            <ScrollStagger stagger={0.1} delayChildren={0.06} className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {previewReviews.map((review) => (
                <ScrollStaggerItem key={review.id} className="h-full">
                  <article className="luxury-card h-full p-6 border border-[#071B3A]/15 rounded-sm bg-[#FFFFFF] flex flex-col justify-between">
                    <div>
                      <div
                        className="flex items-center gap-1 text-[#F5C928]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? 'fill-[#F5C928]' : 'opacity-30'}`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <p className="mt-4 text-base italic text-[#071B3A] leading-relaxed">
                        “{review.comment}”
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#071B3A]/15 flex items-center justify-between text-xs font-semibold text-[#071B3A]">
                      <span className="font-bold text-[#071B3A]">{review.customerName}</span>
                      <span>{review.serviceName}</span>
                    </div>
                  </article>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          ) : (
            <ScrollReveal
              variant="up"
              duration={0.7}
              className="luxury-card mt-10 p-8 border border-[#071B3A]/15 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div className="space-y-1.5">
                <p className="font-display text-2xl font-semibold text-[#071B3A]">
                  Verified guest reviews appear here as clients share their feedback.
                </p>
                <p className="text-base text-[#071B3A]">
                  Visited{' '}
                  <span className="font-brand font-bold tracking-wide text-[#071B3A]">
                    Make 4 Unisex Salon
                  </span>{' '}
                  recently? Share your honest experience with us.
                </p>
              </div>
              <RoyalButton
                icon="star"
                size="md"
                onClick={() => onNavigate('reviews')}
                className="shrink-0"
              >
                Write a Review
              </RoyalButton>
            </ScrollReveal>
          )}

          {/* Location Callout Strip (No Appointment Booking on Home Page) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.78, ease: LUXURY_EASE }}
            className="luxury-card-dark relative overflow-hidden mt-14 bg-[#071B3A] text-[#FFFFFF] p-8 sm:p-10 border border-[#F5C928]/45 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
              className="hidden lg:block absolute -top-24 -right-24 w-72 h-72 rounded-full border border-dashed border-[#F5C928]/20 pointer-events-none"
            />
            <ScrollStagger stagger={0.08} delayChildren={0.08} className="relative max-w-2xl">
              <ScrollStaggerItem distance={14}>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C928] mb-2">
                  Visit Our Salon in Solapur
                </p>
              </ScrollStaggerItem>
              <ScrollStaggerItem distance={18}>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FFFFFF]">
                  Experience Luxury Beauty &amp; Grooming in Person
                </h2>
              </ScrollStaggerItem>
              <ScrollStaggerItem distance={14}>
                <div className="mt-5 flex flex-wrap gap-6 text-sm text-[#FFFFFF]">
                  <span className="inline-flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-[#F5C928]" aria-hidden="true" />
                    Hair &amp; Styling
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#F5C928]" aria-hidden="true" />
                    Skin Care &amp; Luxury Bath
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#F5C928]" aria-hidden="true" />
                    Bridal Makeup &amp; Nail Spa
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F5C928]" aria-hidden="true" />
                    Solapur, Maharashtra
                  </span>
                </div>
              </ScrollStaggerItem>
            </ScrollStagger>
            <ScrollReveal variant="right" delay={0.18} duration={0.68} distance={20} className="relative shrink-0">
              <RoyalButton
                icon="mapPin"
                size="lg"
                onClick={() => onNavigate('contact')}
              >
                Location &amp; Contact Us
              </RoyalButton>
            </ScrollReveal>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
