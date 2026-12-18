import { resumeData } from '../data/resume';

export function Competencies() {
  return (
    <section
      aria-labelledby="competencies-heading"
      className="py-20 md:py-28 border-b border-white/[0.08]"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 md:pb-16">
          <div className="lg:col-span-5">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#E5A93C] mb-3">
              Capabilities
            </p>
            <h2
              id="competencies-heading"
              className="font-display font-bold text-3xl md:text-4xl tracking-tight text-[#F4F3EF]"
            >
              Core Competencies.
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-sm md:text-base text-zinc-400 max-w-xl leading-relaxed">
              Nine multidisciplinary domains spanning cinema production, live master control operations, aerial cinematography, and digital audience growth.
            </p>
          </div>
        </div>

        {/* Editorial Numbered Grid (No generic skill pills or nested card boxes) */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-white/10">
          {resumeData.competencies.map((item) => (
            <li
              key={item.number}
              className="group py-7 md:py-8 md:pr-8 border-b border-white/10 flex flex-col justify-between gap-4 transition-colors duration-200 hover:bg-white/[0.015]"
            >
              <span className="font-mono-tabular text-3xl md:text-4xl font-medium text-zinc-600 group-hover:text-[#E5A93C] transition-colors duration-200">
                {item.number}.
              </span>
              <div className="space-y-1.5">
                <h3 className="font-display text-lg md:text-xl font-bold tracking-tight text-[#F4F3EF]">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.focus}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
