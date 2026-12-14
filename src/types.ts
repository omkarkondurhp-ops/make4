export const SERVICE_CATEGORIES = [
  'Hair',
  'Skin Care & Facial',
  'Makeup',
  'Bathtub & Luxury Bath Experience',
  'Manicure & Pedicure',
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export interface SalonService {
  id: string;
  category: ServiceCategory;
  subGroup: string;
  name: string;
  description?: string;
  image: string;
  featured: boolean;
}

export interface ExpertProfile {
  id: string;
  name: string;
  designation: string;
  specialization: string;
  intro: string;
  experience?: string;
  photo?: string;
}

export interface ReviewItem {
  id: string;
  customerName: string;
  nameAuthorized: boolean;
  rating: number;
  serviceName: string;
  comment: string;
  createdAt: string;
  approved: boolean;
  hasMobileVerification?: boolean;
}

export type AppointmentStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Appointment {
  id: string;
  referenceCode: string;
  customerName: string;
  mobile: string;
  category: ServiceCategory;
  categories?: ServiceCategory[];
  serviceId: string;
  serviceIds?: string[];
  serviceName: string;
  serviceNames?: string[];
  preferredDate: string;
  preferredTime: string;
  message: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: 'New' | 'Resolved';
  createdAt: string;
}

export interface OpeningHour {
  day: string;
  open: string;
  close: string;
  closed: boolean;
}

export interface SalonSettings {
  address: string;
  phone: string;
  secondaryPhone: string;
  whatsapp: string;
  whatsappGroupUrl: string;
  email: string;
  googleMapsUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  openingHours: OpeningHour[];
}

export interface PublicBootstrapData {
  services: SalonService[];
  experts: ExpertProfile[];
  reviews: ReviewItem[];
  settings: SalonSettings;
}

export type PageSlug =
  | 'home'
  | 'about'
  | 'services'
  | 'reviews'
  | 'booking'
  | 'contact';

export const TIME_SLOTS = [
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '06:30 PM',
  '07:30 PM',
  '08:30 PM',
] as const;

export const SERVICE_CATEGORY_IMAGES: Record<ServiceCategory, string> = {
  Hair: '/assets/aistudio/image_90e05b69.png',
  'Skin Care & Facial':
    '/assets/aistudio/a36fd46e-62a5-4705-9363-b88da8a1c3c2_0d947c21.jpg',
  Makeup: '/assets/service_makeup_beauty.jpg',
  'Bathtub & Luxury Bath Experience': '/assets/aistudio/image_acdd0ccf.png',
  'Manicure & Pedicure': '/assets/aistudio/image_acdd0ccf.png',
};
