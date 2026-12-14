import type { SVGProps } from 'react';

export type TreatmentIconKey =
  | 'lotus'
  | 'hydra'
  | 'diamond'
  | 'sunGlow'
  | 'botanical'
  | 'scissors'
  | 'hairWaves'
  | 'colorBrush'
  | 'keratin'
  | 'hairSpa'
  | 'hairWash'
  | 'crown'
  | 'makeupBrush'
  | 'eyeLash'
  | 'drape'
  | 'bathtub'
  | 'bubbles'
  | 'spaCandle'
  | 'manicure'
  | 'pedicure'
  | 'nailPolish'
  | 'wax'
  | 'calendar'
  | 'whatsapp'
  | 'mapPin'
  | 'journey'
  | 'edit'
  | 'remove'
  | 'check'
  | 'star'
  | 'copy'
  | 'upload'
  | 'plus'
  | 'lock'
  | 'users'
  | 'instagram'
  | 'globe'
  | 'clock'
  | 'mail'
  | 'phone'
  | 'home'
  | 'settings'
  | 'sparkles';

export function resolveTreatmentIconKey(
  label: string,
  category?: string,
): TreatmentIconKey {
  const text = `${category || ''} ${label}`.toLowerCase();

  // 1. Specific Skin Care & Facial treatments
  if (text.includes('hydra') || text.includes('hydration')) return 'hydra';
  if (text.includes('diamond') || text.includes('luxury facial')) return 'diamond';
  if (text.includes('gold facial') || text.includes('brightening') || text.includes('de-tan'))
    return 'sunGlow';
  if (
    text.includes('cleanup') ||
    text.includes('fruit') ||
    text.includes('mask') ||
    (text.includes('scrubbing') && text.includes('face')) ||
    text.includes('bleach') ||
    text.includes('korean')
  )
    return 'botanical';

  // 2. Specific Bathtub & Luxury Bath treatments (checked before broad 'bathtub' category)
  if (text.includes('bubble')) return 'bubbles';
  if (
    text.includes('body scrubbing') ||
    text.includes('body polishing') ||
    text.includes('relaxation')
  )
    return 'spaCandle';
  if (text.includes('bathtub bath') || text.includes('relaxing bath')) return 'bathtub';

  // 3. Specific Manicure & Pedicure treatments (checked before broad category)
  if (text.includes('paraffin') || text.includes('wax')) return 'wax';
  if (text.includes('nail shaping') || text.includes('nail polish') || text.includes('nail art'))
    return 'nailPolish';
  if (text.includes('foot') || text.includes('heel') || text.includes('dead skin'))
    return 'pedicure';
  if (
    text.includes('normal pedicure') ||
    text.includes('premium pedicure') ||
    text.includes('spa pedicure')
  )
    return 'pedicure';
  if (
    text.includes('normal manicure') ||
    text.includes('premium manicure') ||
    text.includes('spa manicure')
  )
    return 'manicure';

  // 4. Specific Makeup treatments (checked before broad 'makeup' category)
  if (
    text.includes('bridal') ||
    text.includes('engagement') ||
    text.includes('pre-wedding')
  )
    return 'crown';
  if (text.includes('party') || text.includes('birthday') || text.includes('reception'))
    return 'sparkles';
  if (text.includes('eye') || text.includes('eyelash')) return 'eyeLash';
  if (text.includes('hairstyling')) return 'hairWaves';
  if (text.includes('saree')) return 'drape';

  // 5. Specific Hair treatments (checked before broad 'hair' category)
  if (
    text.includes('keratin') ||
    text.includes('smoothening') ||
    text.includes('rebonding') ||
    text.includes('protein')
  )
    return 'keratin';
  if (
    text.includes('colour') ||
    text.includes('color') ||
    text.includes('highlight') ||
    text.includes('root touch')
  )
    return 'colorBrush';
  if (text.includes('hair spa') || text.includes('dandruff') || text.includes('repair spa'))
    return 'hairSpa';
  if (text.includes('shampoo') || text.includes('conditioning') || text.includes('hair wash'))
    return 'hairWash';
  if (
    text.includes('blow dry') ||
    text.includes('straightening') ||
    text.includes('curls') ||
    text.includes('ironing') ||
    text.includes('hair styling')
  )
    return 'hairWaves';

  // 6. Category fallbacks
  if (text.includes('facial') || text.includes('skin care')) return 'lotus';
  if (text.includes('luxury bath') || text.includes('bathtub')) return 'bathtub';
  if (text.includes('pedicure')) return 'pedicure';
  if (text.includes('manicure')) return 'manicure';
  if (text.includes('makeup')) return 'makeupBrush';
  if (text.includes('hair') || text.includes('cut') || text.includes('trimming'))
    return 'scissors';

  // 7. Actions & Navigation
  if (text.includes('whatsapp group') || text.includes('experts') || text.includes('users'))
    return 'users';
  if (text.includes('whatsapp')) return 'whatsapp';
  if (text.includes('phone') || text.includes('call')) return 'phone';
  if (text.includes('instagram')) return 'instagram';
  if (text.includes('facebook') || text.includes('youtube')) return 'globe';
  if (text.includes('map') || text.includes('direction') || text.includes('location'))
    return 'mapPin';
  if (text.includes('appointment') || text.includes('book')) return 'calendar';
  if (text.includes('journey')) return 'journey';
  if (text.includes('review') || text.includes('star')) return 'star';
  if (text.includes('edit')) return 'edit';
  if (
    text.includes('remove') ||
    text.includes('delete') ||
    text.includes('clear') ||
    text.includes('reject') ||
    text.includes('cancel')
  )
    return 'remove';
  if (text.includes('copy')) return 'copy';
  if (text.includes('upload')) return 'upload';
  if (text.includes('add')) return 'plus';
  if (text.includes('sign') || text.includes('verify') || text.includes('password')) return 'lock';
  if (
    text.includes('approve') ||
    text.includes('save') ||
    text.includes('resolved') ||
    text.includes('submit') ||
    text.includes('confirm')
  )
    return 'check';

  return 'lotus';
}

interface TreatmentEmblemProps extends SVGProps<SVGSVGElement> {
  icon: TreatmentIconKey;
}

export function TreatmentEmblem({ icon, className = 'w-5 h-5', ...props }: TreatmentEmblemProps) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true as const,
    className,
    ...props,
  };

  switch (icon) {
    case 'lotus':
      return (
        <svg {...common}>
          <path
            d="M12 3.5C10.3 6.3 9.7 9.4 12 13.8C14.3 9.4 13.7 6.3 12 3.5Z"
            fill="currentColor"
          />
          <path
            d="M10.4 14.3C7.2 12.6 5.9 9.5 6.4 6.2C8.9 7.5 10.4 10.6 10.4 14.3Z"
            fill="currentColor"
          />
          <path
            d="M13.6 14.3C16.8 12.6 18.1 9.5 17.6 6.2C15.1 7.5 13.6 10.6 13.6 14.3Z"
            fill="currentColor"
          />
          <path
            d="M9.6 16.5C5.9 16.3 3.4 14 2.7 10.7C5.8 10.9 8.3 13 9.6 16.5Z"
            fill="currentColor"
          />
          <path
            d="M14.4 16.5C18.1 16.3 20.6 14 21.3 10.7C18.2 10.9 15.7 13 14.4 16.5Z"
            fill="currentColor"
          />
          <path
            d="M6.5 18.8C8.3 18.2 10.2 18.5 12 19.6C13.8 18.5 15.7 18.2 17.5 18.8C15.8 20.3 13.9 20.9 12 20.9C10.1 20.9 8.2 20.3 6.5 18.8Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'hydra':
      return (
        <svg {...common}>
          <path
            d="M12 3C12 3 6.2 9.6 6.2 14C6.2 17.3 8.8 20 12 20C15.2 20 17.8 17.3 17.8 14C17.8 9.6 12 3 12 3Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9.7 14.2C9.7 15.6 10.7 16.8 12.1 17"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" />
        </svg>
      );

    case 'diamond':
      return (
        <svg {...common}>
          <path
            d="M6.5 5H17.5L21 9.5L12 20L3 9.5L6.5 5Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M3 9.5H21M8.5 5L10 9.5L12 20L14 9.5L15.5 5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'sunGlow':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4.2" fill="currentColor" />
          <path
            d="M12 2.5V5.2M12 18.8V21.5M2.5 12H5.2M18.8 12H21.5M5.3 5.3L7.2 7.2M16.8 16.8L18.7 18.7M18.7 5.3L16.8 7.2M7.2 16.8L5.3 18.7"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'botanical':
      return (
        <svg {...common}>
          <path
            d="M19.5 4.5C13 4.5 7.5 8.2 7.5 15.5C14.8 15.5 19.5 11 19.5 4.5Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 15.5C6.2 17 5.2 18.6 4.5 20.2M7.5 15.5C10.5 13 13.5 10.2 16 7.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M4.5 9.5C4.5 6.8 6.8 5 9 5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'scissors':
      return (
        <svg {...common}>
          <circle cx="6.5" cy="7.5" r="2.6" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="6.5" cy="16.5" r="2.6" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M8.7 9.2L19.5 17.5M8.7 14.8L19.5 6.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'hairWaves':
      return (
        <svg {...common}>
          <path
            d="M6 4.5C9.5 7 9.5 10.5 6 13C2.8 15.3 2.8 18.3 6 20.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12 3.8C15.8 6.5 15.8 10.5 12 13.2C8.5 15.7 8.5 18.5 12 20.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M18 4.5C21.2 7 21.2 10.5 18 13C15 15.3 15 18.3 18 20.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'colorBrush':
      return (
        <svg {...common}>
          <path
            d="M16.5 3.5L20.5 7.5L11.5 16.5L7.5 12.5L16.5 3.5Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 12.5C5.2 13.1 4 15 4 17.2C4 18.8 3.2 19.6 2.5 20.2C5.2 20.8 8.3 19.6 9.3 17.1"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'keratin':
      return (
        <svg {...common}>
          <path
            d="M12 3L13.6 7.4L18 9L13.6 10.6L12 15L10.4 10.6L6 9L10.4 7.4L12 3Z"
            fill="currentColor"
          />
          <path
            d="M5.5 18.5C8.5 16.5 15.5 16.5 18.5 18.5M7 20.8C10 19.3 14 19.3 17 20.8"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'hairSpa':
      return (
        <svg {...common}>
          <path
            d="M4.5 13H19.5C19.5 17.2 16.2 20 12 20C7.8 20 4.5 17.2 4.5 13Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9 9.5C8.2 8 9.8 6.5 9 4.8M12.5 9.5C11.7 8 13.3 6.5 12.5 4.8M16 9.5C15.2 8 16.8 6.5 16 4.8"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'hairWash':
      return (
        <svg {...common}>
          <path
            d="M9 4.5H15M12 4.5V7M8.5 7H15.5L17 10.5V19.5C17 20.1 16.6 20.5 16 20.5H8C7.4 20.5 7 20.1 7 19.5V10.5L8.5 7Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path d="M9.5 13.5H14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'crown':
      return (
        <svg {...common}>
          <path
            d="M3.5 17.5L5.2 7.8L9.6 12L12 5.5L14.4 12L18.8 7.8L20.5 17.5H3.5Z"
            fill="currentColor"
            fillOpacity="0.25"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M5 20H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'makeupBrush':
      return (
        <svg {...common}>
          <path
            d="M7 9.5C5.2 7 6.3 3.5 9.8 3.5H14.2C17.7 3.5 18.8 7 17 9.5H7Z"
            fill="currentColor"
            fillOpacity="0.25"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 9.5H15.5L14.5 13H9.5L8.5 9.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 13V19.5C10.5 20.3 11.2 21 12 21C12.8 21 13.5 20.3 13.5 19.5V13"
            stroke="currentColor"
            strokeWidth="1.65"
          />
        </svg>
      );

    case 'eyeLash':
      return (
        <svg {...common}>
          <path
            d="M3 12C5.4 7.8 8.6 6 12 6C15.4 6 18.6 7.8 21 12C18.6 16.2 15.4 18 12 18C8.6 18 5.4 16.2 3 12Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.7" fill="currentColor" />
          <path
            d="M12 4V6M7.5 4.8L8.4 6.6M16.5 4.8L15.6 6.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'drape':
      return (
        <svg {...common}>
          <path
            d="M6 4.5C9.5 4.5 14.5 6.5 18 4.5V15.5C14.5 17.5 9.5 15.5 6 17.5V4.5Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 9.5C11.5 10.5 13.5 9.5 15.5 10.5M9.5 13C11.5 14 13.5 13 15.5 14"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'bathtub':
      return (
        <svg {...common}>
          <path
            d="M3.5 12H20.5V14.5C20.5 17 18.5 18.8 16 18.8H8C5.5 18.8 3.5 17 3.5 14.5V12Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M6 12V7.2C6 5.6 7.2 4.5 8.7 4.5C9.8 4.5 10.7 5.2 11 6.2M7 18.8L6 20.8M17 18.8L18 20.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="15" cy="8.5" r="1.1" fill="currentColor" />
          <circle cx="18" cy="7" r="0.9" fill="currentColor" />
        </svg>
      );

    case 'bubbles':
      return (
        <svg {...common}>
          <circle
            cx="9.5"
            cy="14"
            r="4.5"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle
            cx="16.8"
            cy="8.5"
            r="3"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="17.5" cy="16.5" r="1.9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M7.6 12.2C8 11.4 8.7 10.9 9.5 10.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'spaCandle':
      return (
        <svg {...common}>
          <path
            d="M12 3.5C12 3.5 14.3 5.8 14.3 7.3C14.3 8.6 13.3 9.5 12 9.5C10.7 9.5 9.7 8.6 9.7 7.3C9.7 5.8 12 3.5 12 3.5Z"
            fill="currentColor"
          />
          <rect
            x="7.5"
            y="11"
            width="9"
            height="9.5"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path d="M5 20.5H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'manicure':
      return (
        <svg {...common}>
          <path
            d="M7.5 19.5V11C7.5 10.2 8.2 9.5 9 9.5C9.8 9.5 10.5 10.2 10.5 11V14M10.5 11V6.5C10.5 5.7 11.2 5 12 5C12.8 5 13.5 5.7 13.5 6.5V14M13.5 8V14M13.5 8C13.5 7.2 14.2 6.5 15 6.5C15.8 6.5 16.5 7.2 16.5 8V15.5C16.5 18 14.5 19.8 12 19.8H9.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="6.6" r="0.9" fill="currentColor" />
        </svg>
      );

    case 'pedicure':
      return (
        <svg {...common}>
          <path
            d="M8.5 5.5C10.5 5.5 11.8 7.2 11.8 9.5C11.8 11.8 10.7 13.6 10.7 15.2C10.7 16.7 9.6 17.8 8.2 17.8C6.7 17.8 5.7 16.6 5.7 15C5.7 12.6 6.7 10.5 6.7 8.2C6.7 6.6 7.4 5.5 8.5 5.5Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path
            d="M14 14.5C15.8 13.8 17.6 14 19.2 15M13.5 18C15.6 17.2 17.9 17.4 19.8 18.6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'nailPolish':
      return (
        <svg {...common}>
          <path
            d="M9.5 4H14.5L14 10H10L9.5 4Z"
            fill="currentColor"
          />
          <rect
            x="7"
            y="10"
            width="10"
            height="10"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path d="M10 14.5H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'wax':
      return (
        <svg {...common}>
          <path
            d="M5 12H19C19 16.4 15.9 19.5 12 19.5C8.1 19.5 5 16.4 5 12Z"
            fill="currentColor"
            fillOpacity="0.24"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M6.5 12C8 10.6 9.8 10.6 11.2 12C12.6 13.4 14.4 13.4 16 12C17 11.1 18 11.2 18.8 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M12 4.5V8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'calendar':
      return (
        <svg {...common}>
          <rect
            x="4"
            y="5.5"
            width="16"
            height="14.5"
            rx="2"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M4 10H20M8 3.5V6.5M16 3.5V6.5M9.5 14.5L11.2 16.2L14.8 12.6"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg {...common}>
          <path
            d="M12 4C7.6 4 4 7.4 4 11.6C4 13.2 4.5 14.7 5.4 15.9L4.3 20L8.6 18.9C9.7 19.4 10.8 19.7 12 19.7C16.4 19.7 20 16.2 20 11.9C20 7.6 16.4 4 12 4Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 9.2C9.8 8.9 10.2 9 10.4 9.4L11 10.6C11.1 10.9 11 11.3 10.7 11.5L10.3 11.8C10.9 12.9 11.8 13.8 12.9 14.3L13.2 13.9C13.4 13.6 13.8 13.5 14.1 13.6L15.3 14.2C15.7 14.4 15.8 14.8 15.5 15.1C14.8 15.8 13.7 16 12.6 15.5C10.8 14.7 9.4 13.3 8.7 11.5C8.3 10.6 8.8 9.8 9.5 9.2Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'mapPin':
      return (
        <svg {...common}>
          <path
            d="M12 20.5C12 20.5 18 14.8 18 10C18 6.7 15.3 4 12 4C8.7 4 6 6.7 6 10C6 14.8 12 20.5 12 20.5Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="12" cy="10" r="2.3" fill="currentColor" />
        </svg>
      );

    case 'journey':
      return (
        <svg {...common}>
          <path
            d="M6.5 18.5C4.5 16 4 12 5.5 8.5M17.5 18.5C19.5 16 20 12 18.5 8.5M8.5 20.2H15.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M12 5L13.5 8.6L17.2 9L14.4 11.5L15.2 15.2L12 13.2L8.8 15.2L9.6 11.5L6.8 9L10.5 8.6L12 5Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'edit':
      return (
        <svg {...common}>
          <path
            d="M15.8 4.8L19.2 8.2L9.2 18.2L5 19L5.8 14.8L15.8 4.8Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'remove':
      return (
        <svg {...common}>
          <path
            d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'check':
      return (
        <svg {...common}>
          <path
            d="M5 12.5L9.8 17.2L19 7.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'star':
      return (
        <svg {...common}>
          <path
            d="M12 3.8L14.4 8.7L19.8 9.5L15.9 13.3L16.8 18.7L12 16.1L7.2 18.7L8.1 13.3L4.2 9.5L9.6 8.7L12 3.8Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'copy':
      return (
        <svg {...common}>
          <rect x="8.5" y="8.5" width="11" height="11" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M15.5 8.5V6.3C15.5 5.3 14.7 4.5 13.7 4.5H6.3C5.3 4.5 4.5 5.3 4.5 6.3V13.7C4.5 14.7 5.3 15.5 6.3 15.5H8.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'upload':
      return (
        <svg {...common}>
          <path
            d="M12 15.5V4.5M12 4.5L8 8.5M12 4.5L16 8.5M4.5 16.5V18.5C4.5 19.3 5.2 20 6 20H18C18.8 20 19.5 19.3 19.5 18.5V16.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'plus':
      return (
        <svg {...common}>
          <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case 'lock':
      return (
        <svg {...common}>
          <rect
            x="5.5"
            y="10.5"
            width="13"
            height="9.5"
            rx="2"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M8.5 10.5V7.8C8.5 5.9 10.1 4.5 12 4.5C13.9 4.5 15.5 5.9 15.5 7.8V10.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'users':
      return (
        <svg {...common}>
          <circle cx="9.5" cy="8.5" r="2.8" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 18.5C4.5 15.7 6.7 13.8 9.5 13.8C12.3 13.8 14.5 15.7 14.5 18.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="16.2" cy="9.2" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15.8 14C17.9 14.3 19.5 15.9 19.5 18.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'instagram':
      return (
        <svg {...common}>
          <rect x="4.5" y="4.5" width="15" height="15" rx="4" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="16.4" cy="7.6" r="1" fill="currentColor" />
        </svg>
      );

    case 'globe':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
          <path d="M4 12H20M12 4C14.2 6.4 15.4 9.1 15.4 12C15.4 14.9 14.2 17.6 12 20C9.8 17.6 8.6 14.9 8.6 12C8.6 9.1 9.8 6.4 12 4Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 7.5V12L15 13.8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case 'mail':
      return (
        <svg {...common}>
          <rect x="4" y="6" width="16" height="12" rx="2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 7.5L12 12.8L19 7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'phone':
      return (
        <svg {...common}>
          <path
            d="M6.8 4.5H9.6C10.1 4.5 10.6 4.9 10.7 5.4L11.4 8.2C11.5 8.7 11.3 9.2 10.9 9.5L9.4 10.6C10.3 12.4 11.7 13.8 13.5 14.7L14.6 13.2C14.9 12.8 15.4 12.6 15.9 12.7L18.7 13.4C19.2 13.5 19.6 14 19.6 14.5V17.3C19.6 18.5 18.6 19.5 17.4 19.5C10.3 19.5 4.6 13.8 4.6 6.7C4.6 5.5 5.6 4.5 6.8 4.5Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'home':
      return (
        <svg {...common}>
          <path
            d="M4.5 10.5L12 4.5L19.5 10.5V19C19.5 19.6 19.1 20 18.5 20H5.5C4.9 20 4.5 19.6 4.5 19V10.5Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.8 20V14C9.8 12.8 10.8 12 12 12C13.2 12 14.2 12.8 14.2 14V20"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'settings':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" fill="currentColor" />
          <path
            d="M12 3.5V5.6M12 18.4V20.5M3.5 12H5.6M18.4 12H20.5M6 6L7.5 7.5M16.5 16.5L18 18M18 6L16.5 7.5M7.5 16.5L6 18"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'sparkles':
    default:
      return (
        <svg {...common}>
          <path
            d="M12 3L14 8.8L19.8 10.8L14 12.8L12 18.6L10 12.8L4.2 10.8L10 8.8L12 3Z"
            fill="currentColor"
          />
        </svg>
      );
  }
}
