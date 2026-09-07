import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { GET, POST } from '../app/api/connections/route';
import { userTokenBridge } from './user-token-bridge';

describe('Dedicated Multi-Account Switcher & Connections Profile Suite', () => {
  // =========================================================================
  // 1. GET /api/connections Health & Profile Resolver
  // =========================================================================
  it('returns default Amber (Owner) profile and platform pings when no credentials are provided', async () => {
    const req = new NextRequest('https://loyalties.space/api/connections', {
      method: 'GET',
    });

    const res = await GET(req);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.activeProfile).toBeDefined();
    expect(data.activeProfile.userId).toBe('fb_usr_amber_owner');
    expect(data.activeProfile.role).toBe('owner');
    expect(data.activeProfile.handle).toBe('@st33ngy_n33ga');
    expect(data.activeProfile.availableProfiles.length).toBe(2);

    // Verify all 3 platform connection blocks
    expect(data.connections.instagram.status).toBe('CONNECTED');
    expect(data.connections.instagram.handle).toBe('@st33ngy_n33ga');
    expect(data.connections.facebook.status).toBe('CONNECTED');
    expect(data.connections.facebook.handle).toBe('turbo.meth');
    expect(data.connections.facebook.url).toBe('https://www.facebook.com/turbo.meth');

    expect(data.connections.whatsapp.status).toBe('CONNECTED');
    expect(data.connections.whatsapp.phone).toBe('+91 93688 12047');
    expect(data.connections.whatsapp.upiId).toBe('iznoatwork@okicici');
    expect(data.connections.whatsapp.upiEmail).toBe('iznoatwork@gmail.com');
  }, 15000);

  it('resolves amber (Creator - @amber_850k) profile when requested via userId query or header', async () => {
    const req = new NextRequest('https://loyalties.space/api/connections?userId=fb_usr_amber_creator', {
      method: 'GET',
      headers: { 'x-user-id': 'fb_usr_amber_creator' },
    });

    const res = await GET(req);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.activeProfile.userId).toBe('fb_usr_amber_creator');
    expect(data.activeProfile.role).toBe('creator');
    expect(data.activeProfile.handle).toBe('@amber_850k');

    expect(data.connections.instagram.handle).toBe('@amber_850k');
    expect(data.connections.instagram.followers).toContain('850,000+');
    expect(data.connections.facebook.pageName).toBe('amber Global Studio');
    expect(data.connections.whatsapp.phone).toBe('+91 98765 43210');
  });

  // =========================================================================
  // 2. POST /api/connections Action 'switch_profile'
  // =========================================================================
  it('switches active tenant profile and sets proper session cookies', async () => {
    // Switch to amber
    const reqamber = new NextRequest('https://loyalties.space/api/connections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'switch_profile', targetUserId: 'fb_usr_amber_creator' }),
    });

    const resamber = await POST(reqamber);
    expect(resamber.status).toBe(200);

    const dataamber = await resamber.json();
    expect(dataamber.success).toBe(true);
    expect(dataamber.activeProfile.role).toBe('creator');
    expect(dataamber.activeProfile.handle).toBe('@amber_850k');

    // Verify session cookies set on response
    const setCookieamber = resamber.headers.get('set-cookie');
    expect(setCookieamber).toContain('swytch_active_tenant=fb_usr_amber_creator');
    expect(setCookieamber).toContain('swytch_role=creator');

    // Switch back to Amber
    const reqAmber = new NextRequest('https://loyalties.space/api/connections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'switch_profile', targetUserId: 'fb_usr_amber_owner' }),
    });

    const resAmber = await POST(reqAmber);
    expect(resAmber.status).toBe(200);
    const setCookieAmber = resAmber.headers.get('set-cookie');
    expect(setCookieAmber).toContain('swytch_active_tenant=fb_usr_amber_owner');
    expect(setCookieAmber).toContain('swytch_role=owner');
  });

  it('rejects invalid targetUserId when attempting to switch profile', async () => {
    const req = new NextRequest('https://loyalties.space/api/connections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'switch_profile', targetUserId: 'invalid_hacker_uid' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain('Invalid targetUserId');
  });

  // =========================================================================
  // 3. POST /api/connections Action 'update_token' & Tenant Isolation
  // =========================================================================
  it('updates platform token in Token Vault and maintains strict tenant isolation', async () => {
    const freshamberToken = `EAAB_amber_new_token_${Date.now()}`;
    const initialAmberTokens = await userTokenBridge.getUserTokens('fb_usr_amber_owner');

    const updateReq = new NextRequest('https://loyalties.space/api/connections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'update_token',
        platform: 'instagram',
        rawToken: freshamberToken,
        userId: 'fb_usr_amber_creator',
      }),
    });

    const updateRes = await POST(updateReq);
    expect(updateRes.status).toBe(200);

    const updateData = await updateRes.json();
    expect(updateData.success).toBe(true);
    expect(updateData.platform).toBe('instagram');

    // Confirm amber received the updated token
    const updatedamberTokens = await userTokenBridge.getUserTokens('fb_usr_amber_creator');
    expect(updatedamberTokens.instagramToken).toBe(freshamberToken);

    // Confirm Amber's tokens remain isolated and completely unchanged
    const currentAmberTokens = await userTokenBridge.getUserTokens('fb_usr_amber_owner');
    expect(currentAmberTokens.instagramToken).toBe(initialAmberTokens.instagramToken);
    expect(currentAmberTokens.instagramToken).not.toBe(freshamberToken);
  });

  // =========================================================================
  // 4. Multiple Facebook Pages: Discovery & Dynamic Addition
  // =========================================================================
  it('discovers Facebook pages and dynamically adds additional custom Facebook pages', async () => {
    // 1. Check initial pages for Amber
    const getPagesReq = new NextRequest('https://loyalties.space/api/connections?action=facebook_pages&userId=fb_usr_amber_owner', {
      method: 'GET',
    });
    const getPagesRes = await GET(getPagesReq);
    expect(getPagesRes.status).toBe(200);
    const initialPagesData = await getPagesRes.json();
    expect(initialPagesData.pages).toBeDefined();
    expect(initialPagesData.pages.length).toBeGreaterThanOrEqual(1);
    expect(initialPagesData.pages.some((p: { id: string }) => p.id === 'turbo.meth')).toBe(true);

    // 2. Add an additional Facebook page dynamically
    const addPageReq = new NextRequest('https://loyalties.space/api/connections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'add_facebook_page',
        userId: 'fb_usr_amber_owner',
        pageId: '10987654321_brand_page',
        pageName: 'Amber Tech Creations',
        category: 'Brand / Agency',
      }),
    });
    const addPageRes = await POST(addPageReq);
    expect(addPageRes.status).toBe(200);
    const addPageData = await addPageRes.json();
    expect(addPageData.success).toBe(true);
    expect(addPageData.activePageId).toBe('10987654321_brand_page');

    // 3. Query pages again and verify the new page is returned
    const getUpdatedPagesRes = await GET(getPagesReq);
    const updatedPagesData = await getUpdatedPagesRes.json();
    const addedPage = updatedPagesData.pages.find((p: { id: string }) => p.id === '10987654321_brand_page');
    expect(addedPage).toBeDefined();
    expect(addedPage.name).toBe('Amber Tech Creations');

    // 4. Verify user token vault preserved the custom pages
    const amberTokens = await userTokenBridge.getUserTokens('fb_usr_amber_owner');
    expect(amberTokens.facebookPageId).toBe('10987654321_brand_page');
    expect(amberTokens.facebookPageName).toBe('Amber Tech Creations');
    expect(amberTokens.customFacebookPages).toBeDefined();
    expect(amberTokens.customFacebookPages?.some(p => p.id === '10987654321_brand_page')).toBe(true);
  });
});

