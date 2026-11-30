
export interface CreativeProject {
  id: string;
  title: string;
  year: string;
  category: string;
  logline: string;
  description: string;
  boxes: string[];
  aspect: 'wide' | 'cinematic';
  palette: string;
  accentLabel?: string;
  videoUrl?: string;
  drivePreviewUrl?: string;
  thumbnailUrl?: string;
  mediaType?: 'video' | 'pdf';
}

export interface ExperienceItem {
  id: string;
  role: string;
  studio: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface LensFrame {
  id: string;
  title: string;
  location: string;
  camera: string;
  ratio: 'portrait' | 'landscape' | 'square';
  tone: string;
  imageUrl: string;
}

export interface ShortFilmItem {
  id: string;
  indexLabel: string;
  title: string;
  year: string;
  duration: string;
  logline: string;
  description: string;
  roles: string[];
  palette: string;
  videoUrl?: string;
  drivePreviewUrl?: string;
  thumbnailUrl?: string;
}

export interface PodcastData {
  eyebrow: string;
  title: string;
  episodeTitle: string;
  duration: string;
  year: string;
  description: string;
  topics: string[];
  audioUrl?: string;
  driveAudioPreviewUrl?: string;
  docxUrl?: string;
  driveDocxPreviewUrl?: string;
  docxLabel: string;
}

export interface GalleryFrame {
  id: string;
  title: string;
  location: string;
  camera: string;
  year: string;
  format: 'tall-portrait' | 'wide-cinematic' | 'small-square' | 'vertical-narrow' | 'large-feature';
  imageUrl: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Vrushali Modi',
    monogram: 'VM',
    role: 'Creative Director & Filmmaker',
    location: 'Mumbai / Remote Worldwide',
    email: 'vrushali.modi@example.studio',
    instagram: 'https://instagram.com',
    vimeo: 'https://vimeo.com',
    linkedin: 'https://linkedin.com',
    showreelVideoUrl:
      'https://www.dropbox.com/scl/fi/nj3kzwduqoipci06xlobn/intro.mp4?rlkey=bbfe0m2etut08pbyus6losl6k&raw=1',
  },
  disciplines: [
    'Motion designing',
    'Video editing',
    'Branding',
    'Creative direction',
    'Story teller',
  ],
  statement: {
    eyebrow: '01 / Vision',
    headline: 'Visual storytelling shaped by rhythm, restraint, and atmosphere.',
    body: 'I direct, edit, and design motion-led narratives for brands, artists, and commercial campaigns—turning abstract ideas into tactile, emotionally resonant cinema.',
  },
  projects: [
    {
      id: 'zaiko',
      title: 'Zaiko',
      year: '2025',
      category: 'Commercial Film & Brand Launch',
      logline: 'A tactile visual campaign built around kinetic product framing and rhythmic pacing.',
      description:
        'Directed and edited the flagship launch film for Zaiko, uniting live-action cinematography with bespoke motion typography to establish an unmistakable visual identity.',
      boxes: ['Filming', 'Creative direction', 'Editing', 'Motion designing'],
      aspect: 'wide',
      palette: 'from-stone-900 via-zinc-900 to-neutral-950',
      drivePreviewUrl: 'https://drive.google.com/file/d/1GeH3ZGYZmBUYyXb7mCiOW06bCVDmIChE/preview',
      thumbnailUrl: 'https://drive.google.com/thumbnail?id=1GeH3ZGYZmBUYyXb7mCiOW06bCVDmIChE&sz=w1600',
      mediaType: 'video',
    },
    {
      id: 'wall-e',
      title: 'Wall-E',
      year: '2025',
      category: 'Commercial Advertisement',
      logline: 'High-contrast narrative spot driven by sharp sound design and emotive pacing.',
      description:
        'Led end-to-end creative direction and script development, crafting a concise commercial story that balances human warmth with sleek architectural framing.',
      boxes: ['Creative direction', 'Editing', 'Advertisement scripting'],
      aspect: 'cinematic',
      palette: 'from-neutral-900 via-stone-950 to-black',
      drivePreviewUrl: 'https://drive.google.com/file/d/17bHsD0xCLWsG2Xf5_qD3yDnRGOrVm2xF/preview',
      thumbnailUrl: 'https://drive.google.com/thumbnail?id=17bHsD0xCLWsG2Xf5_qD3yDnRGOrVm2xF&sz=w1600',
      mediaType: 'video',
    },
    {
      id: 'khurja',
      title: 'Khurja',
      year: '2024',
      category: 'Commercial Advertisement',
      logline: 'An intimate study of craft, texture, and quiet human dedication.',
      description:
        'Minimalist commercial cut focused on natural soundscapes, unhurried rhythm, and atmospheric continuity.',
      boxes: ['Editing'],
      aspect: 'wide',
      palette: 'from-zinc-900 via-neutral-950 to-stone-950',
      drivePreviewUrl: 'https://drive.google.com/file/d/1V4JraHYYvvt4A3KgbXo810ONfnJPt5me/preview',
      thumbnailUrl: 'https://drive.google.com/thumbnail?id=1V4JraHYYvvt4A3KgbXo810ONfnJPt5me&sz=w1600',
      mediaType: 'video',
    },
    {
      id: 'fire',
      title: 'California Fires',
      year: '2024',
      category: 'Narrative Visual Piece',
      logline: 'Raw energy, chiaroscuro lighting, and visceral momentum.',
      description:
        'A dramatic visual essay exploring tension and transformation through stark light, evocative scripting, and tightly choreographed cuts.',
      boxes: ['Video editing', 'Storytelling', 'Scripting'],
      aspect: 'cinematic',
      palette: 'from-stone-900/90 via-red-950/25 to-black',
      accentLabel: 'Dramatic Cut',
      drivePreviewUrl: 'https://drive.google.com/file/d/1f3ZCen8oHd1X5LT3adDKZ1gSGt1tNrXG/preview',
      thumbnailUrl: 'https://drive.google.com/thumbnail?id=1f3ZCen8oHd1X5LT3adDKZ1gSGt1tNrXG&sz=w1600',
      mediaType: 'video',
    },
    {
      id: 'Fenius and Ferb',
      title: 'Fenius and Ferb',
      year: '2024',
      category: 'Motion & Identity Film',
      logline: 'Fluid spatial typography and minimalist visual rhythm.',
      description:
        'Designed a cohesive motion language and brand film anchored by clean geometry, restrained color grading, and seamless transitions.',
      boxes: ['Motion', 'Color', 'Direction'],
      aspect: 'wide',
      palette: 'from-zinc-900 via-slate-950 to-black',
      drivePreviewUrl: 'https://drive.google.com/file/d/1GNWVemC77RrEIUpXJ3dqtIqn7lR4C3p1/preview',
      thumbnailUrl: 'https://drive.google.com/thumbnail?id=1GNWVemC77RrEIUpXJ3dqtIqn7lR4C3p1&sz=w1600',
      mediaType: 'video',
    },
    {
      id: 'cid',
      title: 'CID',
      year: '2024',
      category: 'Investigative Visual Edit',
      logline: 'Suspense-driven pacing, sharp sound cues, and dramatic narrative tension.',
      description:
        'Edited a high-tension visual sequence built around rhythmic cuts, atmospheric audio layering, and crisp narrative momentum.',
      boxes: ['Video editing', 'Sound design', 'Pacing'],
      aspect: 'cinematic',
      palette: 'from-zinc-900 via-stone-950 to-black',
      drivePreviewUrl: 'https://drive.google.com/file/d/1HSLAm3vAsku8ENVkZrJ-s_hixh4WHu8I/preview',
      thumbnailUrl: 'https://drive.google.com/thumbnail?id=1HSLAm3vAsku8ENVkZrJ-s_hixh4WHu8I&sz=w1600',
      mediaType: 'video',
    },
    {
      id: 'brand-manual',
      title: 'Brand Manual',
      year: '2024',
      category: 'Brand Identity & Guidelines',
      logline: 'Comprehensive visual identity system, typography rules, and brand architecture.',
      description:
        'Crafted a complete brand manual defining logo usage, color systems, editorial typography, and visual tone across digital and print touchpoints.',
      boxes: ['Branding', 'Creative direction', 'Visual system'],
      aspect: 'wide',
      palette: 'from-stone-900 via-neutral-950 to-black',
      drivePreviewUrl: 'https://drive.google.com/file/d/19pu3_RuCu41mPOaD58buPOW8WHi9z5KJ/preview',
      thumbnailUrl: 'https://drive.google.com/thumbnail?id=19pu3_RuCu41mPOaD58buPOW8WHi9z5KJ&sz=w1600',
      mediaType: 'pdf',
    },
  ] as CreativeProject[],
  shortFilms: [
    {
      id: 'short-film-1',
      indexLabel: 'Film 01',
      title: 'Tadpaoge Tadpalo',
      year: '2025',
      duration: 'Media Laws & Ethics Educational Film',
      logline: 'A media laws and ethics educational film examining responsibility and narrative impact.',
      description:
        'Directed and edited as a media laws and ethics educational film—blending clear storytelling with purposeful pacing and visual restraint.',
      roles: ['Direction', 'Editing', 'Storytelling'],
      palette: 'from-stone-900 via-zinc-950 to-black',
      drivePreviewUrl: 'https://drive.google.com/file/d/1KwuiASvdtWHoQ2Nm3TP2Inocp-u95Lwh/preview',
      thumbnailUrl: 'https://drive.google.com/thumbnail?id=1KwuiASvdtWHoQ2Nm3TP2Inocp-u95Lwh&sz=w1600',
    },
    {
      id: 'short-film-2',
      indexLabel: 'Film 02',
      title: 'The Deepfake Scam',
      year: '2025',
      duration: 'Media Laws & Ethics Educational Film',
      logline: 'A media laws and ethics educational film exploring digital deception, identity, and modern truth.',
      description:
        'Crafted as a media laws and ethics educational film examining the real-world consequences of synthetic media and deepfakes.',
      roles: ['Direction', 'Cinematography', 'Editing'],
      palette: 'from-neutral-900 via-stone-950 to-black',
      drivePreviewUrl: 'https://drive.google.com/file/d/1dR_7sjCSj0YdPunsnF8AKgtC7YJH7Xnx/preview',
      thumbnailUrl: 'https://drive.google.com/thumbnail?id=1dR_7sjCSj0YdPunsnF8AKgtC7YJH7Xnx&sz=w1600',
    },
  ] as ShortFilmItem[],
  podcast: {
    eyebrow: 'Audio & Script',
    title: 'Audio Podcast',
    episodeTitle: 'Episode 01 — On Rhythm, Framing & Visual Storytelling',
    duration: '18:24',
    year: '2025',
    description:
      'A candid audio conversation unpacking creative direction, narrative pacing in the edit suite, and building emotional tension through sound.',
    topics: ['Creative Direction', 'Editing Rhythm', 'Soundscape', 'Storytelling'],
    audioUrl: '',
    driveAudioPreviewUrl: 'https://drive.google.com/file/d/1fNvOvJqb0AOo4Q_0OTScUiKlboEef3vQ/preview',
    docxUrl: 'https://docs.google.com/document/d/1ngMC-BPi-Z1ONu3NmGNy1oCQF5aqxCMO/export?format=docx',
    driveDocxPreviewUrl: 'https://docs.google.com/document/d/1ngMC-BPi-Z1ONu3NmGNy1oCQF5aqxCMO/preview',
    docxLabel: 'Episode Script & Notes (.docx)',
  } as PodcastData,
  lens: [
    {
      id: 'lens-1',
      title: 'Monsoon Silence',
      location: 'Mumbai, IN',
      camera: '35mm · f/1.4',
      ratio: 'portrait',
      tone: 'from-zinc-800/60 via-stone-900 to-black',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'lens-2',
      title: 'Last Light at Bandra',
      location: 'Coastline, IN',
      camera: '50mm · f/2.0',
      ratio: 'landscape',
      tone: 'from-amber-950/30 via-stone-900 to-black',
      imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=80',
    },
    {
      id: 'lens-3',
      title: 'Concrete & Shadow',
      location: 'Jaipur, IN',
      camera: '24mm · f/2.8',
      ratio: 'square',
      tone: 'from-neutral-800/50 via-zinc-950 to-black',
      imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'lens-4',
      title: 'After the Set',
      location: 'Studio 04',
      camera: '85mm · f/1.8',
      ratio: 'portrait',
      tone: 'from-stone-800/50 via-neutral-950 to-black',
      imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'lens-5',
      title: 'Night Transit',
      location: 'Delhi, IN',
      camera: '35mm · f/1.4',
      ratio: 'landscape',
      tone: 'from-slate-900/60 via-zinc-950 to-black',
      imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1100&q=80',
    },
    {
      id: 'lens-6',
      title: 'Kiln Smoke',
      location: 'Khurja, IN',
      camera: '50mm · f/1.8',
      ratio: 'square',
      tone: 'from-stone-900/70 via-neutral-950 to-black',
      imageUrl: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=900&q=80',
    },
  ] as LensFrame[],
  galleryFrames: [
    {
      id: 'gal-1',
      title: 'Solitude in Noir',
      location: 'Mumbai, IN',
      camera: '35mm · f/1.4',
      year: '2025',
      format: 'tall-portrait',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'gal-2',
      title: 'Horizon Drift',
      location: 'Konkan Coast',
      camera: '50mm · f/2.0',
      year: '2025',
      format: 'wide-cinematic',
      imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'gal-3',
      title: 'Brutalist Stillness',
      location: 'Chandigarh',
      camera: '24mm · f/2.8',
      year: '2024',
      format: 'small-square',
      imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'gal-4',
      title: 'Midnight Frame',
      location: 'Studio 04',
      camera: '85mm · f/1.4',
      year: '2025',
      format: 'vertical-narrow',
      imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'gal-5',
      title: 'Alpine Dusk',
      location: 'Himachal, IN',
      camera: '35mm · f/1.8',
      year: '2024',
      format: 'large-feature',
      imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'gal-6',
      title: 'Ember Study',
      location: 'Khurja, IN',
      camera: '50mm · f/1.4',
      year: '2024',
      format: 'tall-portrait',
      imageUrl: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'gal-7',
      title: 'Wet Asphalt',
      location: 'South Mumbai',
      camera: '35mm · f/1.4',
      year: '2025',
      format: 'small-square',
      imageUrl: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'gal-8',
      title: 'Silhouette in Mist',
      location: 'Matheran, IN',
      camera: '85mm · f/2.0',
      year: '2024',
      format: 'vertical-narrow',
      imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'gal-9',
      title: 'Golden Quietude',
      location: 'Jodhpur, IN',
      camera: '50mm · f/2.8',
      year: '2023',
      format: 'wide-cinematic',
      imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'gal-10',
      title: 'Tungsten Portrait',
      location: 'Backstage',
      camera: '50mm · f/1.2',
      year: '2025',
      format: 'large-feature',
      imageUrl: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=1000&q=80',
    },
  ] as GalleryFrame[],
  experience: [
    {
      id: 'exp-1',
      role: 'Lead Creative Director & Editor',
      studio: 'Atelier Noir Studio',
      location: 'Mumbai',
      period: '2024 — Present',
      highlights: [
        'Directing commercial brand films, launch trailers, and motion identity systems for consumer and luxury labels.',
        'Overseeing end-to-end narrative scripting, on-set visual direction, offline/online editing, and final color.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Senior Video Editor & Motion Designer',
      studio: 'Framehouse Collective',
      location: 'Remote',
      period: '2022 — 2024',
      highlights: [
        'Edited 30+ commercial spots, music visuals, and documentary shorts with high-retention narrative pacing.',
        'Built modular motion design toolkits and title systems for multi-platform brand campaigns.',
      ],
    },
    {
      id: 'exp-3',
      role: 'Visual Storyteller & Freelance Filmmaker',
      studio: 'Independent',
      location: 'India',
      period: '2020 — 2022',
      highlights: [
        'Produced, shot, and edited short-form documentaries and brand stories from concept to final master.',
      ],
    },
  ] as ExperienceItem[],
};
