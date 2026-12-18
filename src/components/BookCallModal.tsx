import { useState, useEffect, FormEvent } from 'react';
import { X, Check, Copy, Mail, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

interface BookCallModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookCallModal({ open, onClose }: BookCallModalProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [disciplineIndex, setDisciplineIndex] = useState(0);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const disciplines = t.bookModal.disciplines;
  const selectedDiscipline = disciplines[disciplineIndex] ?? disciplines[0] ?? '';

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-call-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080809]/92 backdrop-blur-md p-4 md:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#111113] border border-white/12 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[#E5A93C]">
            {t.bookModal.kicker}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.bookModal.closeLabel}
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 text-zinc-400 hover:text-[#F4F3EF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div>
            <h2
              id="book-call-title"
              className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#F4F3EF]"
            >
              {t.bookModal.title}
            </h2>
            <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">
              {t.bookModal.subtitle}
            </p>
          </div>

          {submitted ? (
            <div className="py-8 px-6 border border-white/10 bg-[#080809] space-y-4">
              <div className="inline-flex items-center gap-2 text-[#E5A93C] font-mono-tabular text-xs uppercase tracking-wider">
                <Check className="w-4 h-4" />
                <span>{t.bookModal.requestPrepared}</span>
              </div>
              <p className="text-sm text-zinc-200 leading-relaxed">
                {t.bookModal.thankYouPrefix}
                {name ? `, ${name}` : ''}. {t.bookModal.thankYouMid}{' '}
                <span className="text-[#F4F3EF] font-medium">{selectedDiscipline}</span>
                {preferredDate ? ` (${preferredDate})` : ''} {t.bookModal.thankYouSuffix}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                    `${selectedDiscipline} — ${name || 'New Inquiry'}`
                  )}&body=${encodeURIComponent(
                    `${t.bookModal.nameLabel}: ${name}\n${t.bookModal.emailLabel}: ${email}\n${t.bookModal.focusLabel}: ${selectedDiscipline}\n${t.bookModal.dateLabel}: ${preferredDate || '-'}\n\n${t.bookModal.briefLabel}:\n${notes}`
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E5A93C] text-[#080809] font-display text-xs font-bold tracking-[0.1em] uppercase hover:bg-[#f0ba59] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{t.bookModal.openEmailDraft}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 border border-white/15 text-xs font-medium text-zinc-300 hover:text-[#F4F3EF] transition-colors cursor-pointer"
                >
                  {t.bookModal.done}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="font-mono-tabular text-xs text-zinc-400">
                    {t.bookModal.nameLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.bookModal.namePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#080809] border border-white/12 text-sm text-[#F4F3EF] placeholder:text-zinc-600 focus:outline-none focus:border-[#E5A93C]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="font-mono-tabular text-xs text-zinc-400">
                    {t.bookModal.emailLabel}
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.bookModal.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#080809] border border-white/12 text-sm text-[#F4F3EF] placeholder:text-zinc-600 focus:outline-none focus:border-[#E5A93C]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="font-mono-tabular text-xs text-zinc-400">
                    {t.bookModal.focusLabel}
                  </span>
                  <select
                    value={disciplineIndex}
                    onChange={(e) => setDisciplineIndex(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-[#080809] border border-white/12 text-sm text-[#F4F3EF] focus:outline-none focus:border-[#E5A93C]"
                  >
                    {disciplines.map((item, idx) => (
                      <option key={idx} value={idx}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="font-mono-tabular text-xs text-zinc-400">
                    {t.bookModal.dateLabel}
                  </span>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#080809] border border-white/12 text-sm text-[#F4F3EF] focus:outline-none focus:border-[#E5A93C] [color-scheme:dark]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="font-mono-tabular text-xs text-zinc-400">
                  {t.bookModal.briefLabel}
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.bookModal.briefPlaceholder}
                  className="w-full px-3.5 py-2.5 bg-[#080809] border border-white/12 text-sm text-[#F4F3EF] placeholder:text-zinc-600 focus:outline-none focus:border-[#E5A93C] resize-none"
                />
              </label>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#E5A93C] text-[#080809] font-display text-xs font-bold tracking-[0.12em] uppercase hover:bg-[#f0ba59] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.bookModal.submitCta}
                </button>

                <div className="flex items-center gap-4 text-xs font-mono-tabular text-zinc-400">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 hover:text-[#E5A93C] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E5A93C]" />
                        <span className="text-[#E5A93C]">{t.bookModal.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.bookModal.copyEmail}</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#E5A93C] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{t.bookModal.call}</span>
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
