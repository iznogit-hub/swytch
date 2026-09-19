import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPseoDataset } from '@/lib/pseo-data';
import { LeadCaptureWidget } from '@/components/lead-capture-widget';

export const dynamicParams = true; // Enable ISR (Incremental Static Regeneration) for the 9,500+ scale

interface PageProps {
  params: {
    slugPrimary: string;
    slugSecondary: string;
  };
}

export async function generateStaticParams() {
  const data = await getPseoDataset();
  // Hybrid Upgrade: Return only top 500 combinations at build time
  const topPaths = data.slice(0, 500).map((node) => ({
    slugPrimary: node.slugPrimary,
    slugSecondary: node.slugSecondary,
  }));
  return topPaths;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const data = await getPseoDataset();
  const node = data.find(
    (n) => n.slugPrimary === params.slugPrimary && n.slugSecondary === params.slugSecondary
  );

  if (!node) {
    return { title: 'Not Found' };
  }

  // Strict constraints enforced: Title < 60, Desc < 160
  const title = node.seoTitle.substring(0, 60);
  const description = node.metaDescription.substring(0, 160);

  return {
    title,
    description,
    alternates: {
      canonical: `/explore/${params.slugPrimary}-and-${params.slugSecondary}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
    },
  };
}

export default async function ProgrammaticSeoPage({ params }: PageProps) {
  const data = await getPseoDataset();
  const node = data.find(
    (n) => n.slugPrimary === params.slugPrimary && n.slugSecondary === params.slugSecondary
  );

  if (!node) {
    notFound();
  }

  // Generate related combos data for internal linking
  const relatedNodes = node.relatedCombinations
    .map(slug => {
      const parts = slug.split('-and-');
      if (parts.length === 2) {
        return data.find(n => n.slugPrimary === parts[0] && n.slugSecondary === parts[1]);
      }
      return null;
    })
    .filter(Boolean);

  // Dynamic JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": node.seoTitle,
        "description": node.metaDescription,
        "author": {
          "@type": "Organization",
          "name": "Swytch OS"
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
      {/* Inject JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        {/* Breadcrumb purely for UI */}
        <nav className="text-sm text-zinc-500 mb-8 flex items-center gap-2">
          <Link href="/explore" className="hover:text-white transition-colors">Explore</Link>
          <span>/</span>
          <span className="text-zinc-300">{node.namePrimary} & {node.nameSecondary}</span>
        </nav>

        {/* Semantic Content Structure */}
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

        {/* Lead Capture Widget Placeholder */}
        <section className="mb-24">
          <LeadCaptureWidget 
            namePrimary={node.namePrimary} 
            nameSecondary={node.nameSecondary} 
            themeModifier={node.themeModifier} 
          />
        </section>

        {/* InternalLinkGrid (Anti-Thin Content Upgrade) */}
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
