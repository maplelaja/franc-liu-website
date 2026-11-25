import { pageMetadata } from '../../seo';
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { viPages } from "../../content";
import { DetailPage } from "../../site-pages";

export function generateStaticParams() { return Object.keys(viPages).map(slug => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const page = viPages[slug];
  return page ? pageMetadata('/vi/'+slug, page.meta, page.description || page.intro) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const content = viPages[slug];
  if (!content) notFound();
  return <DetailPage language="vi" content={content} />;
}
