import { useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CLIENT_ASSETS } from '../types/platform';
import { sanitizeSafeUrl } from '../utils/validation';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
};

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const { settings } = useAuth();
  const [failed, setFailed] = useState(false);
  const src = sanitizeSafeUrl(settings.logoUrl) || CLIENT_ASSETS.logo;

  if (failed) {
    return (
      <div
        className={`${SIZE_MAP[size]} rounded-full bg-[#071429] border border-[#E5A93B]/60 flex items-center justify-center text-[#38BDF8] shrink-0 ${className}`}
        aria-label="Science with Lakshan logo"
      >
        <FlaskConical className="w-1/2 h-1/2" />
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_MAP[size]} rounded-full overflow-hidden bg-white ring-1 ring-[#E5A93B]/40 shrink-0 ${className}`}
    >
      <img
        src={src}
        alt="Science with Lakshan Official Logo"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
