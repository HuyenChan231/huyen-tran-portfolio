export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface EducationItem {
  institution: string;
  logoPath: string;
  logoAlt: string;
  degree: string;
  gpa: string;
  period: string;
  location: string;
  note?: string;
}

export interface ExperienceItem {
  organization: string;
  logoPath: string;
  logoAlt: string;
  role: string;
  period: string;
  location: string;
  domains: string[];
  paragraphs: ExperienceParagraph[];
}

export interface BrandLogo {
  name: string;
  logoPath: string;
}

export interface ExperienceParagraph {
  text: string;
  brands?: BrandLogo[];
}

export interface ProjectStoryBeat {
  eyebrow: string;
  heading: string;
  text: string;
}

export interface ProjectPipelineStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  type: string;
  organization: string;
  title: string;
  subtitle: string;
  storyBeats: ProjectStoryBeat[];
  pipeline: ProjectPipelineStep[];
  highlights: ProjectHighlight[];
  brands?: BrandLogo[];
  focus: string;
  repoUrl: string;
  repoLabel: string;
}

export interface ResearchItem {
  type: string;
  institution: string;
  title: string;
  focus: string;
  summary: string;
}

export interface CommunityPhotoSlot {
  src?: string;
  alt: string;
  label: string;
  fileHint: string;
}

export interface CommunityItem {
  role: string;
  organization: string;
  summary?: string;
  photos: [CommunityPhotoSlot, CommunityPhotoSlot];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
}

export interface ReferenceItem {
  name: string;
  credential?: string;
  titles: string[];
  links: {
    label: string;
    href: string;
  }[];
}

export interface PortfolioData {
  name: string;
  discipline: string;
  tracks: string[];
  locationLine: string;
  avatarPath: string;
  cvPdfPath: string;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    linkedinDisplay: string;
    linkedinUrl: string;
    githubDisplay?: string;
    githubUrl?: string;
  };
  profile: string;
  metrics: MetricItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  research: ResearchItem[];
  education: EducationItem[];
  skills: {
    technical: string[];
    methods: string[];
  };
  certifications: CertificationItem[];
  communities: CommunityItem[];
  references: ReferenceItem[];
}
