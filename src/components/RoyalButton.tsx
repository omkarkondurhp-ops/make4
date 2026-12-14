import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  LabelHTMLAttributes,
  ReactNode,
} from 'react';
import { ChevronRight } from 'lucide-react';
import {
  TreatmentEmblem,
  resolveTreatmentIconKey,
  type TreatmentIconKey,
} from './TreatmentIcons';

export type RoyalButtonSize = 'sm' | 'md' | 'lg';

interface RoyalButtonBaseProps {
  icon?: TreatmentIconKey;
  iconCategory?: string;
  size?: RoyalButtonSize;
  active?: boolean;
  fullWidth?: boolean;
  hideChevron?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps = RoyalButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: undefined;
  };

type AnchorProps = RoyalButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    href: string;
  };

export type RoyalButtonProps = ButtonProps | AnchorProps;

const SIZE_MAP: Record<
  RoyalButtonSize,
  {
    height: string;
    wingWidth: string;
    iconSize: string;
    rightPad: string;
    text: string;
    chevron: string;
  }
> = {
  sm: {
    height: 'min-h-[36px]',
    wingWidth: 'w-[40px]',
    iconSize: 'w-[17px] h-[17px]',
    rightPad: 'pl-3 pr-3.5 py-1.5',
    text: 'text-[14px]',
    chevron: 'w-3.5 h-3.5',
  },
  md: {
    height: 'min-h-[42px]',
    wingWidth: 'w-[48px]',
    iconSize: 'w-5 h-5',
    rightPad: 'pl-3.5 pr-4 py-2',
    text: 'text-[16px]',
    chevron: 'w-4 h-4',
  },
  lg: {
    height: 'min-h-[48px]',
    wingWidth: 'w-[56px]',
    iconSize: 'w-6 h-6',
    rightPad: 'pl-4 pr-5 py-2.5',
    text: 'text-base sm:text-lg',
    chevron: 'w-[18px] h-[18px]',
  },
};

function getLabelHint(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(getLabelHint).join(' ');
  }
  return '';
}

function RoyalButtonInner({
  icon,
  iconCategory,
  size = 'md',
  active = false,
  fullWidth = false,
  hideChevron = false,
  children,
}: Pick<
  RoyalButtonBaseProps,
  'icon' | 'iconCategory' | 'size' | 'active' | 'fullWidth' | 'hideChevron' | 'children'
>) {
  const s = SIZE_MAP[size];
  const resolvedIcon =
    icon || resolveTreatmentIconKey(getLabelHint(children), iconCategory);

  return (
    <>
      <span
        aria-hidden="true"
        className={`royal-btn-shell ${active ? 'royal-btn-shell-active' : ''}`}
      >
        <span className={`royal-btn-shell-left ${s.wingWidth}`} />
        <span className="royal-btn-shell-right" />
      </span>

      <span className={`relative z-10 flex items-center ${s.height} ${fullWidth ? 'w-full' : ''}`}>
        <span
          aria-hidden="true"
          className={`${s.wingWidth} shrink-0 flex items-center justify-center ${
            active ? 'text-[#071B3A]' : 'text-[#F5C928]'
          }`}
        >
          <TreatmentEmblem
            icon={resolvedIcon}
            className={`${s.iconSize} transition-transform duration-200 group-hover:scale-110`}
          />
        </span>

        <span
          className={`flex items-center justify-between gap-2.5 ${s.rightPad} ${
            fullWidth ? 'flex-1 min-w-0' : ''
          }`}
        >
          <span
            className={`font-display font-bold tracking-wide leading-none ${
              fullWidth ? 'truncate min-w-0 text-left' : 'whitespace-nowrap'
            } ${s.text} ${active ? 'text-[#FFFFFF]' : 'text-[#071B3A]'}`}
          >
            {children}
          </span>
          {!hideChevron && (
            <ChevronRight
              aria-hidden="true"
              strokeWidth={2.5}
              className={`${s.chevron} shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                active ? 'text-[#F5C928]' : 'text-[#071B3A]'
              }`}
            />
          )}
        </span>
      </span>
    </>
  );
}

export function RoyalButton(props: RoyalButtonProps) {
  const {
    icon,
    iconCategory,
    size = 'md',
    active = false,
    fullWidth = false,
    hideChevron = false,
    children,
    className = '',
    ...rest
  } = props;

  const wrapperClass = `royal-btn group ${
    fullWidth ? 'w-full flex' : 'inline-flex'
  } items-center ${className}`;

  if ('href' in props && props.href !== undefined) {
    const anchorRest = rest as Omit<
      AnchorHTMLAttributes<HTMLAnchorElement>,
      'children' | 'className'
    >;
    return (
      <a {...anchorRest} className={wrapperClass}>
        <RoyalButtonInner
          icon={icon}
          iconCategory={iconCategory}
          size={size}
          active={active}
          fullWidth={fullWidth}
          hideChevron={hideChevron}
        >
          {children}
        </RoyalButtonInner>
      </a>
    );
  }

  const buttonRest = rest as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'children' | 'className'
  >;
  return (
    <button type={buttonRest.type || 'button'} {...buttonRest} className={wrapperClass}>
      <RoyalButtonInner
        icon={icon}
        iconCategory={iconCategory}
        size={size}
        active={active}
        fullWidth={fullWidth}
        hideChevron={hideChevron}
      >
        {children}
      </RoyalButtonInner>
    </button>
  );
}

interface RoyalUploadButtonProps
  extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'children' | 'className'> {
  icon?: TreatmentIconKey;
  size?: RoyalButtonSize;
  children: ReactNode;
  className?: string;
}

export function RoyalUploadButton({
  icon = 'upload',
  size = 'sm',
  children,
  className = '',
  ...rest
}: RoyalUploadButtonProps) {
  return (
    <label {...rest} className={`royal-btn group inline-flex items-center ${className}`}>
      <RoyalButtonInner icon={icon} size={size}>
        {children}
      </RoyalButtonInner>
    </label>
  );
}

interface RoyalMedallionIconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  icon: TreatmentIconKey;
  size?: 'sm' | 'md';
  active?: boolean;
  dimmed?: boolean;
  className?: string;
}

export function RoyalMedallionIconButton({
  icon,
  size = 'sm',
  active = false,
  dimmed = false,
  className = '',
  ...rest
}: RoyalMedallionIconButtonProps) {
  const dim = size === 'sm' ? 'w-11 h-9' : 'w-13 h-11';
  const iconDim = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  return (
    <button
      type={rest.type || 'button'}
      {...rest}
      className={`royal-icon-btn group ${dim} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`royal-icon-btn-shell ${
          active ? 'royal-icon-btn-shell-active' : ''
        }`}
      />
      <TreatmentEmblem
        icon={icon}
        className={`relative z-10 ${iconDim} transition-transform duration-200 group-hover:scale-110 ${
          active ? 'text-[#071B3A]' : 'text-[#F5C928]'
        } ${dimmed && !active ? 'opacity-35' : ''}`}
      />
    </button>
  );
}
