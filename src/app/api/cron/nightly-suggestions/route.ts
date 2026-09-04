import { NextRequest, NextResponse } from 'next/server';
import { metaGraph } from '@/lib/meta-graph';
import { metaAI } from '@/lib/meta-ai';
import { getActiveProduct } from '@/lib/product-config';

export const dynamic = 'force-dynamic';

/**
 * Nightly AI Suggestions Cron
 * Runs every night to generate optimal captions and hashtags
 * tailored dynamically to the ACTIVE PRODUCT.
 */
export async function GET(request: NextRequest) {
  try {
    const activeProduct = getActiveProduct();
    console.log(`[Nightly Suggestions Cron] Generating suggestions for active product: ${activeProduct.name}...`);

    // 1. Query live trending hashtags for the active product's category
    const hashtags = await metaGraph.searchHashtags(activeProduct.category || 'growth');

    // 2. Generate optimal caption via Meta AI Brain
    const aiCaption = await metaAI.generateCaptions(
      `Daily spotlight on ${activeProduct.name}`,
      undefined,
      hashtags,
      undefined,
      activeProduct
    );

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      activeProduct: activeProduct.name,
      suggestedCaption: aiCaption.captions[0],
      hashtags: aiCaption.hashtags,
      readyForMorningIntent: true,
    });
  } catch (error: any) {
    console.error('[Nightly Suggestions Cron] Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
