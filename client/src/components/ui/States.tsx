import type { ReactNode } from 'react';
import { AlertTriangle, Inbox, Info } from 'lucide-react';
import { cn } from '@/utils/cn';

interface StateBoxProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className }: StateBoxProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-12 text-center',
        className
      )}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F8FF] text-[#2563EB]">
        <Inbox className="h-6 w-6" />
      </div>
      <h3 className="text-base font-bold text-[#0B1F45]">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-slate-500">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ title, description, action, className }: StateBoxProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50/60 px-6 py-10 text-center',
        className
      )}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="text-base font-bold text-rose-900">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-rose-700">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function DemoBanner({
  label,
  message,
  className,
}: {
  label: string;
  message: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-start gap-2.5 rounded-xl border border-indigo-200 bg-indigo-50/80 px-4 py-2.5 text-xs text-indigo-900',
        className
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
      <p className="leading-relaxed">
        <span className="mr-1.5 rounded bg-indigo-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
          {label}
        </span>
        {message}
      </p>
    </div>
  );
}
