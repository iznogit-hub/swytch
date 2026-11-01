import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DualSagaDetail } from "@/components/reader/dual-saga-detail";
import { DETAILED_SAGAS, getDetailedSagaBySlug } from "@/config/sagas-detail";
import { absoluteUrl } from "@/lib/nazarick/site";

export function generateStaticParams() {
  const params: { slug: string }[] = [];
  for (const saga of DETAILED_SAGAS) {
    params.push({ slug: saga.slug });
    params.push({ slug: String(saga.issueNumber) });
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const saga = getDetailedSagaBySlug(slug);
  if (!saga) return { title: "Series" };
  return {
    title: `${saga.romanNumeral}: ${saga.title} · Issue #${saga.issueNumber}`,
    description: saga.subtitle,
    alternates: { canonical: absoluteUrl(`/sagas/${saga.slug}`) },
  };
}

export default async function SagaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const saga = getDetailedSagaBySlug(slug);
  if (!saga) notFound();

  return <DualSagaDetail slug={slug} saga={saga} />;
}
