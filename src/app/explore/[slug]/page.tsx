import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PrismaClient } from '@prisma/client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { SmartAdSlot } from '@/components/ads/SmartAdSlot';
import { InteractiveDiagnostic } from '@/components/interactive/InteractiveDiagnostic';

const prisma = new PrismaClient();

export const dynamicParams = true;

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const topPages = await prisma.pseoPage.findMany({
    take: 500,
    orderBy: { createdAt: 'desc' },
    select: { slug: true }
  });

  return topPages.map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = await prisma.pseoPage.findUnique({
    where: { slug: params.slug }
  });

  if (!page) {
    return { title: 'Not Found' };
  }

  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: {
      canonical: `/explore/${page.slug}`,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      type: 'article',
    },
  };
}

export default async function PseoArticlePage({ params }: PageProps) {
  const page = await prisma.pseoPage.findUnique({
    where: { slug: params.slug }
  });

  if (!page) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": page.seoTitle,
    "description": page.metaDescription,
    "author": {
      "@type": "Organization",
      "name": "Swytch OS"
    }
  };

  // Split markdown by paragraphs to inject components
  const paragraphs = page.contentMarkdown.split('\n\n');
  const firstParagraph = paragraphs[0] || '';
  
  const middleIndex = Math.ceil(paragraphs.length / 2);
  const topHalf = paragraphs.slice(1, middleIndex).join('\n\n');
  const bottomHalf = paragraphs.slice(middleIndex).join('\n\n');

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 py-12 md:py-24 font-sans selection:bg-lime-500/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <article className="prose prose-invert prose-lg max-w-none mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8 text-white drop-shadow">
            {page.seoTitle}
          </h1>
          
          <div className="text-zinc-300 leading-relaxed space-y-6">
            {/* First Paragraph */}
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {firstParagraph}
            </ReactMarkdown>

            {/* Above the Fold Ad Slot (Strict CLS guard) */}
            <div className="my-8 flex justify-center w-full min-h-[250px] bg-zinc-900/40 rounded-xl border border-zinc-800/50 flex items-center justify-center relative overflow-hidden">
              <span className="absolute text-[10px] uppercase font-bold text-zinc-600 top-2 left-2">Advertisement</span>
              <SmartAdSlot 
                adUnitPath="/1234567/swytch_pSEO_top" 
                size={[300, 250]} 
                slotId="div-gpt-ad-pseo-top" 
              />
            </div>

            {/* Top Half Content */}
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {topHalf}
            </ReactMarkdown>

            {/* Interactive Telemetry Engine & Ad Refresher */}
            <div className="my-12">
              <InteractiveDiagnostic topic={page.topic} />
            </div>

            {/* Bottom Half Content */}
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {bottomHalf}
            </ReactMarkdown>
          </div>
        </article>

        <section className="mt-16 p-8 border border-lime-500/30 bg-lime-500/10 rounded-2xl text-center shadow-[0_0_30px_rgba(163,230,53,0.1)]">
          <h3 className="text-2xl font-bold text-white mb-4">Want a personalized reading on {page.topic}?</h3>
          <p className="text-lime-200/80 mb-6 font-medium">Message our AI now for an instant, deep-dive tarot reading.</p>
          <a 
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_PHONE || ''}?text=I%20want%20a%20reading%20on%20${encodeURIComponent(page.topic)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-lime-400 hover:bg-lime-300 text-black font-bold px-8 py-4 rounded-xl transition-all hover:scale-105"
          >
            Message on WhatsApp
          </a>
        </section>
      </div>
    </div>
  );
}
