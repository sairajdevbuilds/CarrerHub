import { cn } from '@/utils/cn';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  size = 'md',
  theme = 'light',
  showTagline = false,
  className,
}: BrandLogoProps) {
  const iconSizes = {
    sm: 'h-8 w-8',
    md: 'h-9 w-9',
    lg: 'h-11 w-11',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
  };

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={cn(iconSizes[size], 'shrink-0')}
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={theme === 'dark' ? '#2563EB' : '#0B1F45'}
        />
        <path
          d="M14 42C19.5 29.5 27.5 23 32 23C36.5 23 44.5 29.5 50 42"
          stroke="#38BDF8"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M18 44H46"
          stroke={theme === 'dark' ? '#FFFFFF' : '#2563EB'}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M32 13L34.2 18.2L39.5 20.4L34.2 22.6L32 27.8L29.8 22.6L24.5 20.4L29.8 18.2L32 13Z"
          fill="#FFFFFF"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              'font-bold tracking-tight',
              titleSizes[size],
              theme === 'dark' ? 'text-white' : 'text-[#0B1F45]'
            )}
          >
            CareerSetu
          </span>
          <span className="rounded-md bg-[#2563EB] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            AI
          </span>
        </div>
        {showTagline && (
          <span
            className={cn(
              'mt-1 text-[11px] font-medium',
              theme === 'dark' ? 'text-blue-200' : 'text-slate-500'
            )}
          >
            Your Skills. Your Future. Your Opportunity.
          </span>
        )}
      </div>
    </div>
  );
}
