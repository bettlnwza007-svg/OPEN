import { useState, type ReactNode } from 'react';
import { SlideTheme } from '../data/slides';
import { MEDIA } from '../data/media';

export interface ThemeTokens {
  bg: string;
  surface: string;
  surfaceStrong: string;
  text: string;
  muted: string;
  line: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  glowHex: string;
  isDark: boolean;
  grainClass: string;
}

export function getThemeTokens(theme: SlideTheme): ThemeTokens {
  switch (theme) {
    case 'ivory':
      return {
        bg: 'bg-[#F8FAFC]',
        surface: 'bg-[#EEF2F7]',
        surfaceStrong: 'bg-[#FFFFFF]',
        text: 'text-[#0B1220]',
        muted: 'text-[#475569]',
        line: 'border-[#0B1220]/10',
        accent: 'text-[#C81E2B]',
        accentSoft: 'bg-[#C81E2B]',
        accentText: 'text-[#FFFFFF]',
        glowHex: 'rgba(200, 30, 43, 0.22)',
        isDark: false,
        grainClass: 'stage-bg-light',
      };
    case 'parchment':
      return {
        bg: 'bg-[#F1F5F9]',
        surface: 'bg-[#FFFFFF]',
        surfaceStrong: 'bg-[#E2E8F0]',
        text: 'text-[#0B1220]',
        muted: 'text-[#475569]',
        line: 'border-[#0B1220]/12',
        accent: 'text-[#0F513D]',
        accentSoft: 'bg-[#0F513D]',
        accentText: 'text-[#FFFFFF]',
        glowHex: 'rgba(15, 81, 61, 0.24)',
        isDark: false,
        grainClass: 'stage-bg-light',
      };
    case 'espresso':
      return {
        bg: 'bg-[#0B111C]',
        surface: 'bg-[#141E2E]',
        surfaceStrong: 'bg-[#1C2A40]',
        text: 'text-[#F8FAFC]',
        muted: 'text-[#CBD5E1]',
        line: 'border-[#F5BC2E]/16',
        accent: 'text-[#F5BC2E]',
        accentSoft: 'bg-[#F5BC2E]',
        accentText: 'text-[#0B111C]',
        glowHex: 'rgba(245, 188, 46, 0.26)',
        isDark: true,
        grainClass: 'stage-bg-dark',
      };
    case 'crimson':
      return {
        bg: 'bg-[#6F0F18]',
        surface: 'bg-[#4E0910]',
        surfaceStrong: 'bg-[#8A1420]',
        text: 'text-[#FFFFFF]',
        muted: 'text-[#FCE2E0]',
        line: 'border-[#F5BC2E]/24',
        accent: 'text-[#F7C948]',
        accentSoft: 'bg-[#F7C948]',
        accentText: 'text-[#0B111C]',
        glowHex: 'rgba(247, 201, 72, 0.28)',
        isDark: true,
        grainClass: 'stage-bg-dark',
      };
    case 'jade':
      return {
        bg: 'bg-[#0B2B24]',
        surface: 'bg-[#071E19]',
        surfaceStrong: 'bg-[#123E35]',
        text: 'text-[#F4FAF8]',
        muted: 'text-[#C5E3DA]',
        line: 'border-[#F5BC2E]/18',
        accent: 'text-[#F5BC2E]',
        accentSoft: 'bg-[#F5BC2E]',
        accentText: 'text-[#0B111C]',
        glowHex: 'rgba(16, 185, 129, 0.24)',
        isDark: true,
        grainClass: 'stage-bg-dark',
      };
    case 'gold':
      return {
        bg: 'bg-[#F5BC2E]',
        surface: 'bg-[#FFFFFF]/92',
        surfaceStrong: 'bg-[#E2A612]/50',
        text: 'text-[#0B1220]',
        muted: 'text-[#3D2E0A]',
        line: 'border-[#0B1220]/15',
        accent: 'text-[#8F121B]',
        accentSoft: 'bg-[#0B1220]',
        accentText: 'text-[#F5BC2E]',
        glowHex: 'rgba(245, 188, 46, 0.34)',
        isDark: false,
        grainClass: 'stage-bg-light',
      };
  }
}

interface OrganicPhotoProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
  fallbackTitle?: string;
}

export function OrganicPhoto({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover object-center',
  caption,
  fallbackTitle,
}: OrganicPhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`relative overflow-hidden ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setFailed(true)}
          className={`w-full h-full transition-transform duration-700 ease-out hover:scale-[1.03] ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#F5BC2E]/25 via-[#C81E2B]/15 to-[#0B111C]/45 flex items-center justify-center p-4 text-center">
          <span className="font-display text-base font-bold opacity-85">{fallbackTitle || alt}</span>
        </div>
      )}
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 pb-2.5 pt-8 text-[11px] sm:text-xs text-[#FFFFFF] leading-snug font-medium">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function CpLogoMark({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }) {
  const dim = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
  }[size];
  return (
    <div
      className={`${dim} rounded-full overflow-hidden shrink-0 shadow-[0_8px_22px_rgba(0,0,0,0.28)] ring-2 ring-[#F5BC2E]/90 bg-[#F9C232] ${className}`}
    >
      <img
        src={MEDIA.cpLogo}
        alt="โลโก้เครือเจริญโภคภัณฑ์ CP"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover scale-[1.08]"
      />
    </div>
  );
}

export function SlideHeader({
  id,
  chapterTitle,
  title,
  subtitle,
  tokens,
  align = 'left',
}: {
  id: number;
  chapterTitle: string;
  title: string;
  subtitle?: string;
  tokens: ThemeTokens;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}>
      <div
        className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium ${tokens.muted} ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className={`font-mono-num font-bold ${tokens.accent}`}>{String(id).padStart(2, '0')} / 30</span>
        <span aria-hidden="true">·</span>
        <span>{chapterTitle}</span>
      </div>
      <h2
        className={`font-display balance text-[clamp(1.45rem,2.45vw,2.2rem)] font-bold leading-[1.2] mt-1 ${tokens.text}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-sm sm:text-[15px] mt-1 leading-snug ${tokens.muted}`}>{subtitle}</p>
      )}
    </div>
  );
}

export function CurvedCornerAccent({
  color = '#F5BC2E',
  opacity = 0.14,
  position = 'top-right',
}: {
  color?: string;
  opacity?: number;
  position?: 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const posClass = {
    'top-right': '-top-14 -right-14',
    'bottom-left': '-bottom-14 -left-14',
    'bottom-right': '-bottom-14 -right-14',
  }[position];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 280"
      className={`pointer-events-none absolute w-56 h-56 md:w-72 md:h-72 ${posClass}`}
      style={{ opacity }}
    >
      <circle cx="140" cy="140" r="115" fill="none" stroke={color} strokeWidth="1.5" />
      <circle cx="140" cy="140" r="78" fill="none" stroke={color} strokeWidth="1" strokeDasharray="6 8" />
    </svg>
  );
}

export function SlideFrame({
  tokens,
  children,
  className = '',
  fullBleed = false,
}: {
  tokens: ThemeTokens;
  children: ReactNode;
  className?: string;
  fullBleed?: boolean;
}) {
  return (
    <div
      className={`relative w-full h-full overflow-y-auto deck-scroll ${tokens.bg} ${tokens.text} ${tokens.grainClass} flex flex-col justify-between ${
        fullBleed ? '' : 'px-6 py-5 sm:px-9 sm:py-6 lg:px-12 lg:py-7'
      } ${className}`}
    >
      {/* Subtle museum hairline frame inset */}
      {!fullBleed && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[1.15rem] sm:rounded-[1.45rem] border ${
            tokens.isDark ? 'border-white/8' : 'border-[#0B1220]/7'
          }`}
        />
      )}
      {children}
    </div>
  );
}
