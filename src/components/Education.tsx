import { Download, ArrowLeft } from 'lucide-react';
import { resumeData } from '../data/resume';

interface EducationProps {
  onViewWork: () => void;
}

export function Education({ onViewWork }: EducationProps) {
  return (
    <section aria-labelledby="education-heading" className="py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 lg:px-12 space-y-20 md:space-y-24">
        {/* Education & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#E5A93C] mb-3">
              Credentials
            </p>
            <h2
              id="education-heading"
              className="font-display font-bold text-3xl md:text-4xl tracking-tight text-[#F4F3EF]"
            >
              Education &amp; Certifications.
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10">
            {resumeData.education.map((edu) => (
              <article
                key={edu.id}
                className="py-7 md:py-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg md:text-xl font-bold text-[#F4F3EF]">
                    {edu.qualification}
                  </h3>
                  <p className="text-sm text-zinc-300">{edu.institution}</p>
                  <p className="text-sm text-zinc-500">{edu.details}</p>
                </div>
                <span className="font-mono-tabular text-xs text-[#E5A93C] shrink-0">
                  {edu.year}
                </span>
              </article>
            ))}
          </div>
        </div>

        {/* Software & Technical Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-16 border-t border-white/[0.08]">
          <div className="lg:col-span-4">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#E5A93C] mb-3">
              Toolkit
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-[#F4F3EF]">
              Software &amp; Technical Skills.
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed mt-4 max-w-sm">
              Placeholder software categories ready to be updated with your production stack.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 border-t border-white/10 pt-8 lg:border-t-0 lg:pt-0">
            {resumeData.software.map((group) => (
              <div key={group.discipline} className="space-y-3 pb-6 border-b border-white/10">
                <h3 className="font-display text-lg font-bold text-[#F4F3EF]">
                  {group.discipline}
                </h3>
                <ul className="space-y-1.5 text-sm text-zinc-400">
                  {group.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Resume Action Strip */}
        <div className="pt-12 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <button
            type="button"
            onClick={onViewWork}
            className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-300 hover:text-[#E5A93C] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft aria-hidden="true" className="w-4 h-4" />
            <span>Return to Selected Works</span>
          </button>

          <a
            href={resumeData.cv.fileUrl}
            download={resumeData.cv.fileName}
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#E5A93C] text-[#080809] font-display text-xs md:text-sm font-bold tracking-[0.12em] uppercase hover:bg-[#f0ba59] transition-colors whitespace-nowrap"
          >
            <Download aria-hidden="true" className="w-4 h-4" />
            <span>{resumeData.cv.label}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
