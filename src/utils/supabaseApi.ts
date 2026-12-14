import { getSupabaseClient, isSupabaseConfigured } from '../supabaseClient.js';
import { TIME_SLOTS, type ReviewItem } from '../types';

export interface AppointmentSubmissionInput {
  customerName: string;
  mobileNumber: string;
  selectedServices: string[];
  preferredDate: string;
  availableTime: string;
  optionalMessage?: string;
}

export interface AppointmentSubmissionResult {
  customerName: string;
  mobileNumber: string;
  selectedServices: string[];
  preferredDate: string;
  availableTime: string;
  optionalMessage: string;
  bookingStatus: 'pending';
}

export interface ContactSubmissionInput {
  customerName: string;
  mobileNumber: string;
  emailAddress: string;
  selectedService: string;
  message: string;
}

export interface ReviewSubmissionInput {
  rating: number;
  serviceVisited: string;
  customerName: string;
  nameAuthorized: boolean;
  mobileNumber: string;
  experience: string;
}

export function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidRealIsoDate(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const [y, m, d] = iso.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  return (
    parsed.getFullYear() === y &&
    parsed.getMonth() === m - 1 &&
    parsed.getDate() === d
  );
}

function normalizeWhitespace(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function formatSupabaseError(
  err: { message?: string; code?: string } | null | undefined,
  fallbackMessage: string,
): Error {
  if (!err) return new Error(fallbackMessage);
  const code = err.code || '';
  const msg = (err.message || '').trim();
  if (code === '42501' || msg.toLowerCase().includes('row-level security')) {
    return new Error(
      'Unable to complete request due to database security policy permissions. Please verify Supabase RLS insert policies.',
    );
  }
  return new Error(msg || fallbackMessage);
}

export async function submitAppointment(
  input: AppointmentSubmissionInput,
): Promise<AppointmentSubmissionResult> {
  const customerName = normalizeWhitespace(input.customerName, 100);
  const mobileNumber = normalizeWhitespace(input.mobileNumber, 24);
  const preferredDate = normalizeWhitespace(input.preferredDate, 20);
  const availableTime = normalizeWhitespace(input.availableTime, 30);
  const optionalMessage = normalizeWhitespace(input.optionalMessage ?? '', 500);
  const selectedServices = Array.from(
    new Set(
      (Array.isArray(input.selectedServices) ? input.selectedServices : [])
        .map((s) => normalizeWhitespace(s, 120))
        .filter(Boolean),
    ),
  );

  if (customerName.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }

  const mobileDigits = mobileNumber.replace(/\D/g, '');
  if (mobileDigits.length < 7 || mobileDigits.length > 15) {
    throw new Error('Please enter a valid mobile number (7 to 15 digits).');
  }

  if (selectedServices.length === 0) {
    throw new Error('Please select at least one service from any category.');
  }

  const todayIso = getLocalTodayIso();
  if (!isValidRealIsoDate(preferredDate)) {
    throw new Error('Please select a valid preferred appointment date.');
  }
  if (preferredDate < todayIso) {
    throw new Error('Past dates cannot be selected. Please choose today or a future date.');
  }

  if (!availableTime || !TIME_SLOTS.includes(availableTime as (typeof TIME_SLOTS)[number])) {
    throw new Error('Please select an available time slot.');
  }

  const client = getSupabaseClient();
  const { error } = await client.from('appointments').insert([
    {
      customer_name: customerName,
      mobile_number: mobileNumber,
      selected_services: selectedServices,
      preferred_date: preferredDate,
      available_time: availableTime,
      optional_message: optionalMessage || null,
      booking_status: 'pending',
    },
  ]);

  if (error) {
    throw formatSupabaseError(
      error,
      'Could not record your appointment. Please try again.',
    );
  }

  return {
    customerName,
    mobileNumber,
    selectedServices,
    preferredDate,
    availableTime,
    optionalMessage,
    bookingStatus: 'pending',
  };
}

export async function submitContactMessage(
  input: ContactSubmissionInput,
): Promise<{ success: true }> {
  const customerName = normalizeWhitespace(input.customerName, 100);
  const mobileNumber = normalizeWhitespace(input.mobileNumber, 24);
  const emailAddress = normalizeWhitespace(input.emailAddress, 120);
  const selectedService = normalizeWhitespace(input.selectedService, 120) || 'Salon Inquiry';
  const message = normalizeWhitespace(input.message, 800);

  if (customerName.length < 2) {
    throw new Error('Please enter your name (at least 2 characters).');
  }

  const mobileDigits = mobileNumber.replace(/\D/g, '');
  const hasMobile = mobileNumber.length > 0;
  const hasEmail = emailAddress.length > 0;
  const isMobileValid = mobileDigits.length >= 7 && mobileDigits.length <= 15;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress);

  if (hasMobile && !isMobileValid) {
    throw new Error('Please enter a valid mobile number (7 to 15 digits).');
  }
  if (hasEmail && !isEmailValid) {
    throw new Error('Please enter a valid email address.');
  }
  if (!isMobileValid && !isEmailValid) {
    throw new Error('Please provide a valid mobile number or email address.');
  }

  if (message.length < 8) {
    throw new Error('Please write a brief message (at least 8 characters).');
  }

  const client = getSupabaseClient();
  const { error } = await client.from('contact_messages').insert([
    {
      customer_name: customerName,
      mobile_number: mobileNumber || null,
      email_address: emailAddress || null,
      selected_service: selectedService,
      message,
    },
  ]);

  if (error) {
    throw formatSupabaseError(error, 'Unable to send your message. Please try again.');
  }

  return { success: true };
}

export async function submitReview(
  input: ReviewSubmissionInput,
): Promise<{ success: true; status: 'pending' }> {
  const rating = Number(input.rating);
  const serviceVisited = normalizeWhitespace(input.serviceVisited, 120) || 'General Salon Visit';
  const rawName = normalizeWhitespace(input.customerName, 80);
  const nameAuthorized = Boolean(input.nameAuthorized);
  const mobileNumber = normalizeWhitespace(input.mobileNumber, 24);
  const experience = normalizeWhitespace(input.experience, 600);

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error('Please select a rating between 1 and 5 stars.');
  }

  const mobileDigits = mobileNumber.replace(/\D/g, '');
  if (mobileDigits.length < 7 || mobileDigits.length > 15) {
    throw new Error('Please enter a valid mobile number (7 to 15 digits).');
  }

  if (nameAuthorized && rawName.length < 2) {
    throw new Error('Please enter your name or uncheck name display authorization.');
  }

  if (experience.length < 10) {
    throw new Error('Please share at least 10 characters about your salon experience.');
  }

  const displayName = nameAuthorized ? rawName : 'Verified Salon Guest';
  const client = getSupabaseClient();
  const { error } = await client.from('reviews').insert([
    {
      rating,
      service_visited: serviceVisited,
      customer_name: displayName,
      mobile_number: mobileNumber,
      experience,
      review_status: 'pending',
    },
  ]);

  if (error) {
    throw formatSupabaseError(error, 'Unable to save your review. Please try again.');
  }

  return { success: true, status: 'pending' };
}

interface SupabaseApprovedReviewRow {
  id: string | number;
  rating: number;
  service_visited: string | null;
  customer_name: string | null;
  experience: string | null;
  review_status: string | null;
  created_at: string | null;
}

export async function fetchApprovedReviews(): Promise<ReviewItem[]> {
  if (!isSupabaseConfigured) {
    return [];
  }

  const client = getSupabaseClient();
  // Select only public non-PII columns; never select mobile_number
  const { data, error } = await client
    .from('reviews')
    .select('id, rating, service_visited, customer_name, experience, review_status, created_at')
    .eq('review_status', 'approved')
    .order('created_at', { ascending: false });

  if (error) {
    throw formatSupabaseError(error, 'Unable to load approved reviews.');
  }

  const rows = (data ?? []) as SupabaseApprovedReviewRow[];
  return rows.map((row) => {
    const name = normalizeWhitespace(row.customer_name, 80) || 'Verified Salon Guest';
    return {
      id: String(row.id),
      customerName: name,
      nameAuthorized: name !== 'Verified Salon Guest',
      rating: Math.min(5, Math.max(1, Number(row.rating) || 5)),
      serviceName: normalizeWhitespace(row.service_visited, 120) || 'General Salon Visit',
      comment: normalizeWhitespace(row.experience, 600),
      createdAt: row.created_at || new Date().toISOString(),
      approved: true,
      hasMobileVerification: false,
    };
  });
}
