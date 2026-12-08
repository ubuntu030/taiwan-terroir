import type { SpecialtyCategory } from '../data/taiwanCounties';

interface SpecialtyIconProps {
  category: SpecialtyCategory;
  className?: string;
}

export function SpecialtyIcon({ category, className = 'w-4 h-4' }: SpecialtyIconProps) {
  switch (category) {
    case '農產':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 21V9" />
          <path d="M12 13C7.5 13 5 9.8 5 6c3.8 0 7 2.5 7 7Z" />
          <path d="M12 10c0-4.2 3.2-7 7-7 0 4.2-2.8 7-7 7Z" />
        </svg>
      );
    case '美食':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 12h16a8 8 0 0 1-16 0Z" />
          <path d="M8 20h8" />
          <path d="M9 8c0-1.5 1-2 1-3.5" />
          <path d="M14 8c0-1.5 1-2 1-3.5" />
        </svg>
      );
    case '伴手禮':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="4" y="8" width="16" height="12" rx="2" />
          <path d="M12 8v12" />
          <path d="M4 12h16" />
          <path d="M12 8c-1.8 0-3.5-1-3.5-2.5S10 3.5 12 6c2-2.5 3.5-1.5 3.5-.5S13.8 8 12 8Z" />
        </svg>
      );
    case '工藝':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M9 4h6l-1 3c2.4 1.5 4 4.1 4 7a6 6 0 0 1-12 0c0-2.9 1.6-5.5 4-7L9 4Z" />
          <path d="M8 14h8" />
        </svg>
      );
    case '茶飲':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M5 10h11v4a5.5 5.5 0 0 1-11 0v-4Z" />
          <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
          <path d="M8 6.5c0-1 .8-1.5.8-2.5" />
          <path d="M12 6.5c0-1 .8-1.5.8-2.5" />
        </svg>
      );
  }
}
