export type ThemeMode = 'light' | 'dark';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export const THEME_STORAGE_KEY = 'portfolio-theme';

export function safeGetTheme(storage?: StorageLike | null): ThemeMode {
  try {
    const value = storage?.getItem(THEME_STORAGE_KEY);
    return value === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function safeSetTheme(theme: ThemeMode, storage?: StorageLike | null): boolean {
  try {
    storage?.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

export function getInitials(fullName: string): string {
  const cleaned = fullName
    .trim()
    .split(/\s+/)
    .map((part) => part.replace(/[^a-zA-Z0-9]/g, ''))
    .filter(Boolean);

  if (cleaned.length === 0) {
    return '';
  }

  return cleaned
    .slice(0, 3)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function hasValidExternalLink(url?: string): boolean {
  if (!url) {
    return false;
  }
  const trimmed = url.trim();
  if (!trimmed) {
    return false;
  }
  return trimmed.startsWith('https://') || trimmed.startsWith('http://');
}

export interface SectionPosition {
  id: string;
  top: number;
}

export function computeActiveSectionId(
  sections: SectionPosition[],
  scrollY: number,
  offset = 120
): string {
  if (sections.length === 0) {
    return '';
  }

  const target = scrollY + offset;
  let active = sections[0].id;

  for (const section of sections) {
    if (section.top <= target) {
      active = section.id;
    }
  }

  return active;
}

export function computeRevealDelay(index: number, stepMs = 60, maxMs = 240): number {
  if (!Number.isFinite(index) || index <= 0) {
    return 0;
  }
  return Math.min(Math.floor(index) * stepMs, maxMs);
}

export function isValidPdfBytes(bytes: Uint8Array): boolean {
  if (bytes.byteLength < 5) {
    return false;
  }
  return (
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46 && // F
    bytes[4] === 0x2d // -
  );
}

export function normalizePdfFilename(name: string, fallback = 'CV.pdf'): string {
  const cleaned = name.trim().replace(/[\\/:*?"<>|]+/g, '_');
  if (!cleaned) {
    return fallback;
  }
  return cleaned.toLowerCase().endsWith('.pdf') ? cleaned : `${cleaned}.pdf`;
}

export function shouldShowBackToTop(scrollY: number, threshold = 360): boolean {
  return Number.isFinite(scrollY) && scrollY > threshold;
}

export function isValidPortfolioPath(pathname: string): boolean {
  const cleaned = pathname.trim();
  if (!cleaned || cleaned === '/') {
    return true;
  }
  const withoutTrailing = cleaned.replace(/\/+$/, '');
  return withoutTrailing === '' || withoutTrailing === '/index.html';
}

export interface ExperienceRoleLike {
  title: string;
  period: string;
  current?: boolean;
}

export interface CompanyExperienceLike {
  company: string;
  roles: ExperienceRoleLike[];
}

export interface CurrentWorkSummary {
  primaryTitle: string;
  primaryCompany: string;
  secondaryLabel: string | null;
  totalCurrent: number;
}

export function getCurrentWorkSummary(
  experience: CompanyExperienceLike[]
): CurrentWorkSummary | null {
  const active: Array<{ title: string; company: string }> = [];

  for (const group of experience) {
    const company = group.company.trim();
    if (!company) continue;
    for (const role of group.roles) {
      const title = role.title.trim();
      if (!title) continue;
      const isCurrent =
        typeof role.current === 'boolean'
          ? role.current
          : /\bpresent\b/i.test(role.period);
      if (isCurrent) {
        active.push({ title, company });
      }
    }
  }

  if (active.length === 0) {
    return null;
  }

  const [primary, ...rest] = active;
  let secondaryLabel: string | null = null;

  if (rest.length === 1) {
    secondaryLabel =
      rest[0].company !== primary.company
        ? `Also at ${rest[0].company}`
        : '+1 more role';
  } else if (rest.length > 1) {
    secondaryLabel = `+${rest.length} more roles`;
  }

  return {
    primaryTitle: primary.title,
    primaryCompany: primary.company,
    secondaryLabel,
    totalCurrent: active.length,
  };
}

export function isNavbarScrolled(scrollY: number, threshold = 8): boolean {
  return Number.isFinite(scrollY) && scrollY > threshold;
}




