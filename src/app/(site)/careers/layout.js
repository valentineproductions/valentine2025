import { pageMetadata, CAREERS_TITLE, CAREERS_DESCRIPTION } from '@/app/lib/siteMetadata';

export function generateMetadata() {
  return pageMetadata({
    title: CAREERS_TITLE,
    description: CAREERS_DESCRIPTION,
    path: '/careers',
  });
}

export default function CareersLayout({ children }) {
  return children;
}
