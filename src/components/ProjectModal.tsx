import { useEffect, useState } from 'react';
import { X, ExternalLink, Play, Image as ImageIcon } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import { MotionDesignArtwork } from './MotionDesignArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useLanguage();
  const [viewMode, setViewMode] = useState<'video' | 'still'>('video');

  useEffect(() => {
    if (!project) return;
    setViewMode(project.videoUrl ? 'video' : 'still');

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const localized = t.works.projects[project.id];
  const title = localized?.title ?? project.title;
  const category = localized?.category ?? project.category;
  const extendedDescription =
    localized?.extendedDescription ?? project.extendedDescription;
  const thumbnailAlt = localized?.thumbnailAlt ?? project.thumbnailAlt;
  const deliverables = localized?.deliverables ?? project.deliverables;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080809]/92 backdrop-blur-md p-4 md:p-8 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#111113] border border-white/12 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3 font-mono-tabular text-xs text-zinc-400">
            <span className="text-[#E5A93C] font-medium">
              {t.works.projectLabel} {project.number}
            </span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>{category}</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.works.closeModal}
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 text-zinc-300 hover:text-[#F4F3EF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Viewport */}
        <div className="relative aspect-video w-full bg-[#080809] border-b border-white/10 overflow-hidden">
          {viewMode === 'video' && project.videoUrl ? (
            <video
              key={project.id}
              controls
              autoPlay
              muted
              loop
              playsInline
              poster={project.thumbnailUrl || undefined}
              className="w-full h-full object-cover"
            >
              <source src={project.videoUrl} type="video/mp4" />
            </video>
          ) : project.thumbnailUrl ? (
            <img
              src={project.thumbnailUrl}
              alt={thumbnailAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <MotionDesignArtwork />
          )}
        </div>

        {/* Project Details & Controls */}
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-3">
            <h2
              id="project-modal-title"
              className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#F4F3EF]"
            >
              {title}
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-zinc-300">
              {extendedDescription}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-5 pt-6 lg:pt-0 border-t border-white/10 lg:border-t-0">
            <div className="space-y-2">
              <p className="font-mono-tabular text-xs uppercase tracking-wider text-zinc-500">
                {t.works.deliverablesLabel}
              </p>
              <ul className="space-y-1.5 text-sm text-zinc-300">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span aria-hidden="true" className="text-[#E5A93C]">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.videoUrl && (
                <button
                  type="button"
                  onClick={() => setViewMode(viewMode === 'video' ? 'still' : 'video')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wide border border-white/15 text-[#F4F3EF] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {viewMode === 'video' ? (
                    <>
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>{t.works.viewStill}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>{t.works.playReel}</span>
                    </>
                  )}
                </button>
              )}

              {project.externalLink && (
                <a
                  href={project.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wide bg-[#E5A93C] text-[#080809] hover:bg-[#f0ba59] transition-colors whitespace-nowrap"
                >
                  <span>{t.works.fullProject}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
