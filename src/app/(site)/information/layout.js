import { pageMetadata, INFORMATION_TITLE, INFORMATION_DESCRIPTION } from '@/app/lib/siteMetadata';

export function generateMetadata() {
  return pageMetadata({
    title: INFORMATION_TITLE,
    description: INFORMATION_DESCRIPTION,
    path: '/information',
  });
}

export default function InformationLayout({ children }) {
  return children;
}
