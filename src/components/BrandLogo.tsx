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
        className={`${SIZE_MAP[size]} rounded-full bg-[#F0F9FF] border border-[#DDF2FF] flex items-center justify-center text-[#2196D2] shrink-0 ${className}`}
        aria-label="Science with Lakshan logo"
      >
        <FlaskConical className="w-1/2 h-1/2" />
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_MAP[size]} rounded-full overflow-hidden bg-white ring-2 ring-[#DDF2FF] shadow-[0_4px_12px_-4px_rgba(33,150,210,0.3)] shrink-0 ${className}`}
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
