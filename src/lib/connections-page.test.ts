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
    expect(data.activeProfile.handle).toBe('@amber');
    expect(data.activeProfile.availableProfiles.length).toBe(2);

    // Verify all 3 platform connection blocks
    expect(data.connections.instagram.status).toBe('CONNECTED');
    expect(data.connections.instagram.handle).toBe('@amber');
    expect(data.connections.instagram.latencyMs).toBeGreaterThan(0);

    expect(data.connections.facebook.status).toBe('CONNECTED');
    expect(data.connections.facebook.pageName).toContain('Shining Tarot');

    expect(data.connections.whatsapp.status).toBe('CONNECTED');
    expect(data.connections.whatsapp.phone).toBe('+91 93688 12047');
  });

  it('resolves Naina (Creator - @naina_850k) profile when requested via userId query or header', async () => {
    const req = new NextRequest('https://loyalties.space/api/connections?userId=fb_usr_naina_creator', {
      method: 'GET',
      headers: { 'x-user-id': 'fb_usr_naina_creator' },
    });

    const res = await GET(req);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.activeProfile.userId).toBe('fb_usr_naina_creator');
    expect(data.activeProfile.role).toBe('creator');
    expect(data.activeProfile.handle).toBe('@naina_850k');

    expect(data.connections.instagram.handle).toBe('@naina_850k');
    expect(data.connections.instagram.followers).toContain('850,000+');
    expect(data.connections.facebook.pageName).toBe('Naina Global Studio');
    expect(data.connections.whatsapp.phone).toBe('+91 98765 43210');
  });

  // =========================================================================
  // 2. POST /api/connections Action 'switch_profile'
  // =========================================================================
  it('switches active tenant profile and sets proper session cookies', async () => {
    // Switch to Naina
    const reqNaina = new NextRequest('https://loyalties.space/api/connections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'switch_profile', targetUserId: 'fb_usr_naina_creator' }),
    });

    const resNaina = await POST(reqNaina);
    expect(resNaina.status).toBe(200);

    const dataNaina = await resNaina.json();
    expect(dataNaina.success).toBe(true);
    expect(dataNaina.activeProfile.role).toBe('creator');
    expect(dataNaina.activeProfile.handle).toBe('@naina_850k');

    // Verify session cookies set on response
    const setCookieNaina = resNaina.headers.get('set-cookie');
    expect(setCookieNaina).toContain('swytch_active_tenant=fb_usr_naina_creator');
    expect(setCookieNaina).toContain('swytch_role=creator');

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
    const freshNainaToken = `EAAB_naina_new_token_${Date.now()}`;
    const initialAmberTokens = await userTokenBridge.getUserTokens('fb_usr_amber_owner');

    const updateReq = new NextRequest('https://loyalties.space/api/connections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'update_token',
        platform: 'instagram',
        rawToken: freshNainaToken,
        userId: 'fb_usr_naina_creator',
      }),
    });

    const updateRes = await POST(updateReq);
    expect(updateRes.status).toBe(200);

    const updateData = await updateRes.json();
    expect(updateData.success).toBe(true);
    expect(updateData.platform).toBe('instagram');

    // Confirm Naina received the updated token
    const updatedNainaTokens = await userTokenBridge.getUserTokens('fb_usr_naina_creator');
    expect(updatedNainaTokens.instagramToken).toBe(freshNainaToken);

    // Confirm Amber's tokens remain isolated and completely unchanged
    const currentAmberTokens = await userTokenBridge.getUserTokens('fb_usr_amber_owner');
    expect(currentAmberTokens.instagramToken).toBe(initialAmberTokens.instagramToken);
    expect(currentAmberTokens.instagramToken).not.toBe(freshNainaToken);
  });
});
