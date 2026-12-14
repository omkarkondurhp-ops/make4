import { useState, type FormEvent } from 'react';
import { CheckCircle2, Sparkles, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { RoyalButton, RoyalMedallionIconButton } from '../components/RoyalButton';
import {
  LUXURY_EASE,
  SCROLL_VIEWPORT,
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
} from '../components/ScrollReveal';
import { submitReview } from '../utils/supabaseApi';
import type { ReviewItem, SalonService } from '../types';

interface ReviewsPageProps {
  reviews: ReviewItem[];
  services: SalonService[];
  onReviewSubmitted: () => Promise<void>;
}

export function ReviewsPage({
  reviews,
  services,
  onReviewSubmitted,
}: ReviewsPageProps) {
  const defaultServiceName = services[0]?.name || 'General Salon Visit';

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [nameAuthorized, setNameAuthorized] = useState(true);
  const [rating, setRating] = useState(5);
  const [serviceName, setServiceName] = useState(defaultServiceName);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const resetFormFields = () => {
    setCustomerName('');
    setMobile('');
    setNameAuthorized(true);
    setRating(5);
    setServiceName(defaultServiceName);
    setComment('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    setSuccess('');

    const mobileDigits = mobile.replace(/\D/g, '');
    if (mobileDigits.length < 7 || mobileDigits.length > 15) {
      setError('Please enter a valid mobile number (7 to 15 digits).');
      return;
    }
    if (nameAuthorized && customerName.trim().length < 2) {
      setError('Please enter your name or uncheck name display authorization.');
      return;
    }
    if (comment.trim().length < 10) {
      setError('Please share at least 10 characters about your salon experience.');
      return;
    }

    setSubmitting(true);
    try {
      await submitReview({
        rating,
        serviceVisited: serviceName,
        customerName: customerName.trim(),
        nameAuthorized,
        mobileNumber: mobile.trim(),
        experience: comment.trim(),
      });
      resetFormFields();
      setSuccess('Thank you! Your review has been submitted and is pending approval.');
      await onReviewSubmitted();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save your review.');
    } finally {
      setSubmitting(false);
    }
  };

  const serviceOptions = Array.from(
    new Set([
      ...services.map((srv) => srv.name),
      'General Salon Visit',
      ...(serviceName ? [serviceName] : []),
    ]),
  );

  return (
    <div className="bg-[#FFFFFF] text-[#071B3A] overflow-hidden">
      {/* Header (No Calculated Average Rating) */}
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
                <span>Client Feedback</span>
              </p>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFFFFF]">
                Guest Reviews
              </h1>
            </ScrollStaggerItem>
            <ScrollStaggerItem distance={22}>
              <p className="mt-4 text-base sm:text-lg text-[#FFFFFF] max-w-2xl leading-relaxed">
                Read real experiences shared by our salon guests or submit your own honest feedback
                below.
              </p>
            </ScrollStaggerItem>
          </ScrollStagger>
        </div>
      </section>

      {/* Main Split: Reviews Feed + Review Submission Form */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Reviews List */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal variant="up" duration={0.7}>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071B3A] pb-4 border-b border-[#071B3A]/15">
                Client Testimonials
              </h2>
            </ScrollReveal>

            {reviews.length === 0 ? (
              <ScrollReveal
                variant="up"
                duration={0.7}
                className="luxury-card p-10 border border-[#071B3A]/15 rounded-sm bg-[#FFFFFF]"
              >
                <p className="font-display text-2xl font-semibold text-[#071B3A]">
                  No reviews submitted yet
                </p>
                <p className="mt-2 text-base text-[#071B3A] leading-relaxed">
                  Visited{' '}
                  <span className="font-brand font-bold tracking-wide text-[#071B3A]">
                    Make 4 Unisex Salon
                  </span>{' '}
                  recently? Use the form alongside to share your experience.
                </p>
              </ScrollReveal>
            ) : (
              <div className="space-y-5">
                {reviews.map((review, idx) => (
                  <motion.article
                    key={review.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={SCROLL_VIEWPORT}
                    transition={{
                      duration: 0.65,
                      delay: Math.min(idx * 0.08, 0.28),
                      ease: LUXURY_EASE,
                    }}
                    className="luxury-card p-6 border border-[#071B3A]/15 rounded-sm bg-[#FFFFFF]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#071B3A]">
                          {review.customerName}
                        </h3>
                        <p className="text-xs font-semibold text-[#071B3A] mt-0.5">
                          {review.serviceName} ·{' '}
                          <span className="tabular-nums">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </p>
                      </div>
                      <div
                        className="flex items-center gap-1 text-[#F5C928] bg-[#071B3A] px-3 py-1.5 rounded-sm"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-3.5 h-3.5 ${
                              starIdx < review.rating ? 'fill-[#F5C928]' : 'opacity-30'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-4 text-base italic text-[#071B3A] leading-relaxed">
                      “{review.comment}”
                    </p>
                  </motion.article>
                ))}
              </div>
            )}
          </div>

          {/* Review Submission Form */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.74, delay: 0.1, ease: LUXURY_EASE }}
            className="luxury-card-dark lg:col-span-5 bg-[#071B3A] text-[#FFFFFF] p-7 sm:p-8 border border-[#F5C928]/45"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C928] mb-2">
              Share Feedback
            </p>
            <h2 className="font-display text-3xl font-bold text-[#FFFFFF]">
              Submit Your Review
            </h2>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#F5C928] mb-2">
                  Your Rating
                </span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <RoyalMedallionIconButton
                      key={starValue}
                      icon="star"
                      size="sm"
                      active={starValue <= rating}
                      dimmed={starValue > rating}
                      onClick={() => setRating(starValue)}
                      aria-label={`Rate ${starValue} out of 5 stars`}
                    />
                  ))}
                  <span className="ml-2 text-sm font-semibold tabular-nums text-[#FFFFFF]">
                    {rating} / 5
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5C928] mb-1.5"
                >
                  Service Visited
                </label>
                <select
                  id="review-service"
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  className="w-full px-3.5 py-3 text-sm bg-[#071B3A] border border-[#FFFFFF]/25 rounded-sm text-[#FFFFFF] focus:outline-none focus:border-[#F5C928]"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#071B3A] text-[#FFFFFF]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="review-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5C928] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  disabled={!nameAuthorized}
                  placeholder={nameAuthorized ? 'Enter your full name' : 'Posting anonymously'}
                  className="w-full px-3.5 py-3 text-sm bg-[#071B3A] border border-[#FFFFFF]/25 rounded-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 focus:outline-none focus:border-[#F5C928] disabled:opacity-50"
                />
                <label className="mt-2.5 flex items-center gap-2.5 text-xs font-semibold text-[#FFFFFF] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={nameAuthorized}
                    onChange={(e) => setNameAuthorized(e.target.checked)}
                    className="w-4 h-4 accent-[#F5C928]"
                  />
                  <span>I authorize displaying my name with this review</span>
                </label>
              </div>

              <div>
                <label
                  htmlFor="review-mobile"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5C928] mb-1.5"
                >
                  Mobile Number (Private Verification)
                </label>
                <input
                  id="review-mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Enter your 10-digit mobile number"
                  className="w-full px-3.5 py-3 text-sm bg-[#071B3A] border border-[#FFFFFF]/35 rounded-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/65 focus:outline-none focus:border-[#F5C928]"
                />
                <p className="mt-1.5 text-xs text-[#FFFFFF] leading-relaxed">
                  Not displayed publicly. Kept strictly private for guest verification.
                </p>
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5C928] mb-1.5"
                >
                  Your Experience
                </label>
                <textarea
                  id="review-comment"
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share details about the service, ambience, and hospitality..."
                  className="w-full px-3.5 py-3 text-sm bg-[#071B3A] border border-[#FFFFFF]/25 rounded-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 focus:outline-none focus:border-[#F5C928]"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3.5 border border-[#F5C928] bg-[#FFFFFF] text-[#071B3A] text-xs font-semibold rounded-sm"
                >
                  {error}
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="p-4 bg-[#F5C928] text-[#071B3A] text-xs font-semibold rounded-sm"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{success}</span>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <RoyalButton
                  type="submit"
                  disabled={submitting}
                  icon="star"
                  size="lg"
                  fullWidth
                  className="flex-1 min-w-[200px]"
                >
                  {submitting ? 'Submitting Review...' : 'Submit Review'}
                </RoyalButton>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

