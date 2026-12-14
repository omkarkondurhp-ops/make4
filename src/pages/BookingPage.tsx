import { useMemo, useState, type FormEvent } from 'react';
import { CalendarCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { RoyalButton } from '../components/RoyalButton';
import {
  LUXURY_EASE,
  SCROLL_VIEWPORT,
  ScrollStagger,
  ScrollStaggerItem,
} from '../components/ScrollReveal';
import { submitAppointment } from '../utils/supabaseApi';
import {
  SERVICE_CATEGORIES,
  TIME_SLOTS,
  type Appointment,
  type SalonService,
  type SalonSettings,
  type ServiceCategory,
} from '../types';

interface BookingPageProps {
  services: SalonService[];
  settings: SalonSettings;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onSetSelectedServiceIds: (ids: string[]) => void;
  onClearSelectedServices: () => void;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingPage({
  services,
  settings,
  selectedServiceIds,
  onToggleService,
  onSetSelectedServiceIds,
  onClearSelectedServices,
}: BookingPageProps) {
  const todayIso = getTodayIso();

  const initialCategory = useMemo(() => {
    if (selectedServiceIds.length > 0) {
      const firstMatch = services.find((s) => s.id === selectedServiceIds[0]);
      if (firstMatch) return firstMatch.category;
    }
    return SERVICE_CATEGORIES[0];
  }, [selectedServiceIds, services]);

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>(initialCategory);
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [preferredTime, setPreferredTime] = useState<string>(TIME_SLOTS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedAppointment, setConfirmedAppointment] = useState<Appointment | null>(null);

  const selectedServices = useMemo(
    () =>
      selectedServiceIds
        .map((id) => services.find((s) => s.id === id))
        .filter((s): s is SalonService => Boolean(s)),
    [services, selectedServiceIds],
  );

  const groupedActiveServices = useMemo(() => {
    const map = new Map<string, SalonService[]>();
    for (const srv of services) {
      if (srv.category !== activeCategory) continue;
      const group = srv.subGroup || 'Signature Services';
      const list = map.get(group) || [];
      list.push(srv);
      map.set(group, list);
    }
    return Array.from(map.entries());
  }, [services, activeCategory]);

  const activeCategoryServices = useMemo(
    () => services.filter((s) => s.category === activeCategory),
    [services, activeCategory],
  );

  const countByCategory = useMemo(() => {
    const counts: Record<ServiceCategory, number> = {
      Hair: 0,
      'Skin Care & Facial': 0,
      Makeup: 0,
      'Bathtub & Luxury Bath Experience': 0,
      'Manicure & Pedicure': 0,
    };
    for (const srv of selectedServices) {
      counts[srv.category] = (counts[srv.category] || 0) + 1;
    }
    return counts;
  }, [selectedServices]);

  const allInActiveSelected =
    activeCategoryServices.length > 0 &&
    activeCategoryServices.every((s) => selectedServiceIds.includes(s.id));

  const handleToggleAllInCategory = () => {
    const categoryIds = activeCategoryServices.map((s) => s.id);
    if (allInActiveSelected) {
      onSetSelectedServiceIds(selectedServiceIds.filter((id) => !categoryIds.includes(id)));
    } else {
      const merged = Array.from(new Set([...selectedServiceIds, ...categoryIds]));
      onSetSelectedServiceIds(merged);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError('');

    if (customerName.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      setError('Please enter a valid mobile number (7 to 15 digits).');
      return;
    }
    if (selectedServices.length === 0) {
      setError('Please select at least one service from any category.');
      return;
    }
    if (!preferredDate || preferredDate < todayIso) {
      setError('Past dates cannot be selected. Please choose today or a future date.');
      return;
    }
    if (!preferredTime) {
      setError('Please choose an available time slot.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitAppointment({
        customerName: customerName.trim(),
        mobileNumber: mobile.trim(),
        selectedServices: selectedServices.map((s) => s.name),
        preferredDate,
        availableTime: preferredTime,
        optionalMessage: message.trim(),
      });
      const appointment: Appointment = {
        id: `apt-${Date.now()}`,
        referenceCode: `M4-${Date.now().toString(36).slice(-6).toUpperCase()}`,
        customerName: saved.customerName,
        mobile: saved.mobileNumber,
        category: selectedServices[0].category,
        categories: Array.from(new Set(selectedServices.map((s) => s.category))),
        serviceId: selectedServices[0].id,
        serviceIds: selectedServices.map((s) => s.id),
        serviceName: saved.selectedServices.join(', '),
        serviceNames: saved.selectedServices,
        preferredDate: saved.preferredDate,
        preferredTime: saved.availableTime,
        message: saved.optionalMessage,
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };
      setConfirmedAppointment(appointment);
      setCustomerName('');
      setMobile('');
      setMessage('');
      onClearSelectedServices();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not record your appointment. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const rawWhatsapp = settings.whatsapp.replace(/\D/g, '') || '7020884551';
  const whatsappDigits = rawWhatsapp.startsWith('91') ? rawWhatsapp : `91${rawWhatsapp}`;

  const buildWhatsappHref = (apt?: Appointment | null) => {
    const servicesText = apt
      ? apt.serviceName
      : selectedServices.length > 0
        ? selectedServices.map((s) => `${s.name} (${s.category})`).join(', ')
        : activeCategory;
    const text = apt
      ? `Hello Make 4 Unisex Salon, I have submitted an appointment request.\nRef: ${apt.referenceCode}\nName: ${apt.customerName}\nServices: ${servicesText}\nDate: ${apt.preferredDate} at ${apt.preferredTime}`
      : `Hello Make 4 Unisex Salon, I would like to book an appointment for: ${servicesText}\nPreferred Date: ${preferredDate} at ${preferredTime}.`;
    return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(text)}`;
  };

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
                <span>Online Reservations</span>
              </p>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFFFFF]">
                Appointment Booking
              </h1>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <p className="mt-4 text-base sm:text-lg text-[#FFFFFF] max-w-2xl leading-relaxed">
                Select one or multiple services across any of our five categories (Hair, Skin Care,
                Makeup, Luxury Bath, or Manicure &amp; Pedicure) and reserve your preferred date and
                time slot.
              </p>
            </ScrollStaggerItem>
          </ScrollStagger>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8">
            {confirmedAppointment ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: LUXURY_EASE }}
                className="luxury-card-dark p-8 sm:p-10 bg-[#071B3A] text-[#FFFFFF] border border-[#F5C928] space-y-6"
              >
                <div className="flex items-center gap-3 text-[#F5C928]">
                  <CalendarCheck className="w-7 h-7" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Booking Recorded
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FFFFFF]">
                  Appointment Request Confirmed in System
                </h2>
                <p className="text-base text-[#FFFFFF] leading-relaxed">
                  Thank you,{' '}
                  <strong className="text-[#F5C928]">{confirmedAppointment.customerName}</strong>.
                  Your appointment request has been securely saved with status{' '}
                  <strong className="text-[#F5C928]">{confirmedAppointment.status}</strong>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 border border-[#F5C928]/30 rounded-sm text-sm">
                  <div>
                    <span className="block text-xs font-semibold text-[#FFFFFF]">Reference Code</span>
                    <span className="font-mono text-base font-semibold text-[#F5C928] tabular-nums">
                      {confirmedAppointment.referenceCode}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-[#FFFFFF]">Preferred Date &amp; Time</span>
                    <span className="font-semibold text-[#FFFFFF] tabular-nums">
                      {confirmedAppointment.preferredDate} at {confirmedAppointment.preferredTime}
                    </span>
                  </div>
                  <div className="sm:col-span-2 pt-2 border-t border-[#F5C928]/20">
                    <span className="block text-xs font-semibold text-[#FFFFFF] mb-2">
                      Booked Services ({confirmedAppointment.serviceNames?.length || 1})
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {(confirmedAppointment.serviceNames &&
                      confirmedAppointment.serviceNames.length > 0
                        ? confirmedAppointment.serviceNames
                        : [confirmedAppointment.serviceName]
                      ).map((name) => (
                        <span
                          key={name}
                          className="px-3 py-1 text-xs font-semibold bg-[#F5C928] text-[#071B3A] rounded-sm"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <RoyalButton
                    href={buildWhatsappHref(confirmedAppointment)}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon="whatsapp"
                    size="md"
                  >
                    Send Confirmation on WhatsApp
                  </RoyalButton>
                  <RoyalButton
                    onClick={() => setConfirmedAppointment(null)}
                    icon="calendar"
                    size="md"
                  >
                    Book Another Appointment
                  </RoyalButton>
                </div>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ duration: 0.72, ease: LUXURY_EASE }}
                onSubmit={handleSubmit}
                noValidate
                className="luxury-card p-6 sm:p-10 border border-[#071B3A]/15 rounded-sm bg-[#FFFFFF] space-y-8"
              >
                {/* Step 1: Customer Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#071B3A] mb-2"
                    >
                      Customer Full Name *
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 text-sm border border-[#071B3A]/35 rounded-sm text-[#071B3A] placeholder:text-[#071B3A]/65 focus:outline-none focus:border-[#071B3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="book-mobile"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#071B3A] mb-2"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="book-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="e.g. 7020884551"
                      className="w-full px-4 py-3 text-sm border border-[#071B3A]/35 rounded-sm text-[#071B3A] placeholder:text-[#071B3A]/65 focus:outline-none focus:border-[#071B3A] tabular-nums"
                    />
                  </div>
                </div>

                {/* Step 2: Multi-Category Multi-Service Selector */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#071B3A]">
                      Select Multiple Services Across Any Categories *
                    </span>
                    <span className="text-xs font-bold text-[#071B3A] tabular-nums">
                      {selectedServices.length} Selected
                    </span>
                  </div>

                  {/* Category Switcher Tabs with Live Selection Count */}
                  <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Service categories">
                    {SERVICE_CATEGORIES.map((cat) => {
                      const isActive = cat === activeCategory;
                      const count = countByCategory[cat];
                      return (
                        <RoyalButton
                          key={cat}
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveCategory(cat)}
                          iconCategory={cat}
                          size="sm"
                          active={isActive}
                        >
                          {count > 0 ? `${cat} (${count})` : cat}
                        </RoyalButton>
                      );
                    })}
                  </div>

                  {/* Active Category Multi-Select Service Grid */}
                  <div className="p-5 sm:p-6 border border-[#071B3A]/15 rounded-sm bg-[#FFFFFF] space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#071B3A]/10">
                      <h3 className="font-display text-2xl font-bold text-[#071B3A]">
                        {activeCategory}
                      </h3>
                      <RoyalButton
                        onClick={handleToggleAllInCategory}
                        icon={allInActiveSelected ? 'remove' : undefined}
                        iconCategory={allInActiveSelected ? undefined : activeCategory}
                        size="sm"
                      >
                        {allInActiveSelected ? 'Clear Category' : 'Select All in Category'}
                      </RoyalButton>
                    </div>

                    <div className="space-y-6">
                      {groupedActiveServices.map(([subGroup, items]) => (
                        <div key={subGroup} className="space-y-3">
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#071B3A]">
                            {subGroup}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                            {items.map((srv) => {
                              const checked = selectedServiceIds.includes(srv.id);
                              return (
                                <RoyalButton
                                  key={srv.id}
                                  role="checkbox"
                                  aria-checked={checked}
                                  title={srv.name}
                                  onClick={() => onToggleService(srv.id)}
                                  iconCategory={`${activeCategory} ${srv.subGroup} ${srv.name}`}
                                  size="sm"
                                  fullWidth
                                  active={checked}
                                >
                                  {srv.name}
                                </RoyalButton>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Selected Services Across All Categories Bar */}
                  {selectedServices.length > 0 && (
                    <div className="p-4 bg-[#071B3A] text-[#FFFFFF] rounded-sm border border-[#F5C928]/45 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#F5C928]">
                          Your Selected Services ({selectedServices.length})
                        </span>
                        <RoyalButton
                          onClick={onClearSelectedServices}
                          icon="remove"
                          size="sm"
                        >
                          Clear All
                        </RoyalButton>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {selectedServices.map((srv) => (
                          <RoyalButton
                            key={srv.id}
                            onClick={() => onToggleService(srv.id)}
                            aria-label={`Remove ${srv.name}`}
                            iconCategory={`${srv.category} ${srv.subGroup} ${srv.name}`}
                            size="sm"
                            active
                          >
                            {srv.name}
                          </RoyalButton>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Step 3: Preferred Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="book-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#071B3A] mb-2"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="book-date"
                      type="date"
                      required
                      min={todayIso}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-3 text-sm border border-[#071B3A]/25 rounded-sm text-[#071B3A] focus:outline-none focus:border-[#071B3A] tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="book-time"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#071B3A] mb-2"
                    >
                      Available Time *
                    </label>
                    <select
                      id="book-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-4 py-3 text-sm border border-[#071B3A]/25 rounded-sm bg-[#FFFFFF] text-[#071B3A] focus:outline-none focus:border-[#071B3A] tabular-nums"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#071B3A] mb-2"
                  >
                    Optional Message / Preferences
                  </label>
                  <textarea
                    id="book-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share styling preferences, skin sensitivity notes, or preferred specialist..."
                    className="w-full px-4 py-3 text-sm border border-[#071B3A]/35 rounded-sm text-[#071B3A] placeholder:text-[#071B3A]/65 focus:outline-none focus:border-[#071B3A]"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-4 border border-[#071B3A] bg-[#F5C928] text-[#071B3A] text-sm font-semibold rounded-sm"
                  >
                    {error}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <RoyalButton
                    type="submit"
                    disabled={submitting}
                    icon="calendar"
                    size="lg"
                  >
                    {submitting
                      ? 'Recording Appointment...'
                      : `Confirm Appointment (${selectedServices.length || 0})`}
                  </RoyalButton>

                  <RoyalButton
                    href={buildWhatsappHref(null)}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon="whatsapp"
                    size="lg"
                  >
                    Book via WhatsApp
                  </RoyalButton>
                </div>
              </motion.form>
            )}
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.72, delay: 0.12, ease: LUXURY_EASE }}
            className="luxury-card-dark lg:col-span-4 bg-[#071B3A] text-[#FFFFFF] p-7 sm:p-8 border border-[#F5C928]/45 space-y-6"
          >
            <div className="flex items-center gap-2.5 text-[#F5C928]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                Reservation Notes
              </h2>
            </div>

            <ul className="space-y-4 text-sm sm:text-base text-[#FFFFFF] leading-relaxed">
              <li>
                <strong className="text-[#F5C928] block mb-0.5">Multi-Service Booking</strong>
                Combine Hair, Facial, Makeup, Luxury Bath, and Manicure &amp; Pedicure treatments in
                one convenient visit.
              </li>
              <li>
                <strong className="text-[#F5C928] block mb-0.5">Live Database Recording</strong>
                Every online booking receives a unique reference code and enters our salon
                administrator queue for approval.
              </li>
              <li>
                <strong className="text-[#F5C928] block mb-0.5">Instant WhatsApp Option</strong>
                Prefer messaging? Use the WhatsApp option to share all selected services directly
                with our desk at {settings.whatsapp}.
              </li>
            </ul>
          </motion.aside>
        </div>
      </section>
    </div>
  );
}
