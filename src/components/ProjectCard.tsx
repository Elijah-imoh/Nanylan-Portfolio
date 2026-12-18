import { useState } from 'react';
import { ArrowUpRight, Film } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import { MotionDesignArtwork } from './MotionDesignArtwork';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  const localized = t.works.projects[project.id];
  const title = localized?.title ?? project.title;
  const category = localized?.category ?? project.category;
  const description = localized?.description ?? project.description;
  const thumbnailAlt = localized?.thumbnailAlt ?? project.thumbnailAlt;

  const showImage = Boolean(project.thumbnailUrl) && !imageError;

  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C]"
      >
        {/* Thumbnail Frame (4:3 Cinema/Editorial Ratio, sharp minimal corners) */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111113] border border-white/10">
          {showImage ? (
            <img
              src={project.thumbnailUrl}
              alt={thumbnailAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          ) : project.customArtwork === 'motion-design' ? (
            <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
              <MotionDesignArtwork />
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141417] to-[#0b0b0d] text-zinc-500 p-6">
              <Film className="w-8 h-8 text-[#E5A93C]/70" />
              <span className="font-display text-sm tracking-wide text-zinc-300">
                {title}
              </span>
            </div>
          )}

          {/* Subtle vignette hover transition */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080809]/50 via-transparent to-transparent opacity-60 group-hover:opacity-25 transition-opacity duration-300"
          />
        </div>

        {/* Clean Unboxed Metadata & Editorial Title Block */}
        <div className="pt-5 space-y-2.5">
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-3">
            <span className="font-mono-tabular text-xs font-medium text-[#E5A93C]">
              {project.number}
            </span>
            <div className="flex items-center gap-2 font-mono-tabular text-xs text-zinc-400 truncate">
              <span className="truncate">{category}</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="shrink-0">{project.year}</span>
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-4 pt-1">
            <h3 className="font-display text-2xl md:text-[26px] font-bold tracking-tight text-[#F4F3EF] group-hover:text-[#E5A93C] transition-colors duration-200">
              {title}
            </h3>
            <ArrowUpRight
              aria-hidden="true"
              className="w-5 h-5 shrink-0 text-zinc-500 group-hover:text-[#E5A93C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
            />
          </div>

          <p className="text-sm md:text-[15px] leading-relaxed text-zinc-400 max-w-prose">
            {description}
          </p>
        </div>
      </button>
    </article>
  );
}
