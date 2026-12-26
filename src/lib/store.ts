import { useEffect, useState } from 'react';
import {
  ARTICLES as DEFAULT_ARTICLES,
  IMPACT as DEFAULT_IMPACT,
  PROJECTS as DEFAULT_PROJECTS,
  type Article,
  type Impact,
  type Project,
} from './data';

export type NewsletterIssue = Article & {
  subtitle?: string;
  pullQuote?: string;
  takeaways?: string[];
  ctaLabel?: string;
  ctaUrl?: string;
  status: 'draft' | 'published';
  featured?: boolean;
  updatedAt?: string;
};

export type CMSData = {
  newsletter: NewsletterIssue[];
  projects: Project[];
  impact: Impact[];
};

// Bumped to v2 so browsers with old cached projects auto-reseed
const STORAGE_KEY = 'marys-haven-cms-v2';
const ADMIN_SESSION_KEY = 'marys-haven-admin-auth';
const ADMIN_PASSCODE = 'haven2026';

function seed(): CMSData {
  return {
    newsletter: DEFAULT_ARTICLES.map((a, i) => ({
      ...a,
      subtitle: a.excerpt,
      pullQuote: a.body[0]?.slice(0, 140) + '…',
      takeaways: [
        'Every child deserves dignity, safety and a hopeful future.',
        'Interventions must strengthen long-term capacity, not just immediate survival.',
        'Transparency and safeguarding sit at the centre of our work.',
      ],
      ctaLabel: 'Support Our Mission',
      ctaUrl: '/volunteer',
      status: 'published',
      featured: i === 0,
      updatedAt: new Date().toISOString(),
    })),
    projects: DEFAULT_PROJECTS,
    impact: DEFAULT_IMPACT,
  };
}

export function loadCMS(): CMSData {
  if (typeof window === 'undefined') return seed();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      // Clear the old v1 key so nothing stale lingers
      window.localStorage.removeItem('marys-haven-cms-v1');
      const s = seed();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
      return s;
    }

    const parsed = JSON.parse(raw) as CMSData;

    return {
      newsletter: parsed.newsletter ?? seed().newsletter,
      projects: parsed.projects ?? seed().projects,
      impact: parsed.impact ?? seed().impact,
    };
  } catch {
    return seed();
  }
}

export function saveCMS(data: CMSData) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new CustomEvent('cms-updated'));
}

export function resetCMS(): CMSData {
  const s = seed();
  saveCMS(s);
  return s;
}

export function exportCMS(): string {
  return JSON.stringify(loadCMS(), null, 2);
}

export function importCMS(json: string): CMSData {
  const parsed = JSON.parse(json) as CMSData;
  saveCMS(parsed);
  return parsed;
}

export function isAdminAuthed(): boolean {
  if (typeof window === 'undefined') return false;
  return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

export function loginAdmin(passcode: string): boolean {
  if (passcode === ADMIN_PASSCODE) {
    window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    return true;
  }
  return false;
}

export function logoutAdmin() {
  window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

export function useCMS() {
  const [data, setData] = useState<CMSData>(() => loadCMS());

  useEffect(() => {
    const refresh = () => setData(loadCMS());
    window.addEventListener('cms-updated', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('cms-updated', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return {
    data,
    update: (next: CMSData) => {
      saveCMS(next);
      setData(next);
    },
  };
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}