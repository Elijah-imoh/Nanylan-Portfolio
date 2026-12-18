export interface Competency {
  number: string;
  title: string;
  focus: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
  achievements: string[];
  isPlaceholder: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  year: string;
  details: string;
  isPlaceholder: boolean;
}

export interface SoftwareGroup {
  discipline: string;
  tools: string[];
  isPlaceholder: boolean;
}

export const resumeData = {
  profile: {
    sectionLabel: 'ABOUT / PROFILE',
    heading: 'Behind the Lens.',
    experienceBadge: '8+ Years Experience',
    summary:
      'Creative and detail-oriented Multimedia Specialist with over 8 years of experience in video production, live broadcasting, Drone Piloting, social media management, and digital content creation. Skilled in delivering high-quality visual storytelling across platforms including TV, YouTube, and social media. Adept at managing live productions, editing visuals, designing graphics, and optimizing online content to enhance engagement and reach.',
    portraitUrl: '/src/assets/images/resume_portrait_director_1797593862883.jpg',
    portraitAlt: 'Editorial black-and-white portrait of Multimedia Specialist beside a cinema camera',
    portraitCaption: 'NANYLAN — Multimedia Specialist · Portrait Placeholder',
    portraitMeta: '8+ Years · TV, YouTube & Digital Production',
  },
  cv: {
    label: 'DOWNLOAD CV',
    fileUrl: '/nanylan-samuel-longs-cv.pdf',
    fileName: 'NANYLAN SAMUEL LONGS CV.pdf',
  },
  competencies: [
    {
      number: '01',
      title: 'Video Editing & Post-Production',
      focus: 'Narrative assembly, color grading, sound finishing, multi-format delivery',
    },
    {
      number: '02',
      title: 'Live Broadcasting & Streaming',
      focus: 'Multi-camera vision mixing, live event switching, broadcast stream encoding',
    },
    {
      number: '03',
      title: 'Drone Piloting',
      focus: 'Aerial cinematography, flight route planning, stabilized gimbal framing',
    },
    {
      number: '04',
      title: 'Graphics Design & Motion Graphics',
      focus: 'Broadcast lower-thirds, kinetic title sequences, brand visual assets',
    },
    {
      number: '05',
      title: 'Social Media Management',
      focus: 'Platform editorial calendars, audience growth, cross-channel publishing',
    },
    {
      number: '06',
      title: 'Cinematography & Photography',
      focus: 'Camera operation, studio & location lighting, editorial visual composition',
    },
    {
      number: '07',
      title: 'Data & Performance Analysis',
      focus: 'Retention tracking, campaign analytics, content optimization reporting',
    },
    {
      number: '08',
      title: 'Technical Operations & MCR',
      focus: 'Master control room monitoring, signal routing, broadcast reliability',
    },
    {
      number: '09',
      title: 'Audio/Visual Production Management',
      focus: 'Crew coordination, equipment logistics, end-to-end shoot execution',
    },
  ] as Competency[],
  experience: [
    {
      id: 'exp-1',
      organization: '[Company / Organization Name — Placeholder]',
      role: '[Job Title — e.g., Senior Multimedia Specialist]',
      period: '[Start Year – Present]',
      location: '[City / Region Placeholder]',
      responsibilities: [
        '[Responsibility Placeholder — Replace with verified video production, live broadcast, or editorial leadership duties.]',
        '[Responsibility Placeholder — Replace with verified cross-platform publishing or technical MCR operations.]',
      ],
      achievements: [
        '[Achievement Placeholder — Replace with verified production milestones or audience reach results.]',
      ],
      isPlaceholder: true,
    },
    {
      id: 'exp-2',
      organization: '[Previous Organization / Broadcaster — Placeholder]',
      role: '[Job Title — e.g., Video Editor & Broadcast Producer]',
      period: '[Start Year – End Year]',
      location: '[City / Region Placeholder]',
      responsibilities: [
        '[Responsibility Placeholder — Replace with verified editing, drone piloting, or studio cinematography duties.]',
        '[Responsibility Placeholder — Replace with verified motion graphics or social content management duties.]',
      ],
      achievements: [
        '[Achievement Placeholder — Replace with verified broadcast deliverables or campaign outcomes.]',
      ],
      isPlaceholder: true,
    },
    {
      id: 'exp-3',
      organization: '[Early Career / Independent Production — Placeholder]',
      role: '[Job Title — e.g., Multimedia Producer / Camera Operator]',
      period: '[Start Year – End Year]',
      location: '[City / Region Placeholder]',
      responsibilities: [
        '[Responsibility Placeholder — Replace with verified field production and post-production responsibilities.]',
      ],
      achievements: [
        '[Achievement Placeholder — Replace with verified project credits or operational improvements.]',
      ],
      isPlaceholder: true,
    },
  ] as ExperienceItem[],
  education: [
    {
      id: 'edu-1',
      institution: '[University / Institution Name — Placeholder]',
      qualification: '[Degree or Diploma Qualification — Placeholder]',
      year: '[Year]',
      details: '[Field of Study / Honors — Replace with verified academic qualification]',
      isPlaceholder: true,
    },
    {
      id: 'cert-1',
      institution: '[Aviation / Broadcast Authority — Placeholder]',
      qualification: '[Drone Piloting License / Professional Certification — Placeholder]',
      year: '[Year]',
      details: '[Certification ID or Scope — Replace with verified license or technical certification]',
      isPlaceholder: true,
    },
  ] as EducationItem[],
  software: [
    {
      discipline: 'Video Editing & Color',
      tools: ['[NLE Software Placeholder 1]', '[Color Grading Suite Placeholder 2]', '[Audio Finishing Tool Placeholder 3]'],
      isPlaceholder: true,
    },
    {
      discipline: 'Graphics & Motion',
      tools: ['[Motion Graphics Tool Placeholder 1]', '[Vector & Layout Tool Placeholder 2]', '[Photo Retouching Tool Placeholder 3]'],
      isPlaceholder: true,
    },
    {
      discipline: 'Broadcast & Streaming',
      tools: ['[Vision Mixing / Switcher Placeholder 1]', '[Streaming Encoder Placeholder 2]', '[MCR Monitoring Tool Placeholder 3]'],
      isPlaceholder: true,
    },
    {
      discipline: 'Aerial & Analytics',
      tools: ['[Flight Telemetry & Mapping Placeholder 1]', '[Channel Analytics Suite Placeholder 2]'],
      isPlaceholder: true,
    },
  ] as SoftwareGroup[],
};
