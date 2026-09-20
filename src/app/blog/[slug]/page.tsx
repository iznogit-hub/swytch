import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PrismaClient } from '@prisma/client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { MonetagAds } from '@/components/ads/MonetagAds';
import { InteractiveDiagnostic } from '@/components/interactive/InteractiveDiagnostic';

const prisma = new PrismaClient();

export const dynamicParams = true;
export const revalidate = 604800; // 1 week caching (ISR)

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const page = await prisma.pseoPage.findUnique({
    where: { slug }
  });

  if (!page || page.cluster !== 'blog') {
    return { title: 'Not Found' };
  }

  return {
    title: { absolute: page.seoTitle },
    description: page.metaDescription,
    alternates: {
      canonical: `/blog/${page.slug}`,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      type: 'article',
    },
  };
}

export default async function BlogPage({ params }: PageProps) {
  const { slug } = await params;

  const page = await prisma.pseoPage.findUnique({
    where: { slug }
  });

  if (!page || page.cluster !== 'blog') {
    notFound();
  }

  // 1. Fetch Related Pages for Internal Linking Mesh
  const relatedPages = await prisma.pseoPage.findMany({
    where: { 
      cluster: 'blog',
      NOT: { slug: page.slug } 
    },
    take: 6,
    orderBy: { createdAt: 'desc' },
    select: { slug: true, seoTitle: true, topic: true }
  });

  // 2. Parse FAQ Schema from Markdown (Looks for ## Question? followed by answer)
  const faqMatches = Array.from(page.contentMarkdown.matchAll(/## ([^\n]+\?)\n+([^#]+)/g));
  const faqs = faqMatches.map(m => ({
    question: m[1].trim(),
    answer: m[2].trim()
  })).slice(0, 5); // Take up to 5 FAQs

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": page.seoTitle,
    "description": page.metaDescription,
    "author": {
      "@type": "Organization",
      "name": "Shining Tarot"
    }
  };

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Blog",
        "item": "https://www.shiningtarot.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": page.topic,
        "item": `https://www.shiningtarot.com/blog/${page.slug}`
      }
    ]
  };

  const jsonLdFAQ = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  const paragraphs = page.contentMarkdown.split('\n\n');
  const firstParagraph = paragraphs[0] || '';
  
  const middleIndex = Math.ceil(paragraphs.length / 2);
  const topHalf = paragraphs.slice(1, middleIndex).join('\n\n');
  const bottomHalf = paragraphs.slice(middleIndex).join('\n\n');

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 py-12 md:py-24 font-sans selection:bg-fuchsia-500/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      {jsonLdFAQ && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFAQ) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      
      <MonetagAds />

      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <nav className="text-sm text-zinc-500 mb-8 flex items-center gap-2">
          <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-zinc-300 line-clamp-1">{page.topic}</span>
        </nav>
        
        <article className="prose prose-invert prose-lg max-w-none mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8 text-white drop-shadow">
            {page.seoTitle}
          </h1>
          <div className="text-zinc-300 leading-relaxed space-y-6">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {firstParagraph}
            </ReactMarkdown>
            
            <div className="my-10 w-full">
              <a 
                href="https://omg10.com/4/11844449" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full bg-gradient-to-r from-violet-900/40 to-fuchsia-900/40 border border-violet-500/30 rounded-2xl p-6 text-center hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(139,92,246,0.15)] relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="text-xs uppercase tracking-widest text-violet-300/70 font-semibold mb-2 block">Sponsored</span>
                <h3 className="text-2xl font-bold text-white mb-2">Reveal Your Hidden Destiny 🌟</h3>
                <p className="text-violet-200/80 font-medium m-0">Tap here to unlock a premium personalized fortune reading instantly.</p>
              </a>
            </div>
            
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {topHalf}
            </ReactMarkdown>
            <div className="my-12">
              <InteractiveDiagnostic topic={page.topic} />
            </div>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {bottomHalf}
            </ReactMarkdown>
          </div>
        </article>

        {/* Dynamic Internal Linking Mesh */}
        <section className="border-t border-zinc-800 pt-16">
          <h2 className="text-2xl font-bold mb-8">Read More Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPages.map((relatedPage, idx) => (
              <Link 
                key={idx} 
                href={`/blog/${relatedPage.slug}`}
                className="block p-5 rounded-xl border border-zinc-800 bg-[#111115] hover:border-fuchsia-500/50 hover:bg-zinc-900 transition-colors group"
              >
                <h3 className="font-bold text-white group-hover:text-fuchsia-400 transition-colors line-clamp-2">
                  {relatedPage.seoTitle}
                </h3>
                <p className="text-sm text-zinc-500 mt-2 line-clamp-1">
                  Topic: {relatedPage.topic}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 p-8 border border-fuchsia-500/30 bg-fuchsia-500/10 rounded-2xl text-center shadow-[0_0_30px_rgba(217,70,239,0.1)]">
          <h3 className="text-2xl font-bold text-white mb-4">Want a personalized reading?</h3>
          <p className="text-fuchsia-200/80 mb-6 font-medium">Experience an interactive, deep-dive tarot reading in our 3D sanctuary.</p>
          <a 
            href="https://www.shiningtarot.com/tarot"
            className="inline-block bg-fuchsia-500 hover:bg-fuchsia-400 text-white font-bold px-8 py-4 rounded-xl transition-all hover:scale-105"
          >
            Get a Free Reading at ShiningTarot
          </a>
        </section>
      </div>
    </div>
  );
}
