import { projectPageMetadata } from '@/app/lib/siteMetadata';

export async function generateMetadata({ params }) {
  const { slug, projectSlug } = await params;
  return projectPageMetadata(slug, projectSlug);
}

export default function DirectorProjectLayout({ children }) {
  return children;
}
