import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { businesses } from '../../businesses/entries';
import BusinessPage from '../../components/BusinessPage';

export const dynamicParams = false;

export function generateStaticParams() {
  return businesses.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const business = businesses.find(entry => entry.slug === slug);
  return { title: business ? `${business.name} — Fictional business demo` : 'Not found' };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const business = businesses.find(entry => entry.slug === slug);
  if (!business) notFound();
  return <BusinessPage business={business} />;
}
