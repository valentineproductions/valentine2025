import { getJobPostingBySlug, getTeamMemberBySlug } from '../../../sanity/schemas/sanity-utils';
import { canonicalDirectorSlug } from './directorSlugs';

export const SITE_URL = 'https://valentine.global';

export const SHARE_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 1200,
  alt: 'Valentine',
  type: 'image/png',
};

export const HOME_TITLE = 'Valentine Global | Production Company';
export const HOME_DESCRIPTION =
  'Valentine is a production company. Commercials, branded content, and campaign work across sports, fashion, lifestyle, beauty, and performance.';

export const WORK_TITLE = 'Work | Valentine Global';
export const WORK_DESCRIPTION = 'We partner with leading brands to create work that connects.';

export const DIRECTORS_TITLE = 'Directors | Valentine Global';
export const DIRECTORS_DESCRIPTION =
  'We have a curated roster of directors, photographers, editors, and visual artists. Each selected for their creative vision, technical craft, and ability to work in sync with our team.';

export const INFORMATION_TITLE = 'Information | Valentine Global';
export const INFORMATION_DESCRIPTION =
  'Commercials, branded content, and campaign work across sports, fashion, lifestyle, beauty, and performance. Based in Los Angeles, operating globally.';

export const CAREERS_TITLE = 'Careers | Valentine Global';
export const CAREERS_DESCRIPTION =
  'To apply to a role or learn more about careers at Valentine, please email info@valentine.global';

export function absoluteUrl(path) {
  if (!path || path === '/') return `${SITE_URL}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function pageMetadata({ title, description, path }) {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Valentine Global',
      locale: 'en_US',
      type: 'website',
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}

export function textFromBlocks(blocks) {
  if (typeof blocks === 'string') return blocks.replace(/\s+/g, ' ').trim();
  if (!Array.isArray(blocks)) return '';
  return blocks
    .map((block) =>
      Array.isArray(block?.children)
        ? block.children.map((child) => child?.text || '').join('')
        : ''
    )
    .map((line) => line.trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function firstParagraph(text) {
  const clean = String(text || '').replace(/\r/g, '').trim();
  if (!clean) return '';
  const paragraph =
    clean
      .split(/\n\s*\n/)
      .map((part) => part.replace(/\s+/g, ' ').trim())
      .filter(Boolean)[0] || '';
  if (paragraph.length <= 320) return paragraph;
  const sentence = paragraph.split(/(?<=\.)\s/)[0];
  return sentence || paragraph.slice(0, 300);
}

export async function directorPageMetadata(slug) {
  const member = await getTeamMemberBySlug(slug);
  const canonical = canonicalDirectorSlug(member?.slug || slug);
  const name = member?.fullName?.trim() || 'Director';
  const bio = textFromBlocks(member?.bio);
  return pageMetadata({
    title: `${name} | Valentine Global`,
    description: bio || DIRECTORS_DESCRIPTION,
    path: `/directors/${canonical}`,
  });
}

export async function projectPageMetadata(slug, projectSlug) {
  const member = await getTeamMemberBySlug(slug);
  const canonical = canonicalDirectorSlug(member?.slug || slug);
  const name = member?.fullName?.trim() || 'Director';
  const project = member?.profileProjects?.find(
    (item) => String(item?.slug || '').toLowerCase() === String(projectSlug || '').toLowerCase()
  );
  const projectName = project?.name?.trim() || 'Project';
  const bio = textFromBlocks(member?.bio);
  return pageMetadata({
    title: `${projectName} | ${name} | Valentine Global`,
    description: bio || DIRECTORS_DESCRIPTION,
    path: `/directors/${canonical}/${projectSlug}`,
  });
}

export async function jobPageMetadata(slug) {
  const job = await getJobPostingBySlug(slug);
  const description = firstParagraph(job?.descriptionText) || CAREERS_DESCRIPTION;
  const title =
    slug === 'producer-NYC'
      ? 'Producer, New York | Valentine Global'
      : `${(job?.positionTitle || 'Careers').trim()} | Valentine Global`;
  return pageMetadata({
    title,
    description,
    path: `/careers/${slug}`,
  });
}
