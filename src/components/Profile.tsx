import { useState } from 'react';
import { Download, Camera } from 'lucide-react';
import { resumeData } from '../data/resume';
import { siteConfig } from '../data/siteConfig';

export function Profile() {
  const [imageError, setImageError] = useState(false);
  const { profile, cv } = resumeData;

  return (
    <section
      aria-labelledby="profile-heading"
      className="pt-28 md:pt-36 pb-20 md:pb-28 border-b border-white/[0.08]"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Profile & Summary */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 animate-fade-slide-up">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-xs uppercase tracking-[0.16em] text-zinc-400">
                <span className="text-[#E5A93C]">{profile.sectionLabel}</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span>{siteConfig.brandName}</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span>{siteConfig.professionalTitle}</span>
              </div>

              <h1
                id="profile-heading"
                className="font-display font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.96] tracking-[-0.03em] text-[#F4F3EF]"
              >
                {profile.heading}
              </h1>

              <p className="text-base md:text-lg leading-[1.75] text-zinc-300 max-w-2xl">
                {profile.summary}
              </p>
            </div>

            {/* Experience Highlight & Prominent Download CV CTA */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-zinc-500">
                  Industry Tenure
                </p>
                <p className="font-display text-2xl md:text-3xl font-bold text-[#F4F3EF] mt-1">
                  {profile.experienceBadge}
                </p>
              </div>

              <a
                href={cv.fileUrl}
                download={cv.fileName}
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#E5A93C] text-[#080809] font-display text-xs md:text-sm font-bold tracking-[0.12em] uppercase hover:bg-[#f0ba59] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C]"
              >
                <Download aria-hidden="true" className="w-4 h-4" />
                <span>{cv.label}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <figure className="flex flex-col h-full">
              <div className="relative aspect-[3/4] lg:aspect-auto lg:flex-1 min-h-[380px] w-full overflow-hidden bg-[#111113] border border-white/10">
                {!imageError ? (
                  <img
                    src={profile.portraitUrl}
                    alt={profile.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-zinc-500 p-8">
                    <Camera className="w-8 h-8 text-[#E5A93C]/70" />
                    <span className="font-mono-tabular text-xs tracking-wide text-zinc-400">
                      {profile.portraitCaption}
                    </span>
                  </div>
                )}
              </div>

              <figcaption className="pt-3.5 flex flex-wrap items-center justify-between gap-2 font-mono-tabular text-xs text-zinc-400">
                <span>{profile.portraitCaption}</span>
                <span className="text-zinc-500">{profile.portraitMeta}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
