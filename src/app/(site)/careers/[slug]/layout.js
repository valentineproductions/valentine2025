import { jobPageMetadata } from '@/app/lib/siteMetadata';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return jobPageMetadata(slug);
}

export default function CareerJobLayout({ children }) {
  return children;
}
