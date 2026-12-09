import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Dropdown } from '@/components/ui/Dropdown';
import { useToast } from '@/contexts/ToastContext';
import { changeAppLanguage } from '@/i18n';
import type { LanguageCode } from '@/types';

const LANGUAGE_OPTIONS: { value: LanguageCode; label: string; description: string }[] = [
  { value: 'en', label: 'English', description: 'Default' },
  { value: 'hi', label: 'हिन्दी', description: 'Hindi' },
  { value: 'mr', label: 'मराठी', description: 'Marathi' },
];

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n, t } = useTranslation();
  const { showToast } = useToast();
  const current = (i18n.language as LanguageCode) || 'en';
  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.value === current) ?? LANGUAGE_OPTIONS[0];

  return (
    <Dropdown
      className={className}
      selectedValue={current}
      options={LANGUAGE_OPTIONS}
      triggerLabel={
        <>
          <Globe className="h-3.5 w-3.5 text-[#2563EB]" />
          <span>{currentOption.label}</span>
        </>
      }
      onSelect={(val) => {
        const next = val as LanguageCode;
        changeAppLanguage(next);
        const label =
          LANGUAGE_OPTIONS.find((opt) => opt.value === next)?.label ?? next;
        showToast(t('toast.languageChanged', { lang: label }), 'info');
      }}
    />
  );
}
