import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';

export function Showreel() {
  const [isMobile, setIsMobile] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const videoSrc = isMobile
    ? siteConfig.showreel.mobileVideoUrl
    : siteConfig.showreel.desktopVideoUrl;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#080809]" aria-hidden="true">
      {/* Poster image fallback with subtle cinematic motion */}
      <img
        src={siteConfig.showreel.posterUrl}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover animate-ken-burns opacity-90"
      />

      {/* Primary Showreel Video */}
      {!videoFailed && videoSrc && (
        <video
          key={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={siteConfig.showreel.posterUrl}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Measured cinematic contrast scrims for crisp WCAG AA+ legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-[#080809]/60 to-[#080809]/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080809]/85 via-[#080809]/45 to-transparent" />
    </div>
  );
}
