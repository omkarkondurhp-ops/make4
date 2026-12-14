import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  SERVICE_CATEGORY_IMAGES,
  type Appointment,
  type ContactMessage,
  type ExpertProfile,
  type ReviewItem,
  type SalonService,
  type SalonSettings,
  type ServiceCategory,
} from '../src/types.ts';

export type StoredReviewItem = ReviewItem & {
  editTokenHash?: string;
  mobileSalt?: string;
  mobileHash?: string;
};

export interface SalonDatabase {
  schemaVersion?: number;
  services: SalonService[];
  experts: ExpertProfile[];
  reviews: StoredReviewItem[];
  appointments: Appointment[];
  messages: ContactMessage[];
  settings: SalonSettings;
}

const CURRENT_SCHEMA_VERSION = 5;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const DB_FILE = path.resolve(DATA_DIR, 'salon-data.json');

export function getUploadsDir(): string {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  return UPLOADS_DIR;
}

function makeService(
  id: string,
  category: ServiceCategory,
  subGroup: string,
  name: string,
  featured = false,
): SalonService {
  return {
    id,
    category,
    subGroup,
    name,
    image: SERVICE_CATEGORY_IMAGES[category],
    featured,
  };
}

function createInitialServices(): SalonService[] {
  return [
    // 01. HAIR
    makeService('srv-hair-1', 'Hair', 'Haircuts', 'Layer Cut', true),
    makeService('srv-hair-2', 'Hair', 'Haircuts', 'U Cut'),
    makeService('srv-hair-3', 'Hair', 'Haircuts', 'V Cut'),
    makeService('srv-hair-4', 'Hair', 'Haircuts', 'Step Cut'),
    makeService('srv-hair-5', 'Hair', 'Haircuts', 'Hair Trimming'),

    makeService('srv-hair-6', 'Hair', 'Hair Styling', 'Blow Dry'),
    makeService('srv-hair-7', 'Hair', 'Hair Styling', 'Hair Straightening'),
    makeService('srv-hair-8', 'Hair', 'Hair Styling', 'Hair Curls'),
    makeService('srv-hair-9', 'Hair', 'Hair Styling', 'Hair Ironing'),

    makeService('srv-hair-10', 'Hair', 'Hair Colour', 'Global Hair Colour'),
    makeService('srv-hair-11', 'Hair', 'Hair Colour', 'Root Touch-up'),
    makeService('srv-hair-12', 'Hair', 'Hair Colour', 'Hair Highlights'),
    makeService('srv-hair-13', 'Hair', 'Hair Colour', 'Fashion Colour'),

    makeService('srv-hair-14', 'Hair', 'Hair Treatments', 'Keratin Treatment', true),
    makeService('srv-hair-15', 'Hair', 'Hair Treatments', 'Hair Smoothening'),
    makeService('srv-hair-16', 'Hair', 'Hair Treatments', 'Hair Rebonding'),
    makeService('srv-hair-17', 'Hair', 'Hair Treatments', 'Nano Silk Protein Treatment'),

    makeService('srv-hair-18', 'Hair', 'Hair Spa', 'Nourishing Hair Spa'),
    makeService('srv-hair-19', 'Hair', 'Hair Spa', 'Dandruff Hair Spa'),
    makeService('srv-hair-20', 'Hair', 'Hair Spa', 'Hair Repair Spa'),

    makeService('srv-hair-21', 'Hair', 'Hair Wash', 'Shampoo'),
    makeService('srv-hair-22', 'Hair', 'Hair Wash', 'Conditioning'),
    makeService('srv-hair-23', 'Hair', 'Hair Wash', 'Hair Wash'),

    // 02. SKIN CARE & FACIAL
    makeService('srv-skin-1', 'Skin Care & Facial', 'Cleanup', 'Normal Cleanup'),
    makeService('srv-skin-2', 'Skin Care & Facial', 'Cleanup', 'Fruit Cleanup'),

    makeService('srv-skin-3', 'Skin Care & Facial', 'Basic Facial', 'Fruit Facial'),
    makeService('srv-skin-4', 'Skin Care & Facial', 'Basic Facial', 'Gold Facial'),
    makeService('srv-skin-5', 'Skin Care & Facial', 'Basic Facial', 'Diamond Facial'),

    makeService('srv-skin-6', 'Skin Care & Facial', 'Advanced Facial', 'Hydra Facial 7-in-1', true),
    makeService('srv-skin-7', 'Skin Care & Facial', 'Advanced Facial', 'Hydra Facial 10-in-1'),

    makeService('srv-skin-8', 'Skin Care & Facial', 'Skin Treatments', 'De-Tan Treatment'),
    makeService('srv-skin-9', 'Skin Care & Facial', 'Skin Treatments', 'Face Bleach'),
    makeService('srv-skin-10', 'Skin Care & Facial', 'Skin Treatments', 'Skin Brightening'),

    makeService('srv-skin-11', 'Skin Care & Facial', 'Premium Facial', 'Korean Facial', true),
    makeService('srv-skin-12', 'Skin Care & Facial', 'Premium Facial', 'Luxury Facial'),

    makeService('srv-skin-13', 'Skin Care & Facial', 'Special Treatments', 'Face Mask'),
    makeService('srv-skin-14', 'Skin Care & Facial', 'Special Treatments', 'Face Scrubbing'),
    makeService('srv-skin-15', 'Skin Care & Facial', 'Special Treatments', 'Skin Hydration'),

    // 03. MAKEUP
    makeService('srv-makeup-1', 'Makeup', 'Bridal Makeup', 'HD Bridal Makeup', true),
    makeService('srv-makeup-2', 'Makeup', 'Bridal Makeup', 'Traditional Bridal Makeup'),

    makeService('srv-makeup-3', 'Makeup', 'Party Makeup', 'Birthday Makeup'),
    makeService('srv-makeup-4', 'Makeup', 'Party Makeup', 'Reception Makeup'),
    makeService('srv-makeup-5', 'Makeup', 'Party Makeup', 'Party Makeup'),

    makeService('srv-makeup-6', 'Makeup', 'Engagement Makeup', 'Engagement Makeup'),
    makeService('srv-makeup-7', 'Makeup', 'Engagement Makeup', 'Pre-Wedding Makeup'),
    makeService('srv-makeup-14', 'Makeup', 'Engagement Makeup', 'Pre-Wedding Shoot'),

    makeService('srv-makeup-8', 'Makeup', 'Regular Makeup', 'Natural Makeup'),
    makeService('srv-makeup-9', 'Makeup', 'Regular Makeup', 'Light Makeup'),

    makeService('srv-makeup-10', 'Makeup', 'Eye Makeup', 'Eye Makeup'),
    makeService('srv-makeup-11', 'Makeup', 'Eye Makeup', 'Eyelash Application'),

    makeService('srv-makeup-12', 'Makeup', 'Additional Services', 'Saree Draping'),
    makeService('srv-makeup-13', 'Makeup', 'Additional Services', 'Professional Hairstyling'),

    // 04. BATHTUB & LUXURY BATH EXPERIENCE
    makeService('srv-bath-1', 'Bathtub & Luxury Bath Experience', 'Bath Experiences', 'Luxury Bathtub Bath', true),
    makeService('srv-bath-2', 'Bathtub & Luxury Bath Experience', 'Bath Experiences', 'Bubble Bath'),
    makeService('srv-bath-6', 'Bathtub & Luxury Bath Experience', 'Bath Experiences', 'Relaxing Bath Experience'),

    makeService('srv-bath-8', 'Bathtub & Luxury Bath Experience', 'Body Care', 'Body Scrubbing'),
    makeService('srv-bath-9', 'Bathtub & Luxury Bath Experience', 'Body Care', 'Body Polishing'),
    makeService('srv-bath-10', 'Bathtub & Luxury Bath Experience', 'Body Care', 'Full Body Relaxation Package'),

    // 05. MANICURE & PEDICURE
    makeService('srv-mani-1', 'Manicure & Pedicure', 'Manicure', 'Normal Manicure'),
    makeService('srv-mani-2', 'Manicure & Pedicure', 'Manicure', 'Premium Manicure'),
    makeService('srv-mani-3', 'Manicure & Pedicure', 'Manicure', 'Spa Manicure'),

    makeService('srv-mani-4', 'Manicure & Pedicure', 'Pedicure', 'Normal Pedicure'),
    makeService('srv-mani-5', 'Manicure & Pedicure', 'Pedicure', 'Premium Pedicure'),
    makeService('srv-mani-6', 'Manicure & Pedicure', 'Pedicure', 'Spa Pedicure', true),

    makeService('srv-mani-7', 'Manicure & Pedicure', 'Foot Care', 'Heel Care'),
    makeService('srv-mani-8', 'Manicure & Pedicure', 'Foot Care', 'Dead Skin Removal'),

    makeService('srv-mani-10', 'Manicure & Pedicure', 'Nail Care', 'Nail Shaping'),
    makeService('srv-mani-11', 'Manicure & Pedicure', 'Nail Care', 'Nail Polish'),
    makeService('srv-mani-12', 'Manicure & Pedicure', 'Nail Care', 'Nail Art'),

    makeService('srv-mani-13', 'Manicure & Pedicure', 'Luxury Treatments', 'Paraffin Wax Treatment'),
    makeService('srv-mani-14', 'Manicure & Pedicure', 'Luxury Treatments', 'Foot Massage'),
    makeService('srv-mani-15', 'Manicure & Pedicure', 'Luxury Treatments', 'Luxury Foot Spa'),
  ];
}

function createInitialExperts(): ExpertProfile[] {
  return [
    {
      id: 'exp-founder-shrinivas',
      name: 'Shrinivas Kondur',
      designation: 'Founder',
      specialization: 'Professional Grooming & Salon Leadership',
      intro:
        'Founder of MAKE 4 Unisex Salon, dedicated to delivering trusted grooming, quality care, and a welcoming luxury experience.',
      photo: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.58.59_PM_9c081799.jpeg',
    },
    {
      id: 'exp-cofounder-padma',
      name: 'Padma Kondur',
      designation: 'Co-Founder',
      specialization: 'Beauty Services, Skin Care & Guest Care',
      intro:
        'Co-Founder of MAKE 4 Unisex Salon, guiding customer care, hygiene standards, and personalized beauty services.',
      photo: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_6.58.59_PM_9c081799.jpeg',
    },
  ];
}

function createInitialSettings(): SalonSettings {
  return {
    address:
      'No 33/3/100, Near Raghvendra Appartment, Beside Of Nandal Sweet Home, Infront Of Dr Bhairi Clinic, Vijay Nagar, New Paccha Peth, Solapur-413005, Maharashtra',
    phone: '7020884551',
    secondaryPhone: '7020313128',
    whatsapp: '7020884551',
    whatsappGroupUrl: 'https://chat.whatsapp.com/E1RO8n6P8476P08FFTMfWe',
    email: 'make4@gmail.com',
    googleMapsUrl: 'https://maps.app.goo.gl/CB4gK24GDMFdNyMR9?g_st=aw',
    instagramUrl: 'https://www.instagram.com/make4unisexsalon?gwpx=MWoydHl2dTd5N2xpYQ==',
    facebookUrl: '',
    youtubeUrl: '',
    openingHours: [
      { day: 'Monday', open: '11:00 AM', close: '09:00 PM', closed: false },
      { day: 'Tuesday', open: '11:00 AM', close: '09:00 PM', closed: false },
      { day: 'Wednesday', open: '11:00 AM', close: '09:00 PM', closed: false },
      { day: 'Thursday', open: '11:00 AM', close: '09:00 PM', closed: false },
      { day: 'Friday', open: '11:00 AM', close: '09:00 PM', closed: false },
      { day: 'Saturday', open: '11:00 AM', close: '09:00 PM', closed: false },
      { day: 'Sunday', open: '11:00 AM', close: '09:00 PM', closed: false },
    ],
  };
}

function createInitialDatabase(): SalonDatabase {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    services: createInitialServices(),
    experts: createInitialExperts(),
    reviews: [],
    appointments: [],
    messages: [],
    settings: createInitialSettings(),
  };
}

let cachedDb: SalonDatabase | null = null;

export function readDatabase(): SalonDatabase {
  if (cachedDb) {
    return cachedDb;
  }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });

  if (!fs.existsSync(DB_FILE)) {
    const initial = createInitialDatabase();
    writeDatabase(initial);
    return initial;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as SalonDatabase;

    if ((parsed.schemaVersion ?? 1) < CURRENT_SCHEMA_VERSION) {
      const defaultSettings = createInitialSettings();
      const migrated: SalonDatabase = {
        schemaVersion: CURRENT_SCHEMA_VERSION,
        services: createInitialServices(),
        experts: createInitialExperts(),
        reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
        appointments: Array.isArray(parsed.appointments) ? parsed.appointments : [],
        messages: Array.isArray(parsed.messages) ? parsed.messages : [],
        settings: {
          ...defaultSettings,
          instagramUrl: parsed.settings?.instagramUrl || defaultSettings.instagramUrl,
          facebookUrl: parsed.settings?.facebookUrl || defaultSettings.facebookUrl,
          youtubeUrl: parsed.settings?.youtubeUrl || defaultSettings.youtubeUrl,
        },
      };
      writeDatabase(migrated);
      return migrated;
    }

    cachedDb = parsed;
    return parsed;
  } catch {
    const fallback = createInitialDatabase();
    writeDatabase(fallback);
    return fallback;
  }
}

export function writeDatabase(db: SalonDatabase): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tempFile = path.resolve(DATA_DIR, `salon-data.${crypto.randomUUID()}.tmp`);
  fs.writeFileSync(tempFile, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tempFile, DB_FILE);
  cachedDb = db;
}
