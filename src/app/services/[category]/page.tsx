import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllServiceSlugs, getServiceBySlug } from "@/data/services";
import { ServiceDetailView } from "@/components/ServiceDetailView";

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({
    category: slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const content = getServiceBySlug(slug);
  if (!content) return {};
  return {
    title: `${content.title} — Aadvica Enterprises`,
    description: content.tagline,
  };
}

export default async function ServiceSlugPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const content = getServiceBySlug(slug);
  if (!content) notFound();

  return <ServiceDetailView content={content} />;
}
