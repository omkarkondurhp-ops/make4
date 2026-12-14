import { Check, Sparkles, User } from 'lucide-react';
import { motion } from 'motion/react';
import { SalonImage } from '../components/SalonImage';
import {
  LUXURY_EASE,
  SCROLL_VIEWPORT,
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
} from '../components/ScrollReveal';
import type { ExpertProfile } from '../types';

interface AboutPageProps {
  experts: ExpertProfile[];
}

const COMMITMENT_ITEMS = [
  'Professional beauty and grooming services.',
  'Quality products and personalised care.',
  'A clean, comfortable and welcoming environment.',
  'Modern beauty treatments and techniques.',
  'Customer satisfaction and long-term relationships.',
];

export function AboutPage({ experts }: AboutPageProps) {
  return (
    <div className="bg-[#FFFFFF] text-[#071B3A] overflow-hidden">
      {/* About Us — Text Only with Architectural Luxury Crest Motion */}
      <section className="relative bg-[#071B3A] text-[#FFFFFF] py-16 lg:py-24 border-b border-[#F5C928]/25">
        {/* Subtle Rotating Atelier Seal Accent */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="hidden lg:block absolute -top-24 -right-24 w-96 h-96 rounded-full border border-dashed border-[#F5C928]/20 pointer-events-none"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollStagger immediate stagger={0.09} delayChildren={0.04} className="space-y-5">
            <ScrollStaggerItem distance={18}>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#F5C928]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Established in 2019 · Solapur</span>
              </div>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFFFFF]">
                About Us <span className="font-brand tracking-wider">MAKE4 Unisex Salon</span>
              </h1>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <p className="text-base sm:text-xl text-[#FFFFFF]/90 leading-relaxed max-w-3xl">
                Welcome to{' '}
                <strong className="font-brand font-bold tracking-wider text-[#F5C928]">
                  MAKE4 Unisex Salon
                </strong>
                , your destination for beauty, grooming, and self-care in New Paccha Peth, Vijay
                Nagar, Solapur.
              </p>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <p className="text-base sm:text-xl text-[#FFFFFF]/90 leading-relaxed max-w-3xl">
                Established in 2019,{' '}
                <span className="font-brand font-bold tracking-wider text-[#F5C928]">MAKE4</span> is
                built on a passion for beauty, creativity, and customer satisfaction.
              </p>
            </ScrollStaggerItem>
          </ScrollStagger>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
            {/* Our Founders */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.72, ease: LUXURY_EASE }}
              className="luxury-card-dark lg:col-span-7 p-7 sm:p-9 border border-[#F5C928]/45 space-y-4 bg-[#071B3A]"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5C928]">
                Our Founders
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-3 border-y border-[#F5C928]/25 text-sm sm:text-base">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#F5C928] block font-semibold">
                    Founder
                  </span>
                  <span className="font-display text-2xl font-bold text-[#FFFFFF]">
                    Shrinivas Kondur
                  </span>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#F5C928] block font-semibold">
                    Co-Founder
                  </span>
                  <span className="font-display text-2xl font-bold text-[#FFFFFF]">
                    Padma Kondur
                  </span>
                </div>
              </div>

              <p className="text-base text-[#FFFFFF]/90 leading-relaxed">
                <span className="font-brand font-bold tracking-wider text-[#F5C928]">MAKE4</span> is
                built on a vision of quality service, dedication, and customer care. Our founders
                laid the foundation of the salon with a commitment to making every customer feel
                confident, comfortable, and special.
              </p>
              <p className="text-base text-[#FFFFFF]/90 leading-relaxed">
                We offer a wide range of professional salon services, including hair care, skincare,
                facials, makeup, manicure, pedicure, and relaxing beauty treatments.
              </p>
              <p className="text-base text-[#FFFFFF]/90 leading-relaxed">
                At{' '}
                <span className="font-brand font-bold tracking-wider text-[#F5C928]">MAKE4</span>,
                we believe that beauty is not just about appearance; it is about confidence,
                comfort, and feeling your best.
              </p>
            </motion.div>

            {/* Our Commitment */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.72, delay: 0.12, ease: LUXURY_EASE }}
              className="luxury-card-dark lg:col-span-5 p-7 sm:p-9 border border-[#F5C928]/45 flex flex-col justify-between space-y-6 bg-[#071B3A]"
            >
              <div className="space-y-5">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5C928]">
                  Our Commitment
                </h2>
                <ul className="space-y-3.5 text-base text-[#FFFFFF]/90">
                  {COMMITMENT_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        className="w-4 h-4 text-[#F5C928] shrink-0 mt-1.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#F5C928]/25 space-y-1.5">
                <p className="font-display text-2xl italic font-semibold text-[#F5C928]">
                  <span className="font-brand font-bold tracking-wider">MAKE4 Unisex Salon</span>:
                  Your Beauty, Our Passion.
                </p>
                <p className="text-sm font-semibold text-[#FFFFFF]">We look forward to welcoming you!</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experts Section directly under About Us */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF] text-[#071B3A]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="up" duration={0.7} className="pb-8 border-b border-[#071B3A]/15">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#071B3A] mb-2">
              Our Leadership &amp; Specialists
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#071B3A]">
              Meet Our Experts
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Founders Feature Portrait with Architectural Gold Frame */}
            <ScrollReveal
              variant="left"
              duration={0.78}
              distance={28}
              className="lg:col-span-5 relative group"
            >
              <div className="relative rounded-sm overflow-hidden border-2 border-[#071B3A] bg-[#071B3A]">
                <SalonImage
                  src="/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.58.59_PM_9c081799.jpeg"
                  alt="Shrinivas Kondur Founder and Padma Kondur Co-Founder"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </ScrollReveal>

            {/* Expert Cards & Supporting Staff Note */}
            <div className="lg:col-span-7 space-y-6">
              <ScrollStagger stagger={0.1} delayChildren={0.08} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {experts.map((expert) => (
                  <ScrollStaggerItem key={expert.id} className="h-full">
                    <article className="luxury-card h-full border border-[#071B3A]/15 rounded-sm overflow-hidden bg-[#FFFFFF] flex flex-col">
                    {expert.photo &&
                    expert.photo !==
                      '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.58.59_PM_9c081799.jpeg' ? (
                      <div className="aspect-[4/3] bg-[#071B3A] overflow-hidden">
                        <SalonImage
                          src={expert.photo}
                          alt={expert.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : !expert.photo ? (
                      <div className="aspect-[4/3] bg-[#071B3A] flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full border border-[#F5C928] flex items-center justify-center">
                          <User className="w-8 h-8 text-[#F5C928]" aria-hidden="true" />
                        </div>
                      </div>
                    ) : null}

                    <div className="p-6 flex-1 flex flex-col">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#071B3A]">
                        {expert.designation}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#071B3A]">
                        {expert.name}
                      </h3>
                      <p className="mt-2 text-sm font-semibold text-[#071B3A]">
                        {expert.specialization}
                      </p>
                      <p className="mt-3 text-base font-medium text-[#071B3A] leading-relaxed flex-1">
                        {expert.intro}
                      </p>
                      {expert.experience && (
                        <p className="mt-4 pt-3 border-t border-[#071B3A]/15 text-xs font-bold text-[#071B3A]">
                          Experience: {expert.experience}
                        </p>
                      )}
                    </div>
                  </article>
                </ScrollStaggerItem>
                ))}
              </ScrollStagger>

              <ScrollReveal
                variant="up"
                delay={0.14}
                duration={0.65}
                className="luxury-card p-5 sm:p-6 border border-[#071B3A]/15 rounded-sm bg-[#FFFFFF]"
              >
                <p className="text-base sm:text-lg font-medium text-[#071B3A] leading-relaxed">
                  Our salon has a team of professional staff members who assist in providing services
                  to our customers.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
