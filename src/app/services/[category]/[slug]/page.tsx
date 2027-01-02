import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_CATEGORIES, getServiceBySlug } from "@/data/services";
import { ServiceDetailView } from "@/components/ServiceDetailView";

export function generateStaticParams() {
  return SERVICE_CATEGORIES.flatMap((category) =>
    category.items.map((item) => ({
      category: category.slug,
      slug: item.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const content = getServiceBySlug(slug);
  if (!content) return {};
  return {
    title: `${content.title} — ${content.eyebrow} | Aadvica Enterprises`,
    description: content.tagline,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { slug } = await params;
  const content = getServiceBySlug(slug);
  if (!content) notFound();

  return <ServiceDetailView content={content} />;
}
