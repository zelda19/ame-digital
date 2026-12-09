import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '../../businesses/moss-kettle/styles.css';
import '../../businesses/bantay-paws/styles.css';
import '../../businesses/petal-part/styles.css';
import '../../businesses/small-sprocket/styles.css';
import { businesses, getBusiness } from '../../businesses/entries';
import BusinessPage from '../../components/BusinessPage';

export const dynamicParams = false;

export function generateStaticParams() {
  return businesses.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const business = getBusiness(slug);
  return { title: business ? `${business.name} · Fictional business demo` : 'Not found' };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const business = getBusiness(slug);
  if (!business) notFound();
  const demos = businesses.map(({ slug: id, name, kind }) => ({ slug: id, name, kind }));
  return <BusinessPage business={business} demos={demos} />;
}
