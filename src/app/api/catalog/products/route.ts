import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const start = performance.now();
  const cookieUser = request.cookies.get('swytch_active_tenant')?.value;
  const targetUser = cookieUser || 'fb_usr_amber_owner';

  const tokens = await userTokenBridge.getUserTokens(targetUser);
  const token = tokens.whatsappToken || tokens.facebookPageToken || tokens.instagramToken;

  if (!token) {
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: 0,
      catalogs: [],
      products: [],
      message: 'No live catalog – Connect shiningtarot.com catalog in Business Manager',
    });
  }

  try {
    const wabaId = process.env.WHATSAPP_BUSINESS_ACCOUNT_ID || 'waba_shiningtarot';
    
    // 1. Fetch live product catalogs from Meta Graph API v23.0
    const catalogRes = await fetch(
      `https://graph.facebook.com/v23.0/${wabaId}/product_catalogs?fields=id,name,vertical&access_token=${encodeURIComponent(token)}`,
      { headers: { Accept: 'application/json' } }
    );

    const catalogData = await catalogRes.json();

    if (!catalogRes.ok || !catalogData.data || catalogData.data.length === 0) {
      return NextResponse.json({
        success: true,
        live: false,
        latencyMs: Math.round(performance.now() - start),
        catalogs: [],
        products: [],
        message: 'No live catalog – Connect shiningtarot.com catalog in Business Manager',
      });
    }

    const firstCatalogId = catalogData.data[0].id;

    // 2. Fetch live products from the catalog
    const prodRes = await fetch(
      `https://graph.facebook.com/v23.0/${firstCatalogId}/products?fields=id,retailer_id,name,description,price,currency,image_url,availability&access_token=${encodeURIComponent(token)}`,
      { headers: { Accept: 'application/json' } }
    );

    const prodData = await prodRes.json();
    const latencyMs = Math.round(performance.now() - start);

    if (!prodRes.ok || !prodData.data || prodData.data.length === 0) {
      return NextResponse.json({
        success: true,
        live: true,
        latencyMs,
        catalogs: catalogData.data,
        products: [],
        message: 'Catalog found but no products uploaded yet',
      });
    }

    const mappedProducts = prodData.data.map((p: any) => ({
      id: p.id,
      product_retailer_id: p.retailer_id || p.id,
      name: p.name,
      description: p.description || '',
      price_inr: typeof p.price === 'string' ? parseFloat(p.price) : p.price || 0,
      currency: p.currency || 'INR',
      image_url: p.image_url || '',
      category: 'CATALOG_ITEM',
      available: p.availability === 'in stock',
    }));

    return NextResponse.json({
      success: true,
      live: true,
      latencyMs,
      catalogs: catalogData.data,
      products: mappedProducts,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: true,
      live: false,
      latencyMs: Math.round(performance.now() - start),
      catalogs: [],
      products: [],
      error: err.message,
      message: 'No live catalog – Connect shiningtarot.com catalog in Business Manager',
    });
  }
}
