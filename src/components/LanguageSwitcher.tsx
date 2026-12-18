import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';

interface LanguageSwitcherProps {
  className?: string;
}

const languageOptions: Language[] = ['en', 'fr', 'es'];

export function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center h-9 gap-0.5 px-1 border border-white/15 bg-[#111113]/85 backdrop-blur-sm normal-case ${className}`}
    >
      <Globe aria-hidden="true" className="w-3.5 h-3.5 text-zinc-400 mx-1.5 shrink-0" />
      {languageOptions.map((code) => {
        const isActive = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            aria-pressed={isActive}
            className={`inline-flex items-center justify-center h-7 px-2.5 text-[11px] leading-none font-mono-tabular tracking-wide transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C] ${
              isActive
                ? 'bg-[#E5A93C] text-[#080809] font-medium'
                : 'text-zinc-300 hover:text-[#F4F3EF]'
            }`}
          >
            {t.languageNames[code]}
          </button>
        );
      })}
    </div>
  );
}
