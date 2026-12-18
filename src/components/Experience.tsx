import { resumeData } from '../data/resume';

export function Experience() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="py-20 md:py-28 border-b border-white/[0.08]"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-4">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#E5A93C] mb-3">
              Chronology
            </p>
            <h2
              id="experience-heading"
              className="font-display font-bold text-3xl md:text-4xl tracking-tight text-[#F4F3EF]"
            >
              Work Experience.
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed mt-4 max-w-sm">
              Structured timeline ready for verified employment history. Update entries in{' '}
              <span className="font-mono-tabular text-zinc-300">src/data/resume.ts</span>.
            </p>
          </div>

          {/* Right Editorial Timeline List */}
          <div className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10">
            {resumeData.experience.map((entry) => (
              <article key={entry.id} className="py-8 md:py-10 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#F4F3EF]">
                      {entry.role}
                    </h3>
                    <p className="text-sm md:text-base text-[#E5A93C] mt-1">
                      {entry.organization}
                    </p>
                  </div>
                  <div className="font-mono-tabular text-xs text-zinc-400 flex items-center gap-2 shrink-0">
                    <span>{entry.period}</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span>{entry.location}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <h4 className="font-mono-tabular text-xs uppercase tracking-wider text-zinc-500">
                      Responsibilities
                    </h4>
                    <ul className="space-y-2 text-sm text-zinc-300 leading-relaxed">
                      {entry.responsibilities.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-zinc-500 mt-0.5">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-mono-tabular text-xs uppercase tracking-wider text-zinc-500">
                      Achievements
                    </h4>
                    <ul className="space-y-2 text-sm text-zinc-300 leading-relaxed">
                      {entry.achievements.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-[#E5A93C] mt-0.5">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
