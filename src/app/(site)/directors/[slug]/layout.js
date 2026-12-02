import { directorPageMetadata } from '@/app/lib/siteMetadata';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return directorPageMetadata(slug);
}

export default function DirectorLayout({ children }) {
  return children;
}
