import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { enPages } from "../content";
import { DetailPage } from "../site-pages";

export function generateStaticParams() { return Object.keys(enPages).map(slug => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const page = enPages[slug];
  return page ? { title: { absolute: page.meta }, description: page.intro } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const content = enPages[slug];
  if (!content) notFound();
  return <DetailPage language="en" content={content} />;
}
