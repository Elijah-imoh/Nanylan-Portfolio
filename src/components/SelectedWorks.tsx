import { useState } from 'react';
import { projects, ProjectItem } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export function SelectedWorks() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="selected-works"
      aria-labelledby="selected-works-heading"
      className="py-24 md:py-32 border-t border-white/[0.08] bg-[#080809]"
    >
      <div className="w-full px-6 md:px-10 lg:px-[75px]">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-8 md:pb-12">
          <div className="lg:col-span-7">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#E5A93C] mb-4">
              {t.works.archiveLabel}
            </p>
            <h2
              id="selected-works-heading"
              className="font-display font-extrabold text-[clamp(2.25rem,4.5vw,4rem)] leading-[0.98] tracking-[-0.03em] text-[#F4F3EF]"
            >
              {t.works.heading}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-md lg:ml-auto">
              {t.works.subheading}
            </p>
          </div>
        </div>

        {/* 2-Column Project Cards Grid */}
        <div className="pt-14 md:pt-20 grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-16 lg:gap-y-20">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
