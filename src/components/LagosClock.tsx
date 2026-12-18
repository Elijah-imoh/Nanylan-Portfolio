import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface LagosClockProps {
  className?: string;
}

function formatLagosTime(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

export function LagosClock({ className = '' }: LagosClockProps) {
  const { t } = useLanguage();
  const [timeString, setTimeString] = useState(() => formatLagosTime(new Date()));

  useEffect(() => {
    const updateClock = () => {
      setTimeString(formatLagosTime(new Date()));
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      aria-label={`${t.clock.cityLabel} ${timeString} ${t.clock.timezoneAbbr}`}
      className={`inline-flex items-center h-9 gap-1.5 sm:gap-2 font-mono-tabular text-[11px] sm:text-xs leading-none text-zinc-300 whitespace-nowrap normal-case ${className}`}
    >
      <Clock aria-hidden="true" className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" />
      <span className="hidden lg:inline">{t.clock.cityLabel}</span>
      <span className="lg:hidden">Lagos</span>
      <span aria-hidden="true" className="text-zinc-600">·</span>
      <time dateTime={timeString} className="text-[#F4F3EF]">
        {timeString} {t.clock.timezoneAbbr}
      </time>
    </div>
  );
}
