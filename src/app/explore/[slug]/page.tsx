import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PrismaClient } from '@prisma/client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { MonetagAds } from '@/components/ads/MonetagAds';
import { InteractiveDiagnostic } from '@/components/interactive/InteractiveDiagnostic';
import { getPseoDataset } from '@/lib/pseo-data';
import { LeadCaptureWidget } from '@/components/lead-capture-widget';

const prisma = new PrismaClient();

export const dynamicParams = true;
export const revalidate = 604800; // 1 week caching (ISR)

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const data = await getPseoDataset();
  const topPaths = data.slice(0, 500).map((node) => ({
    slug: `${node.slugPrimary}-and-${node.slugSecondary}`,
  }));

  const topPages = await prisma.pseoPage.findMany({
    take: 500,
    orderBy: { createdAt: 'desc' },
    select: { slug: true }
  });

  const singlePaths = topPages.map((page) => ({
    slug: page.slug,
  }));

  return [...topPaths, ...singlePaths];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug.includes('-and-')) {
    const parts = slug.split('-and-');
    const slugPrimary = parts[0];
    const slugSecondary = parts.slice(1).join('-and-');
    
    const data = await getPseoDataset();
    const node = data.find(
      (n) => n.slugPrimary === slugPrimary && n.slugSecondary === slugSecondary
    );

    if (!node) {
      return { title: 'Not Found' };
    }

    const title = node.seoTitle.substring(0, 60);
    const description = node.metaDescription.substring(0, 160);

    return {
      title: { absolute: title },
      description,
      alternates: {
        canonical: `/explore/${slug}`,
      },
      openGraph: {
        title,
        description,
        type: 'article',
      },
    };
  } else {
    const page = await prisma.pseoPage.findUnique({
      where: { slug }
    });

    if (!page) {
      return { title: 'Not Found' };
    }

    return {
      title: { absolute: page.seoTitle },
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
}

export default async function ExplorePage({ params }: PageProps) {
  const { slug } = await params;

  if (slug.includes('-and-')) {
    return <DualSlugPage slug={slug} />;
  } else {
    return <SingleSlugPage slug={slug} />;
  }
}

async function DualSlugPage({ slug }: { slug: string }) {
  const parts = slug.split('-and-');
  const slugPrimary = parts[0];
  const slugSecondary = parts.slice(1).join('-and-');

  const data = await getPseoDataset();
  const node = data.find(
    (n) => n.slugPrimary === slugPrimary && n.slugSecondary === slugSecondary
  );

  if (!node) {
    notFound();
  }

  const relatedNodes = node.relatedCombinations
    .map(relatedSlug => {
      const relParts = relatedSlug.split('-and-');
      if (relParts.length === 2) {
        return data.find(n => n.slugPrimary === relParts[0] && n.slugSecondary === relParts[1]);
      }
      return null;
    })
    .filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": node.seoTitle,
        "description": node.metaDescription,
        "author": {
          "@type": "Organization",
          "name": "Shining Tarot"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Explore",
            "item": "https://loyalties.space/explore"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": `${node.namePrimary} & ${node.nameSecondary}`,
            "item": `https://loyalties.space/explore/${node.slugPrimary}-and-${node.slugSecondary}`
          }
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 py-12 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MonetagAds />
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <nav className="text-sm text-zinc-500 mb-8 flex items-center gap-2">
          <Link href="/explore" className="hover:text-white transition-colors">Explore</Link>
          <span>/</span>
          <span className="text-zinc-300">{node.namePrimary} & {node.nameSecondary}</span>
        </nav>
        <article className="prose prose-invert prose-lg max-w-none mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">
            {node.seoTitle}
          </h1>
          <h2 className="text-xl text-sky-400 font-medium mb-12 border-b border-zinc-800 pb-6">
            Theme: {node.themeModifier}
          </h2>
          <div className="text-zinc-300 leading-relaxed mb-12">
            <p>{node.generatedBodyContent}</p>
          </div>
        </article>
        <section className="mb-24">
          <LeadCaptureWidget 
            namePrimary={node.namePrimary} 
            nameSecondary={node.nameSecondary} 
            themeModifier={node.themeModifier} 
          />
        </section>
        <section className="border-t border-zinc-800 pt-16">
          <h2 className="text-2xl font-bold mb-8">Explore Related Combinations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {relatedNodes.map((relatedNode, idx) => (
              relatedNode && (
                <Link 
                  key={idx} 
                  href={`/explore/${relatedNode.slugPrimary}-and-${relatedNode.slugSecondary}`}
                  className="block p-4 rounded-xl border border-zinc-800 bg-[#111115] hover:border-sky-500/50 hover:bg-zinc-900 transition-colors group"
                >
                  <h3 className="font-bold text-white group-hover:text-sky-400 transition-colors line-clamp-1">
                    {relatedNode.namePrimary} & {relatedNode.nameSecondary}
                  </h3>
                  <p className="text-sm text-zinc-500 mt-1 line-clamp-2">
                    {relatedNode.themeModifier}
                  </p>
                </Link>
              )
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

async function SingleSlugPage({ slug }: { slug: string }) {
  const page = await prisma.pseoPage.findUnique({
    where: { slug }
  });

  if (!page) {
    notFound();
  }

  // 1. Fetch Related Pages for Internal Linking Mesh
  const relatedPages = await prisma.pseoPage.findMany({
    where: { NOT: { slug: page.slug } },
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
        "name": "Explore",
        "item": "https://www.shiningtarot.com/explore"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": page.topic,
        "item": `https://www.shiningtarot.com/explore/${page.slug}`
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
    <div className="min-h-screen bg-[#050505] text-slate-100 py-12 md:py-24 font-sans selection:bg-lime-500/30">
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
          <Link href="/explore" className="hover:text-white transition-colors">Explore</Link>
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
          <h2 className="text-2xl font-bold mb-8">Explore Related Topics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPages.map((relatedPage, idx) => (
              <Link 
                key={idx} 
                href={`/explore/${relatedPage.slug}`}
                className="block p-5 rounded-xl border border-zinc-800 bg-[#111115] hover:border-lime-500/50 hover:bg-zinc-900 transition-colors group"
              >
                <h3 className="font-bold text-white group-hover:text-lime-400 transition-colors line-clamp-2">
                  {relatedPage.seoTitle}
                </h3>
                <p className="text-sm text-zinc-500 mt-2 line-clamp-1">
                  Topic: {relatedPage.topic}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 p-8 border border-lime-500/30 bg-lime-500/10 rounded-2xl text-center shadow-[0_0_30px_rgba(163,230,53,0.1)]">
          <h3 className="text-2xl font-bold text-white mb-4">Want a personalized reading on {page.topic}?</h3>
          <p className="text-lime-200/80 mb-6 font-medium">Experience an interactive, deep-dive tarot reading in our 3D sanctuary.</p>
          <a 
            href="https://www.shiningtarot.com/tarot"
            className="inline-block bg-lime-400 hover:bg-lime-300 text-black font-bold px-8 py-4 rounded-xl transition-all hover:scale-105"
          >
            Get a Free Reading at ShiningTarot
          </a>
        </section>
      </div>
    </div>
  );
}
