import { getSitemapEntries } from '../../sanity/schemas/sanity-utils';
import { absoluteUrl } from './lib/siteMetadata';
import { canonicalDirectorSlug } from './lib/directorSlugs';

export const revalidate = 300;

function pageIsVisible(entries, slug) {
  const match = (entries || []).find((page) => page?.slug === slug);
  return match?.pageVisible !== false;
}

export default async function sitemap() {
  const data = await getSitemapEntries();
  const workVisible = pageIsVisible(data?.pageVisibility, 'work');
  const directorsVisible = pageIsVisible(data?.pageVisibility, 'directors');
  const paths = ['/', '/information', '/careers'];
  if (workVisible) paths.push('/work');
  if (directorsVisible) paths.push('/directors');

  const directors = directorsVisible && Array.isArray(data?.directors) ? data.directors : [];
  directors.forEach((director) => {
    const slug = canonicalDirectorSlug(director?.slug);
    if (!slug) return;
    paths.push(`/directors/${slug}`);
    const projects = Array.isArray(director?.projects) ? director.projects : [];
    projects.forEach((projectSlug) => {
      if (!projectSlug) return;
      paths.push(`/directors/${slug}/${projectSlug}`);
    });
  });

  const jobs = Array.isArray(data?.jobs) ? data.jobs : [];
  jobs.forEach((jobSlug) => {
    if (!jobSlug) return;
    paths.push(`/careers/${jobSlug}`);
  });

  const unique = [...new Set(paths)];
  return unique.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
