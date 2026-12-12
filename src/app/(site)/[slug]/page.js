import { notFound } from 'next/navigation';
import { getLegalBySlug, isPageVisible } from '../../../../sanity/schemas/sanity-utils';
import {
  pageMetadata,
  textFromBlocks,
  WORK_TITLE,
  WORK_DESCRIPTION,
  DIRECTORS_TITLE,
  DIRECTORS_DESCRIPTION,
} from '@/app/lib/siteMetadata';
import SlugPageClient from './SlugPageClient';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (slug === 'work') {
    return pageMetadata({
      title: WORK_TITLE,
      description: WORK_DESCRIPTION,
      path: '/work',
    });
  }
  if (slug === 'directors') {
    return pageMetadata({
      title: DIRECTORS_TITLE,
      description: DIRECTORS_DESCRIPTION,
      path: '/directors',
    });
  }
  const legal = await getLegalBySlug(slug);
  if (!legal) {
    return pageMetadata({
      title: 'Page Not Found | Valentine Global',
      description: 'Page Not Found',
      path: `/${slug}`,
    });
  }
  const description =
    textFromBlocks(legal.titleDescription) ||
    textFromBlocks(legal.content) ||
    legal.title;
  return pageMetadata({
    title: `${legal.title} | Valentine Global`,
    description,
    path: `/${slug}`,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (slug === 'work' || slug === 'directors') {
    if (!(await isPageVisible(slug))) notFound();
    return <SlugPageClient />;
  }
  const legal = await getLegalBySlug(slug);
  if (!legal) notFound();
  return <SlugPageClient initialLegal={legal} />;
}
