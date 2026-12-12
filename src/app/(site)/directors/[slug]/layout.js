import { notFound } from 'next/navigation';
import { directorPageMetadata } from '@/app/lib/siteMetadata';
import { isPageVisible } from '../../../../../sanity/schemas/sanity-utils';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return directorPageMetadata(slug);
}

export default async function DirectorLayout({ children }) {
  if (!(await isPageVisible('directors'))) notFound();
  return children;
}
