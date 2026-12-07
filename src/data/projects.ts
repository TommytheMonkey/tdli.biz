// Add a project here and tag posts with `project: <slug>` to group them.
export type Project = {
  slug: string;
  name: string;
  status: 'active' | 'planning' | 'paused' | 'done';
  blurb: string;
  section: 'lab' | 'life';
};

export const projects: Project[] = [
  {
    slug: 'starlab',
    name: 'Starlab Observatory',
    status: 'active',
    section: 'lab',
    blurb:
      'A home RF observatory: a stack of SDRs, an attic full of antennas, and a long-term plan for an AI agent that scans the spectrum and reports what it hears.',
  },
  {
    slug: 'astrophotography',
    name: 'Astrophotography',
    status: 'active',
    section: 'lab',
    blurb: 'Smart telescopes and deep-sky imaging, with a focus on nebulae.',
  },
  {
    slug: 'balloons',
    name: 'Balloon Launches',
    status: 'planning',
    section: 'lab',
    blurb: 'A pico balloon tracker and a near-space camera flight with a radio image downlink.',
  },
  {
    slug: 'drone',
    name: 'Aerial Photography',
    status: 'active',
    section: 'lab',
    blurb: 'Davidson from above, mostly at sunrise and sunset.',
  },
  {
    slug: 'family',
    name: 'Family Life',
    status: 'active',
    section: 'life',
    blurb: 'Home, family, and everything outside the lab.',
  },
];

export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);
