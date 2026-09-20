import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const XAI_API_KEY = process.env.XAI_API_KEY;

export const maxDuration = 60; // Allow Vercel to run this for 60s
export const dynamic = 'force-dynamic';

async function mineGoogleAutocomplete(seed: string): Promise<string[]> {
  try {
    const res = await fetch(`http://suggestqueries.google.com/complete/search?client=chrome&q=${encodeURIComponent(seed)}`);
    const data = await res.json();
    if (data.length > 1 && Array.isArray(data[1])) {
      return data[1];
    }
  } catch (e) {
    console.error('[Google Autocomplete Error]', e);
  }
  return [];
}

async function mineOpenLibrary(seed: string): Promise<string[]> {
  try {
    const res = await fetch(`https://openlibrary.org/search.json?author=${encodeURIComponent(seed)}&limit=5`);
    const data = await res.json();
    const subjects = new Set<string>();
    for (const doc of data.docs || []) {
      if (Array.isArray(doc.subject)) {
        for (const sub of doc.subject.slice(0, 3)) {
          subjects.add(sub);
        }
      }
    }
    return Array.from(subjects);
  } catch (e) {
    console.error('[Open Library Error]', e);
  }
  return [];
}

async function generateSeoArticle(topic: string): Promise<string | null> {
  if (!XAI_API_KEY) return null;
  try {
    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${XAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "grok-beta",
        messages: [
          {
            role: "system",
            content: "Act as an expert, world-class SEO copywriter. Write a comprehensive 600-word highly engaging article on the topic provided. Strategically naturally include LSI keywords and match search intent. Format with an exact H1, multiple H2s, H3s, and bullet points in Markdown. Do not include introductory fluff or 'Here is your article'. Output raw Markdown only."
          },
          {
            role: "user",
            content: `Topic: ${topic}`
          }
        ],
        temperature: 0.7
      })
    });
    
    if (!res.ok) throw new Error(`xAI error: ${await res.text()}`);
    const data = await res.json();
    return data.choices[0].message.content.trim();
  } catch (e) {
    console.error('[xAI Generation Error]', e);
    return null;
  }
}

export async function POST(req: Request) {
  try {
    // 1. Mine keywords natively in Next.js!
    const keywords: string[] = [];
    
    const googleKeywords = await mineGoogleAutocomplete("tarot");
    if (googleKeywords.length > 0) keywords.push(...googleKeywords);
    
    const openLibKeywords = await mineOpenLibrary("book author");
    if (openLibKeywords.length > 0) keywords.push(...openLibKeywords);
    
    const topKeywords = keywords.slice(0, 3); // Do top 3 to prevent timeouts on Vercel
    
    const results = [];

    // 2. Generate and Save
    for (const keyword of topKeywords) {
      const content = await generateSeoArticle(keyword);
      if (!content) {
        const slug = keyword.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
        await prisma.pseoPage.upsert({
          where: { slug },
          update: {
            topic: keyword,
            status: 'FAILED',
            failureReason: 'Failed to generate content via xAI'
          },
          create: {
            slug,
            topic: keyword,
            seoTitle: '',
            metaDescription: '',
            contentMarkdown: '',
            status: 'FAILED',
            failureReason: 'Failed to generate content via xAI'
          },
        });
        results.push({ keyword, status: 'failed', reason: 'Failed to generate content via xAI' });
        continue;
      }

      const slug = keyword.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      let seoTitle = keyword.length > 60 ? keyword.substring(0, 57) + "..." : keyword.replace(/\b\w/g, c => c.toUpperCase());
      let metaDescription = content.substring(0, 157).replace(/\n/g, " ") + "...";

      const newPage = await prisma.pseoPage.upsert({
        where: { slug },
        update: {
          topic: keyword,
          seoTitle,
          metaDescription,
          contentMarkdown: content,
          status: 'SUCCESS',
          failureReason: null
        },
        create: {
          slug,
          topic: keyword,
          seoTitle,
          metaDescription,
          contentMarkdown: content,
          status: 'SUCCESS',
          failureReason: null
        },
      });
      
      results.push({ keyword, status: 'success', id: newPage.id });
    }

    return NextResponse.json({ success: true, processed: results });
  } catch (error: any) {
    console.error('[Native PSEO Generation Error]:', error);
    return NextResponse.json({ error: 'Failed to run native pSEO miner', details: error.message }, { status: 500 });
  }
}
