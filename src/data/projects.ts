export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  extendedDescription: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  videoUrl: string;
  externalLink: string;
  deliverables: string[];
  /** Optional custom interactive artwork key when thumbnailUrl is left empty */
  customArtwork?: 'motion-design';
}

export const selectedWorksMeta = {
  heading: 'SELECTED WORKS.',
  subheading: 'A collection of creative projects, visual stories and experiences.',
};

/**
 * Central project data array.
 * Replace image URLs, video URLs, titles, categories, years, descriptions, and links here.
 * Layout requirement: Strictly 5 projects in a 2-column grid (Project 05 sits on the left column of row 3).
 */
export const projects: ProjectItem[] = [
  {
    id: 'video-production',
    number: '01',
    title: 'Video Production',
    category: 'Film & Video',
    year: '2025',
    description:
      'Placeholder project showcasing narrative cinematography, multi-camera directing, and color-graded editorial finishing.',
    extendedDescription:
      'Placeholder case study for end-to-end film and commercial video production. Covers pre-production storyboarding, cinema camera operation, lighting design, offline/online editing, and sound mixing. Replace this copy and attach your final project reel.',
    thumbnailUrl: '/src/assets/images/project_video_production_1797593859675.jpg',
    thumbnailAlt: 'Cinematographer operating a motorized cinema camera gimbal inside an architectural interior',
    videoUrl: '/videos/nanylan-showreel.mp4',
    externalLink: '',
    deliverables: ['Direction & Cinematography', '4K Offline & Online Edit', 'Color Grading'],
  },
  {
    id: 'live-broadcast',
    number: '02',
    title: 'Live Broadcast',
    category: 'Broadcasting & Streaming',
    year: '2025',
    description:
      'Placeholder project highlighting multi-camera live switching, master control room operations, and real-time broadcast streaming.',
    extendedDescription:
      'Placeholder case study representing multi-camera live television and digital broadcast operations. Includes signal routing, live vision mixing, lower-third graphics integration, and redundant low-latency streaming workflows.',
    thumbnailUrl: '/src/assets/images/project_live_broadcast_1797593859872.jpg',
    thumbnailAlt: 'Master control room and live broadcast switcher console surrounded by multi-view monitors',
    videoUrl: '/videos/nanylan-showreel.mp4',
    externalLink: '',
    deliverables: ['MCR Operations', 'Multi-Cam Switching', 'Live Stream Encoding'],
  },
  {
    id: 'aerial-perspectives',
    number: '03',
    title: 'Aerial Perspectives',
    category: 'Drone Cinematography',
    year: '2024',
    description:
      'Placeholder project featuring stabilized aerial cinematography, sweeping coastal flight paths, and high-altitude visual storytelling.',
    extendedDescription:
      'Placeholder case study for licensed drone piloting and aerial cinematography. Demonstrates precision flight choreography, natural golden-hour exposure control, and seamless integration of aerial plates into documentary narratives.',
    thumbnailUrl: '/src/assets/images/project_aerial_drone_1797593861832.jpg',
    thumbnailAlt: 'Aerial drone photograph of misty basalt sea cliffs at golden hour',
    videoUrl: '/videos/nanylan-showreel.mp4',
    externalLink: '',
    deliverables: ['Aerial Piloting', 'Flight Planning & Safety', 'RAW Aerial Grading'],
  },
  {
    id: 'digital-stories',
    number: '04',
    title: 'Digital Stories',
    category: 'Social Media & Content Creation',
    year: '2024',
    description:
      'Placeholder project built for multi-platform digital storytelling across YouTube, television promos, and high-retention social formats.',
    extendedDescription:
      'Placeholder case study for cross-platform digital content creation and audience optimization. Combines studio lighting, concise pacing, platform-native framing, and analytics-driven iteration to maximize watch time and reach.',
    thumbnailUrl: '/src/assets/images/project_digital_stories_1797593862200.jpg',
    thumbnailAlt: 'Minimalist content creation studio with mirrorless camera, softbox light, and grading console',
    videoUrl: '/videos/nanylan-showreel.mp4',
    externalLink: '',
    deliverables: ['Content Strategy', 'Multi-Aspect Delivery', 'Audience Analytics'],
  },
];
