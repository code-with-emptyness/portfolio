export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'Web App' | 'Website' | 'Full-Stack' | 'E-commerce';
  description: string;
  overview: string;
  problem: string;
  approach: string;
  features: string[];
  technologies: string[];
  coverImage: string;
  images: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  year: string;
  status: 'completed' | 'in-progress' | 'concept';
}

export interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools & Design';
  icon: string;
  logo?: string | null;
  color: string;
  starred?: boolean;
}

export interface Service {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface SiteProfileData {
  name_monogram: string;
  name: string;
  tagline: string;
  bio: string;
  short_tagline: string;
  role: string;
  is_available: boolean;
  availibility: string;
  location: string;
  technologies: string[];
  logo: string | null;
  dev_email: string;
  dev_whatsapp: string;
  dev_whatsapp_link: string;
  dev_github_link: string;
  dev_linkedin_link: string;
  about_title: string;
  about_description: string;
  about_image: string | null;
  about_quote: string;
  about_pills: string[];
  about_stats: { value: string; label: string }[];
}

export interface ProcessStepData {
  num: string;
  title: string;
  desc: string;
}

export interface ContactProjectTypeOption {
  value: string;
  label: string;
}

export interface PortfolioOverviewData {
  profile: SiteProfileData | null;
  skills: Skill[];
  services: Service[];
  process: ProcessStepData[];
  featuredProjects: Project[];
  contactProjectTypes: ContactProjectTypeOption[];
}

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapProject(raw: any): Project {
  return {
    id: String(raw.id),
    slug: raw.slug,
    title: raw.project_name,
    subtitle: raw.mini_bio || '',
    category: raw.project_category,
    description: raw.project_description || '',
    overview: raw.overview || '',
    problem: raw.problem || '',
    approach: raw.approach || '',
    features: Array.isArray(raw.features) ? raw.features : [],
    technologies:
      Array.isArray(raw.project_technologies) && raw.project_technologies.length > 0
        ? raw.project_technologies
        : Array.isArray(raw.project_tags)
          ? raw.project_tags
          : [],
    coverImage: raw.project_image || raw.project_image_url || '',
    images: Array.isArray(raw.screenshots)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ? raw.screenshots.map((s: any) => s.image || s.image_url).filter(Boolean)
      : [],
    liveUrl: raw.project_url || null,
    githubUrl: raw.github_repo || null,
    featured: Boolean(raw.is_featured),
    year: raw.project_year || '',
    status: raw.status || 'completed',
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapSkill(raw: any): Skill {
  return {
    id: String(raw.id),
    name: raw.skill_name,
    category: raw.skill_category,
    icon: raw.icon || '',
    logo: raw.skill_logo || null,
    color: raw.color || '#C9F36B',
    starred: Boolean(raw.is_featured),
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapService(raw: any): Service {
  return {
    number: String(raw.service_no).padStart(2, '0'),
    title: raw.service_name,
    description: raw.service_description,
    tags: Array.isArray(raw.service_tags) ? raw.service_tags : [],
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapProcessStep(raw: any): ProcessStepData {
  return {
    num: String(raw.step_no).padStart(2, '0'),
    title: raw.step_name,
    desc: raw.step_description,
  };
}

export async function fetchPortfolioOverview(): Promise<PortfolioOverviewData> {
  const res = await fetch(`${API_BASE_URL}/portfolio/`);
  if (!res.ok) throw new Error(`Portfolio request failed (${res.status})`);
  const data = await res.json();
  return {
    profile: data.profile ?? null,
    skills: Array.isArray(data.skills) ? data.skills.map(mapSkill) : [],
    services: Array.isArray(data.services) ? data.services.map(mapService) : [],
    process: Array.isArray(data.process) ? data.process.map(mapProcessStep) : [],
    featuredProjects: Array.isArray(data.featured_projects)
      ? data.featured_projects.map(mapProject)
      : [],
    contactProjectTypes: Array.isArray(data.contact_project_types)
      ? data.contact_project_types
      : [],
  };
}

export async function fetchProjects(category?: string): Promise<Project[]> {
  const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
  const res = await fetch(`${API_BASE_URL}/projects/${query}`);
  if (!res.ok) throw new Error(`Projects request failed (${res.status})`);
  const data = await res.json();
  return Array.isArray(data) ? data.map(mapProject) : [];
}

export async function fetchProjectBySlug(slug: string): Promise<Project> {
  const res = await fetch(`${API_BASE_URL}/projects/${encodeURIComponent(slug)}/`);
  if (!res.ok) throw new Error(`Project not found (${res.status})`);
  const data = await res.json();
  return mapProject(data);
}

export async function submitContact(payload: {
  sender_name: string;
  sender_email: string;
  project_type: string;
  sender_message: string;
}) {
  const res = await fetch(`${API_BASE_URL}/contact/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(typeof data === 'object' ? JSON.stringify(data) : `Failed (${res.status})`);
  }
  return data;
}
