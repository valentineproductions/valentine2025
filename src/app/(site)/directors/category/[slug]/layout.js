import { notFound } from 'next/navigation';
import { pageMetadata, DIRECTORS_DESCRIPTION } from '@/app/lib/siteMetadata';
import { slugToCategoryName } from '@/app/utils/categoryUtils';
import { isPageVisible } from '../../../../../../sanity/schemas/sanity-utils';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const name = slugToCategoryName(slug) || 'Directors';
  return pageMetadata({
    title: `${name} | Valentine Global`,
    description: DIRECTORS_DESCRIPTION,
    path: `/directors/category/${slug}`,
  });
}

export default async function DirectorCategoryLayout({ children }) {
  if (!(await isPageVisible('directors'))) notFound();
  return children;
}
