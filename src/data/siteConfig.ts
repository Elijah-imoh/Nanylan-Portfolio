export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  brandName: string;
  professionalTitle: string;
  experienceLabel: string;
  locationLabel: string;
  heroHeadline: string;
  heroIntro: string;
  heroCtaLabel: string;
  rotatingTitles: string[];
  showreel: {
    desktopVideoUrl: string;
    mobileVideoUrl: string;
    posterUrl: string;
    caption: string;
  };
  contact: {
    email: string;
    phone: string;
    socialLinks: SocialLink[];
  };
  copyright: string;
}

export const siteConfig: SiteConfig = {
  brandName: 'NANYLAN',
  professionalTitle: 'Multimedia Specialist',
  experienceLabel: '8+ Years Experience',
  locationLabel: 'Film · Broadcast · Aerial · Digital',
  heroHeadline: 'MULTIMEDIA SPECIALIST.',
  heroIntro:
    'Creating compelling visual experiences through storytelling, technology and creativity.',
  heroCtaLabel: 'EXPLORE MY WORK',
  rotatingTitles: [
    'Media Specialist',
    'Video Editor',
    'Drone Pilot',
    'Broadcast Specialist',
    'Visual Storyteller',
    'Digital Content Creator',
  ],
  showreel: {
    desktopVideoUrl: '/videos/nanylan-showreel.mp4',
    mobileVideoUrl: '/videos/nanylan-showreel-mobile.mp4',
    posterUrl: '/src/assets/images/hero_showreel_poster_1797593861372.jpg',
    caption: 'Placeholder Showreel — Replace /public/videos/nanylan-showreel.mp4 with final reel',
  },
  contact: {
    email: 'longsnanlyan@gmail.com',
    phone: '+00 (000) 000-0000',
    socialLinks: [
      { label: 'YouTube', href: '#youtube-placeholder' },
      { label: 'Vimeo', href: '#vimeo-placeholder' },
      { label: 'Instagram', href: '#instagram-placeholder' },
      { label: 'LinkedIn', href: '#linkedin-placeholder' },
    ],
  },
  copyright: `© ${new Date().getFullYear()} NANYLAN. All rights reserved.`,
};
