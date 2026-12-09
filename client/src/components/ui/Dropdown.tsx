import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface DropdownOption {
  value: string;
  label: string;
  description?: string;
}

interface DropdownProps {
  triggerLabel: ReactNode;
  options: DropdownOption[];
  selectedValue?: string;
  onSelect: (value: string) => void;
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown({
  triggerLabel,
  options,
  selectedValue,
  onSelect,
  align = 'right',
  className,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  return (
    <div ref={containerRef} className={cn('relative inline-block', className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB]/40 hover:bg-[#F4F8FF]"
      >
        {triggerLabel}
        <ChevronDown
          className={cn('h-3.5 w-3.5 text-slate-500 transition-transform', open && 'rotate-180')}
        />
      </button>
      {open && (
        <div
          className={cn(
            'absolute z-40 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-elevated',
            align === 'right' ? 'right-0' : 'left-0'
          )}
        >
          {options.map((opt) => {
            const isSelected = opt.value === selectedValue;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onSelect(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full flex-col rounded-lg px-3 py-2 text-left text-xs transition-colors',
                  isSelected
                    ? 'bg-[#2563EB]/10 font-semibold text-[#2563EB]'
                    : 'text-[#0F172A] hover:bg-slate-50'
                )}
              >
                <span>{opt.label}</span>
                {opt.description && (
                  <span className="text-[11px] font-normal text-slate-400">
                    {opt.description}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
