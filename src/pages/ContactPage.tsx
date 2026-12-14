import { useRef, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { RoyalButton } from '../components/RoyalButton';
import {
  LUXURY_EASE,
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
} from '../components/ScrollReveal';
import { submitContactMessage } from '../utils/supabaseApi';
import type { SalonSettings } from '../types';

interface ContactPageProps {
  settings: SalonSettings;
}

interface SubmittedInquiry {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

const DIRECT_INQUIRY_WA = '917020884551';

function buildInquiryText(data: SubmittedInquiry): string {
  const lines = [
    'Hello Make 4 Unisex Salon,',
    'Direct Concierge Inquiry:',
    `Name: ${data.name}`,
    data.phone ? `Mobile: ${data.phone}` : '',
    data.email ? `Email: ${data.email}` : '',
    `Service: ${data.subject || 'Salon Inquiry'}`,
    `Message: ${data.message}`,
  ].filter(Boolean);
  return lines.join('\n');
}

export function ContactPage({ settings }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [sentInquiry, setSentInquiry] = useState<SubmittedInquiry | null>(null);
  const [copiedText, setCopiedText] = useState(false);
  const whatsappTriggerRef = useRef<HTMLAnchorElement | null>(null);

  const cleanPhoneHref = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;
  const cleanSecondaryHref = settings.secondaryPhone
    ? `tel:${settings.secondaryPhone.replace(/[^\d+]/g, '')}`
    : '';
  const rawWhatsapp = settings.whatsapp.replace(/\D/g, '') || '7020884551';
  const whatsappDigits = rawWhatsapp.startsWith('91') ? rawWhatsapp : `91${rawWhatsapp}`;
  const mapsHref =
    settings.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`;

  const currentInquiry: SubmittedInquiry = {
    name: name.trim(),
    phone: phone.trim(),
    email: email.trim(),
    subject: subject.trim() || 'Salon Inquiry',
    message: message.trim(),
  };

  const validateForm = (): boolean => {
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return false;
    }
    const phoneDigits = phone.replace(/\D/g, '');
    const hasPhone = phone.trim().length > 0;
    const hasEmail = email.trim().length > 0;
    const isPhoneValid = phoneDigits.length >= 7 && phoneDigits.length <= 15;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (hasPhone && !isPhoneValid) {
      setError('Please enter a valid mobile number (7 to 15 digits).');
      return false;
    }
    if (hasEmail && !isEmailValid) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!isPhoneValid && !isEmailValid) {
      setError('Please provide a valid phone number or email address.');
      return false;
    }
    if (message.trim().length < 8) {
      setError('Please write a brief message (at least 8 characters).');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSent(false);
    setCopiedText(false);
    if (!validateForm()) return;

    const payload = { ...currentInquiry };
    const waHref = `https://wa.me/${DIRECT_INQUIRY_WA}?text=${encodeURIComponent(buildInquiryText(payload))}`;
    setSubmitting(true);
    try {
      await submitContactMessage({
        customerName: payload.name,
        mobileNumber: payload.phone,
        emailAddress: payload.email,
        selectedService: payload.subject,
        message: payload.message,
      });
      setSentInquiry(payload);
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
      setSent(true);
      if (whatsappTriggerRef.current) {
        whatsappTriggerRef.current.href = waHref;
        whatsappTriggerRef.current.click();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send your message.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyInquiryText = async () => {
    if (!sentInquiry) return;
    try {
      await navigator.clipboard.writeText(buildInquiryText(sentInquiry));
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const sentTextEncoded = sentInquiry ? encodeURIComponent(buildInquiryText(sentInquiry)) : '';

  return (
    <div className="bg-[#FFFFFF] text-[#071B3A] overflow-hidden">
      {/* Page Header */}
      <section className="relative bg-[#071B3A] text-[#FFFFFF] py-14 lg:py-20 border-b border-[#F5C928]/25">
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="hidden lg:block absolute -top-24 -right-24 w-88 h-88 rounded-full border border-dashed border-[#F5C928]/20 pointer-events-none"
        />
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollStagger immediate stagger={0.09} delayChildren={0.04}>
            <ScrollStaggerItem distance={18}>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C928] mb-3">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Visit &amp; Connect</span>
              </p>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFFFFF]">
                Location &amp; Contact Us
              </h1>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <p className="mt-4 text-base sm:text-lg text-[#FFFFFF] max-w-2xl leading-relaxed">
                Visit{' '}
                <span className="font-brand font-bold tracking-wide text-[#FFFFFF]">
                  Make 4 Unisex Salon
                </span>{' '}
                in Vijay Nagar, New Paccha Peth, Solapur, or connect directly via phone, WhatsApp,
                WhatsApp Group, or email.
              </p>
            </ScrollStaggerItem>
          </ScrollStagger>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details + Opening Hours + Google Maps Card */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -24, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.72, delay: 0.2, ease: LUXURY_EASE }}
              className="luxury-card p-7 border border-[#071B3A]/15 rounded-sm space-y-6 bg-[#FFFFFF]"
            >
              <h2 className="font-display text-3xl font-bold text-[#071B3A]">
                <span className="font-brand tracking-wide">Make 4 Unisex Salon</span> · Solapur
              </h2>

              <ScrollStagger
                immediate
                stagger={0.07}
                delayChildren={0.28}
                className="space-y-4 text-sm"
              >
                <ScrollStaggerItem distance={14}>
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#071B3A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#071B3A]">
                        Salon Address
                      </span>
                      <p className="font-semibold text-[#071B3A] mt-0.5 leading-relaxed">
                        {settings.address}
                      </p>
                    </div>
                  </div>
                </ScrollStaggerItem>

                <ScrollStaggerItem distance={14}>
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#071B3A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#071B3A]">
                        Contact Numbers
                      </span>
                      <div className="mt-0.5 flex flex-wrap items-center gap-3">
                        <a
                          href={cleanPhoneHref}
                          className="font-semibold text-[#071B3A] underline underline-offset-4 hover:text-[#F5C928] tabular-nums"
                        >
                          {settings.phone}
                        </a>
                        {settings.secondaryPhone && (
                          <>
                            <span aria-hidden="true" className="text-[#071B3A]">
                              ·
                            </span>
                            <a
                              href={cleanSecondaryHref}
                              className="font-semibold text-[#071B3A] underline underline-offset-4 hover:text-[#F5C928] tabular-nums"
                            >
                              {settings.secondaryPhone}
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </ScrollStaggerItem>

                <ScrollStaggerItem distance={14}>
                  <div className="flex items-start gap-3.5">
                    <MessageCircle
                      className="w-5 h-5 text-[#071B3A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#071B3A]">
                        WhatsApp Number
                      </span>
                      <a
                        href={`https://wa.me/${whatsappDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#071B3A] underline underline-offset-4 hover:text-[#F5C928] tabular-nums mt-0.5"
                      >
                        <span>{settings.whatsapp} (Chat on WhatsApp)</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </ScrollStaggerItem>

                {settings.whatsappGroupUrl && (
                  <ScrollStaggerItem distance={14}>
                    <div className="flex items-start gap-3.5">
                      <Users
                        className="w-5 h-5 text-[#071B3A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wider text-[#071B3A]">
                          Salon WhatsApp Group
                        </span>
                        <RoyalButton
                          href={settings.whatsappGroupUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          icon="users"
                          size="sm"
                          className="mt-2"
                        >
                          Join Salon WhatsApp Group
                        </RoyalButton>
                      </div>
                    </div>
                  </ScrollStaggerItem>
                )}

              </ScrollStagger>

              {/* Social Media Links */}
              {(settings.instagramUrl || settings.facebookUrl || settings.youtubeUrl) && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.52, ease: LUXURY_EASE }}
                  className="pt-4 border-t border-[#071B3A]/15"
                >
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#071B3A] mb-3">
                    Follow Us
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {[
                      {
                        label: 'Instagram · @make4unisexsalon',
                        url: settings.instagramUrl,
                        icon: 'instagram' as const,
                      },
                      {
                        label: 'Facebook',
                        url: settings.facebookUrl,
                        icon: 'globe' as const,
                      },
                      {
                        label: 'YouTube',
                        url: settings.youtubeUrl,
                        icon: 'globe' as const,
                      },
                    ]
                      .filter((social) => Boolean(social.url))
                      .map((social) => (
                        <RoyalButton
                          key={social.label}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          icon={social.icon}
                          size="sm"
                        >
                          {social.label}
                        </RoyalButton>
                      ))}
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Opening & Closing Hours */}
            <ScrollReveal
              variant="up"
              duration={0.72}
              distance={26}
              className="luxury-card p-7 border border-[#071B3A]/15 rounded-sm bg-[#FFFFFF]"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <Clock className="w-5 h-5 text-[#071B3A]" aria-hidden="true" />
                <h2 className="font-display text-3xl font-bold text-[#071B3A]">
                  Opening &amp; Closing Hours
                </h2>
              </div>
              <ScrollStagger stagger={0.05} delayChildren={0.08}>
                <dl className="divide-y divide-[#071B3A]/10 text-sm sm:text-base">
                  {settings.openingHours.map((item) => (
                    <ScrollStaggerItem key={item.day} distance={10} duration={0.48}>
                      <div className="py-2.5 flex items-center justify-between">
                        <dt className="font-semibold text-[#071B3A]">{item.day}</dt>
                        <dd className="tabular-nums text-[#071B3A] font-bold">
                          {item.closed ? 'Closed' : `${item.open} – ${item.close}`}
                        </dd>
                      </div>
                    </ScrollStaggerItem>
                  ))}
                </dl>
              </ScrollStagger>
            </ScrollReveal>

            {/* Google Maps Integration Card */}
            <ScrollReveal
              variant="up"
              delay={0.06}
              duration={0.74}
              distance={26}
              className="luxury-card-dark relative overflow-hidden p-7 bg-[#071B3A] text-[#FFFFFF] border border-[#F5C928]/45"
            >
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                className="hidden sm:block -top-20 -right-20 absolute w-56 h-56 rounded-full border border-dashed border-[#F5C928]/25 pointer-events-none"
              />
              <ScrollStagger stagger={0.08} delayChildren={0.06} className="relative">
                <ScrollStaggerItem distance={14}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C928] mb-2">
                    Google Maps Directions
                  </p>
                </ScrollStaggerItem>
                <ScrollStaggerItem distance={16}>
                  <h2 className="font-display text-3xl font-bold text-[#FFFFFF]">
                    Find Us in Solapur
                  </h2>
                </ScrollStaggerItem>
                <ScrollStaggerItem distance={16}>
                  <p className="mt-2 text-base text-[#FFFFFF] leading-relaxed">
                    {settings.address}
                  </p>
                </ScrollStaggerItem>
                <ScrollStaggerItem distance={14}>
                  <RoyalButton
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon="mapPin"
                    size="md"
                    className="mt-5"
                  >
                    Open Directions in Google Maps
                  </RoyalButton>
                </ScrollStaggerItem>
              </ScrollStagger>
            </ScrollReveal>
          </div>

          {/* Direct Contact Form */}
          <div className="lg:col-span-6">
            <motion.form
              initial={{ opacity: 0, x: 24, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.74, delay: 0.28, ease: LUXURY_EASE }}
              onSubmit={handleSubmit}
              noValidate
              className="luxury-card-dark p-7 sm:p-10 bg-[#071B3A] text-[#FFFFFF] border border-[#F5C928]/45 space-y-5"
            >
              <ScrollStagger immediate stagger={0.07} delayChildren={0.34} className="space-y-5">
                <ScrollStaggerItem distance={14}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C928]">
                    Send a Message
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#FFFFFF]">
                    Direct Concierge Inquiry
                  </h2>
                  <p className="mt-2 text-sm text-[#FFFFFF]">
                    Questions about bridal packages, hair treatments, or luxury bath sessions? Write
                    to us directly.
                  </p>
                </ScrollStaggerItem>

              <ScrollStaggerItem distance={14}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#F5C928] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-3 text-sm bg-[#071B3A] border border-[#FFFFFF]/35 rounded-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/65 focus:outline-none focus:border-[#F5C928]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#F5C928] mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone number"
                      className="w-full px-4 py-3 text-sm bg-[#071B3A] border border-[#FFFFFF]/35 rounded-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/65 focus:outline-none focus:border-[#F5C928] tabular-nums"
                    />
                  </div>
                </div>
              </ScrollStaggerItem>

              <ScrollStaggerItem distance={14}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#F5C928] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-sm bg-[#071B3A] border border-[#FFFFFF]/35 rounded-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/65 focus:outline-none focus:border-[#F5C928]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#F5C928] mb-1.5"
                    >
                      Service
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Bridal Makeup Inquiry"
                      className="w-full px-4 py-3 text-sm bg-[#071B3A] border border-[#FFFFFF]/35 rounded-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/65 focus:outline-none focus:border-[#F5C928]"
                    />
                  </div>
                </div>
              </ScrollStaggerItem>

              <ScrollStaggerItem distance={14}>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5C928] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how our salon team can assist you..."
                    className="w-full px-4 py-3 text-sm bg-[#071B3A] border border-[#FFFFFF]/35 rounded-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/65 focus:outline-none focus:border-[#F5C928]"
                  />
                </div>
              </ScrollStaggerItem>

              {error && (
                <div
                  role="alert"
                  className="p-3.5 bg-[#FFFFFF] text-[#071B3A] border border-[#F5C928] text-xs font-semibold rounded-sm"
                >
                  {error}
                </div>
              )}

              <a
                ref={whatsappTriggerRef}
                href={`https://wa.me/${DIRECT_INQUIRY_WA}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden"
                aria-hidden="true"
              />

              {sent && sentInquiry && (
                <div
                  role="status"
                  className="p-5 bg-[#F5C928] text-[#071B3A] text-xs font-semibold rounded-sm space-y-3.5"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Your inquiry has been recorded and prepared for WhatsApp. If WhatsApp did not
                      open automatically, tap below:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <RoyalButton
                      href={`https://wa.me/${DIRECT_INQUIRY_WA}?text=${sentTextEncoded}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon="whatsapp"
                      size="sm"
                    >
                      Open WhatsApp
                    </RoyalButton>
                    <RoyalButton
                      onClick={() => void handleCopyInquiryText()}
                      icon={copiedText ? 'check' : 'copy'}
                      size="sm"
                    >
                      {copiedText ? 'Copied Message' : 'Copy Message'}
                    </RoyalButton>
                  </div>
                </div>
              )}

              <ScrollStaggerItem distance={14}>
                <div className="pt-1">
                  <RoyalButton
                    type="submit"
                    disabled={submitting}
                    icon="whatsapp"
                    size="lg"
                    fullWidth
                  >
                    {submitting ? 'Saving Inquiry...' : 'Send Directly on WhatsApp'}
                  </RoyalButton>
                </div>
              </ScrollStaggerItem>
              </ScrollStagger>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
}
