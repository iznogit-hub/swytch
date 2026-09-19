import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PrismaClient } from '@prisma/client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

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

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 py-12 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <article className="prose prose-invert prose-lg max-w-none mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">
            {page.seoTitle}
          </h1>
          
          <div className="text-zinc-300 leading-relaxed mb-12">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {page.contentMarkdown}
            </ReactMarkdown>
          </div>
        </article>

        <section className="mt-16 p-8 border border-emerald-500/30 bg-emerald-500/10 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Want a personalized reading on {page.topic}?</h3>
          <p className="text-emerald-200 mb-6">Message our AI now for an instant, deep-dive tarot reading.</p>
          <a 
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_PHONE || ''}?text=I%20want%20a%20reading%20on%20${encodeURIComponent(page.topic)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-4 rounded-xl transition-colors"
          >
            Message on WhatsApp
          </a>
        </section>
      </div>
    </div>
  );
}
