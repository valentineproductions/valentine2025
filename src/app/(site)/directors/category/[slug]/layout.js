import { pageMetadata, DIRECTORS_DESCRIPTION } from '@/app/lib/siteMetadata';
import { slugToCategoryName } from '@/app/utils/categoryUtils';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const name = slugToCategoryName(slug) || 'Directors';
  return pageMetadata({
    title: `${name} | Valentine Global`,
    description: DIRECTORS_DESCRIPTION,
    path: `/directors/category/${slug}`,
  });
}

export default function DirectorCategoryLayout({ children }) {
  return children;
}
