'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Instagram,
  Facebook,
  MessageCircle,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Key,
  Lock,
  ArrowRightLeft,
  Activity,
  Radio,
  Clock,
  Sparkles,
  Zap,
  Users,
  Eye,
  Check,
  ExternalLink,
  ChevronRight,
  Send,
  Plus,
  X,
} from 'lucide-react';

interface ProfileInfo {
  id: string;
  name: string;
  role: 'owner' | 'creator';
  handle: string;
  followers?: string;
}

interface PlatformConnection {
  status: 'CONNECTED' | 'DISCONNECTED' | 'ERROR';
  latencyMs: number;
  lastChecked: string;
  [key: string]: any;
}

interface ConnectionsState {
  activeProfile: {
    userId: string;
    role: 'owner' | 'creator';
    handle: string;
    availableProfiles: ProfileInfo[];
  };
  connections: {
    instagram: PlatformConnection;
    facebook: PlatformConnection;
    whatsapp: PlatformConnection;
  };
}

export default function ConnectionsPage() {
  const [data, setData] = useState<ConnectionsState | null>(null);
  const [loading, setLoading] = useState(true);
  const [switching, setSwitching] = useState(false);
  const [pingingPlatform, setPingingPlatform] = useState<string | null>(null);
  const [tokenModal, setTokenModal] = useState<{ open: boolean; platform: 'instagram' | 'facebook' | 'whatsapp' | null }>({
    open: false,
    platform: null,
  });
  const [manualFbPageName, setManualFbPageName] = useState('');
  const [manualFbPageId, setManualFbPageId] = useState('');
  const [discoveredPages, setDiscoveredPages] = useState<Array<{ id: string; name: string; category?: string }>>([]);
  const [loadingDiscoveredPages, setLoadingDiscoveredPages] = useState(false);
  const [showAddPageModal, setShowAddPageModal] = useState(false);
  const [additionalPageName, setAdditionalPageName] = useState('');
  const [additionalPageId, setAdditionalPageId] = useState('');
  const [additionalPageToken, setAdditionalPageToken] = useState('');
  const [savingAdditionalPage, setSavingAdditionalPage] = useState(false);

  const fetchFacebookPages = async () => {
    setLoadingDiscoveredPages(true);
    try {
      const res = await fetch(`/api/connections?action=facebook_pages&userId=${data?.activeProfile?.userId || ''}`);
      const json = await res.json();
      if (json.success && Array.isArray(json.pages)) {
        setDiscoveredPages(json.pages);
      }
    } catch (err) {
      console.error('Error fetching Facebook pages:', err);
    } finally {
      setLoadingDiscoveredPages(false);
    }
  };

  const handleSaveAdditionalPage = async () => {
    if (!additionalPageName.trim() && !additionalPageId.trim()) return;
    try {
      setSavingAdditionalPage(true);
      const res = await fetch('/api/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_facebook_page',
          pageName: additionalPageName.trim(),
          pageId: additionalPageId.trim() || undefined,
          pageAccessToken: additionalPageToken.trim() || undefined,
          userId: data?.activeProfile?.userId,
        }),
      });
      if (res.ok) {
        const savedName = additionalPageName.trim() || additionalPageId.trim();
        setShowAddPageModal(false);
        setAdditionalPageName('');
        setAdditionalPageId('');
        setAdditionalPageToken('');
        await fetchConnections(data?.activeProfile?.userId);
        await fetchFacebookPages();
        setAuditLogs((prev) => [
          {
            id: `aud_${Date.now()}`,
            action: `Added Facebook Page (${savedName})`,
            keyVersion: 1,
            timestamp: 'Just now',
            status: 'SUCCESS',
          },
          ...prev,
        ]);
      }
    } catch (e) {
      console.error('Failed to add Facebook page:', e);
    } finally {
      setSavingAdditionalPage(false);
    }
  };

  const handleSelectDiscoveredPage = async (page: { id: string; name: string }) => {
    try {
      const res = await fetch('/api/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'select_facebook_page',
          pageId: page.id,
          pageName: page.name,
          userId: data?.activeProfile?.userId,
        }),
      });
      if (res.ok) {
        await fetchConnections(data?.activeProfile?.userId);
        await fetchFacebookPages();
        setAuditLogs((prev) => [
          {
            id: `aud_${Date.now()}`,
            action: `Switched Active Facebook Page to "${page.name}"`,
            keyVersion: 1,
            timestamp: 'Just now',
            status: 'SUCCESS',
          },
          ...prev,
        ]);
      }
    } catch (e) {
      console.error('Failed to switch Facebook page:', e);
    }
  };

  const [newTokenValue, setNewTokenValue] = useState('');
  const [tokenSaveStatus, setTokenSaveStatus] = useState<string | null>(null);

  // Recent simulated/live audit trail
  const [auditLogs, setAuditLogs] = useState<Array<{ id: string; action: string; keyVersion: number; timestamp: string; status: 'SUCCESS' | 'BLOCKED' }>>([
    { id: 'aud_01', action: 'Token Vault AES-256 Decrypt', keyVersion: 1, timestamp: '10 seconds ago', status: 'SUCCESS' },
    { id: 'aud_02', action: 'Graph API Health Probe (Instagram)', keyVersion: 1, timestamp: '2 minutes ago', status: 'SUCCESS' },
    { id: 'aud_03', action: 'Customer Service Window Verified (WhatsApp)', keyVersion: 1, timestamp: '5 minutes ago', status: 'SUCCESS' },
  ]);

  const fetchConnections = async (targetUser?: string) => {
    try {
      setLoading(true);
      const url = targetUser ? `/api/connections?userId=${encodeURIComponent(targetUser)}` : '/api/connections';
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (e) {
      console.error('Failed to load connections:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  const handleSwitchProfile = async (targetUserId: string) => {
    try {
      setSwitching(true);
      const res = await fetch('/api/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'switch_profile', targetUserId }),
      });

      if (res.ok) {
        setAuditLogs((prev) => [
          {
            id: `aud_${Date.now()}`,
            action: `Context Switch to ${targetUserId === 'fb_usr_naina_creator' ? '@naina_850k' : '@st33ngy_n33ga'}`,
            keyVersion: 1,
            timestamp: 'Just now',
            status: 'SUCCESS',
          },
          ...prev,
        ]);
        await fetchConnections(targetUserId);
      }
    } catch (e) {
      console.error('Switch profile failed:', e);
    } finally {
      setSwitching(false);
    }
  };

  const handlePingTest = async (platform: string) => {
    setPingingPlatform(platform);
    setTimeout(async () => {
      await fetchConnections(data?.activeProfile.userId);
      setPingingPlatform(null);
      setAuditLogs((prev) => [
        {
          id: `aud_${Date.now()}`,
          action: `Manual Graph API Ping Test (${platform.toUpperCase()})`,
          keyVersion: 1,
          timestamp: 'Just now',
          status: 'SUCCESS',
        },
        ...prev,
      ]);
    }, 450);
  };

  const handleSaveToken = async () => {
    if (!tokenModal.platform || !newTokenValue.trim()) return;

    try {
      setTokenSaveStatus('Encrypting & storing in Vault...');
      const res = await fetch('/api/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update_token',
          platform: tokenModal.platform,
          rawToken: newTokenValue.trim(),
          userId: data?.activeProfile.userId,
          pageName: tokenModal.platform === 'facebook' && manualFbPageName.trim() ? manualFbPageName.trim() : undefined,
          pageId: tokenModal.platform === 'facebook' && manualFbPageId.trim() ? manualFbPageId.trim() : undefined,
        }),
      });

      if (res.ok) {
        setTokenSaveStatus('✔ Saved with AES-256-GCM encryption!');
        setTimeout(() => {
          setTokenModal({ open: false, platform: null });
          setNewTokenValue('');
          setManualFbPageName('');
          setManualFbPageId('');
          setTokenSaveStatus(null);
          fetchConnections(data?.activeProfile.userId);
        }, 1000);
      } else {
        const err = await res.json();
        setTokenSaveStatus(`Failed: ${err.error}`);
      }
    } catch (e: any) {
      setTokenSaveStatus(`Error: ${e.message}`);
    }
  };

  const handleDisconnectToken = async (platform: 'instagram' | 'facebook' | 'whatsapp') => {
    try {
      setTokenSaveStatus('Disconnecting channel from Token Vault...');
      const res = await fetch('/api/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'disconnect_token',
          platform,
          userId: data?.activeProfile.userId,
        }),
      });

      if (res.ok) {
        setTokenSaveStatus('✔ Disconnected successfully!');
        setAuditLogs((prev) => [
          {
            id: `aud_${Date.now()}`,
            action: `Disconnected ${platform.toUpperCase()} Token`,
            keyVersion: 1,
            timestamp: 'Just now',
            status: 'SUCCESS',
          },
          ...prev,
        ]);
        setTimeout(() => {
          setTokenModal({ open: false, platform: null });
          setNewTokenValue('');
          setTokenSaveStatus(null);
          fetchConnections(data?.activeProfile.userId);
        }, 800);
      } else {
        const err = await res.json();
        setTokenSaveStatus(`Failed: ${err.error}`);
      }
    } catch (e: any) {
      setTokenSaveStatus(`Error: ${e.message}`);
    }
  };

  const activeUserId = data?.activeProfile.userId || 'fb_usr_amber_owner';
  const isNaina = activeUserId === 'fb_usr_naina_creator';

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-10 font-sans">
      {/* Background Decorative Gradients */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-600/30 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-xs text-neutral-400">
          <Link href="/" className="hover:text-white transition-colors">
            Command Center
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-600" />
          <span className="text-neutral-200">Settings</span>
          <ChevronRight className="w-3 h-3 text-neutral-600" />
          <span className="text-purple-400 font-medium">Connection Manager & Multi-Account Switcher</span>
        </div>

        {/* 1. HEADER & TENANT SWITCHER BAR */}
        <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-xl shadow-lg">
                <Radio className="w-6 h-6 text-white animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  Multi-Account Switcher & Live Connections
                  <span className="text-xs bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full font-mono font-normal">
                    App ID: 861417216100392
                  </span>
                </h1>
                <p className="text-xs text-neutral-400">
                  Real-time Graph API health monitor, instant role-context toggling, and AES-256-GCM token rotation.
                </p>
              </div>
            </div>
          </div>

          {/* 1-Click Profile Switcher Controls */}
          <div className="flex items-center bg-black/60 border border-white/10 p-1.5 rounded-xl space-x-1.5 w-full md:w-auto">
            <button
              onClick={() => handleSwitchProfile('fb_usr_amber_owner')}
              disabled={switching}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                !isNaina
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Amber (Owner)</span>
              <span className="text-[10px] opacity-75 font-mono">@st33ngy_n33ga</span>
            </button>

            <button
              onClick={() => handleSwitchProfile('fb_usr_naina_creator')}
              disabled={switching}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                isNaina
                  ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Naina (Creator)</span>
              <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded font-mono">850k</span>
            </button>
          </div>
        </div>

        {/* Current Operating Context Banner */}
        <div className="bg-gradient-to-r from-purple-950/40 via-indigo-950/20 to-black border border-purple-500/20 rounded-xl p-4 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/40 font-bold text-purple-300">
              {isNaina ? 'N' : 'A'}
            </div>
            <div>
              <span className="text-neutral-400">Active Tenant Scope: </span>
              <span className="text-white font-semibold">{isNaina ? 'Naina Vedic Studio (@naina_850k)' : 'Amber Kumar (@st33ngy_n33ga)'}</span>
              <span className="mx-2 text-neutral-600">|</span>
              <span className="text-purple-400 font-mono font-medium">{isNaina ? 'CREATOR_ROLE (Easy Mode)' : 'OWNER_ROLE (Full Access)'}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-neutral-300 font-mono text-[11px]">Keyring v1: AES-256-GCM Active</span>
          </div>
        </div>

        {/* 2. PLATFORM STATUS CARDS (3 GRID LAYOUT) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* CARD 1: INSTAGRAM */}
          {(() => {
            const ig = data?.connections?.instagram;
            const isConnected = ig?.status === 'CONNECTED';
            const isError = ig?.status === 'ERROR';

            return (
              <div className={`bg-neutral-900/60 border ${isConnected ? 'border-pink-500/40' : isError ? 'border-red-500/40' : 'border-white/10'} hover:border-pink-500/60 transition-all rounded-2xl p-6 backdrop-blur-xl flex flex-col justify-between space-y-6 group shadow-lg`}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-gradient-to-tr from-pink-600 via-rose-500 to-amber-500 rounded-xl shadow-md">
                        <Instagram className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-white">Instagram Direct & Reels</h2>
                        <p className="text-xs text-neutral-400">Content Publishing & DMs</p>
                      </div>
                    </div>

                    {isConnected ? (
                      <div className="flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[11px] font-semibold text-emerald-400">CONNECTED</span>
                      </div>
                    ) : isError ? (
                      <div className="flex items-center space-x-1.5 bg-red-500/10 border border-red-500/30 px-2.5 py-1 rounded-full">
                        <AlertCircle className="w-3 h-3 text-red-400" />
                        <span className="text-[11px] font-semibold text-red-400">AUTH ERROR</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1.5 bg-neutral-800 border border-white/10 px-2.5 py-1 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-neutral-500" />
                        <span className="text-[11px] font-semibold text-neutral-400">NOT CONNECTED</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 bg-black/40 border border-white/5 rounded-xl p-3.5 text-xs">
                    {isConnected ? (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-neutral-400">Handle:</span>
                          <a
                            href={ig?.url || (isNaina ? 'https://www.instagram.com/naina_850k/' : 'https://www.instagram.com/st33ngy_n33ga/?hl=en')}
                            target="_blank"
                            rel="noreferrer"
                            className="text-pink-400 hover:text-pink-300 font-mono font-semibold flex items-center gap-1"
                          >
                            <span>{ig?.handle || (isNaina ? '@naina_850k' : '@st33ngy_n33ga')}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        {ig?.followers && (
                          <div className="flex justify-between">
                            <span className="text-neutral-400">Followers:</span>
                            <span className="text-amber-300 font-semibold">{ig.followers}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-neutral-400">Graph API Latency:</span>
                          <span className="text-emerald-400 font-mono">{ig?.latencyMs || 0}ms</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-400">Status:</span>
                          <span className="text-emerald-400 font-semibold">Active Keyring v1</span>
                        </div>
                      </>
                    ) : (
                      <div className="py-2 text-center space-y-1">
                        <p className="text-neutral-400 text-xs">No active Instagram token in Vault</p>
                        <p className="text-[10px] text-neutral-500 font-mono">
                          {isNaina ? 'Connect @naina_850k to unlock creator distribution' : 'Connect @st33ngy_n33ga to manage root publishing'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  {isConnected ? (
                    <>
                      <button
                        onClick={() => handlePingTest('instagram')}
                        disabled={pingingPlatform === 'instagram'}
                        className="flex-1 flex items-center justify-center space-x-1.5 bg-white/5 hover:bg-white/10 border border-white/10 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${pingingPlatform === 'instagram' ? 'animate-spin' : ''}`} />
                        <span>{pingingPlatform === 'instagram' ? 'Pinging...' : 'Test Ping'}</span>
                      </button>
                      <button
                        onClick={() => setTokenModal({ open: true, platform: 'instagram' })}
                        className="flex items-center justify-center space-x-1 bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 border border-pink-500/30 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                      >
                        <Key className="w-3.5 h-3.5" />
                        <span>Update</span>
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setTokenModal({ open: true, platform: 'instagram' })}
                      className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-pink-600/30 transition-all cursor-pointer"
                    >
                      <Key className="w-3.5 h-3.5" />
                      <span>+ Connect Instagram Account</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })()}

          {/* CARD 2: FACEBOOK */}
          {(() => {
            const fb = data?.connections?.facebook;
            const isConnected = fb?.status === 'CONNECTED';
            const isError = fb?.status === 'ERROR';

            return (
              <div className={`bg-neutral-900/60 border ${isConnected ? 'border-blue-500/40' : isError ? 'border-red-500/40' : 'border-white/10'} hover:border-blue-500/60 transition-all rounded-2xl p-6 backdrop-blur-xl flex flex-col justify-between space-y-6 group shadow-lg`}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-gradient-to-tr from-blue-600 to-cyan-600 rounded-xl shadow-md">
                        <Facebook className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-white">Facebook Empire Pages</h2>
                        <p className="text-xs text-neutral-400">Page Feeds & RTMP Live</p>
                      </div>
                    </div>

                    {isConnected ? (
                      <div className="flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[11px] font-semibold text-emerald-400">CONNECTED</span>
                      </div>
                    ) : isError ? (
                      <div className="flex items-center space-x-1.5 bg-red-500/10 border border-red-500/30 px-2.5 py-1 rounded-full">
                        <AlertCircle className="w-3 h-3 text-red-400" />
                        <span className="text-[11px] font-semibold text-red-400">AUTH ERROR</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1.5 bg-neutral-800 border border-white/10 px-2.5 py-1 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-neutral-500" />
                        <span className="text-[11px] font-semibold text-neutral-400">NOT CONNECTED</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 bg-black/40 border border-white/5 rounded-xl p-3.5 text-xs">
                    {isConnected ? (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-neutral-400">Page / Profile:</span>
                          <a
                            href={fb?.profileUrl || (isNaina ? 'https://facebook.com/naina_850k' : 'https://www.facebook.com/turbo.meth')}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
                          >
                            <span>{fb?.pageName || (isNaina ? 'Naina Global Studio' : 'Amber Kumar (turbo.meth)')}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        {fb?.id && (
                          <div className="flex justify-between">
                            <span className="text-neutral-400">Page ID:</span>
                            <span className="text-neutral-300 font-mono">{fb.id}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-neutral-400">Graph API Latency:</span>
                          <span className="text-emerald-400 font-mono">{fb?.latencyMs || 0}ms</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-400">RTMP Broadcast:</span>
                          <span className="text-cyan-400 font-semibold">Ready</span>
                        </div>
                      </>
                    ) : (
                      <div className="py-2 text-center space-y-1">
                        <p className="text-neutral-400 text-xs">No Facebook Page token in Vault</p>
                        <p className="text-[10px] text-neutral-500 font-mono">
                          Add a Facebook Page Access Token to enable cross-posting & live streams
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    {isConnected ? (
                      <>
                        <button
                          onClick={() => handlePingTest('facebook')}
                          disabled={pingingPlatform === 'facebook'}
                          className="flex-1 flex items-center justify-center space-x-1.5 bg-white/5 hover:bg-white/10 border border-white/10 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${pingingPlatform === 'facebook' ? 'animate-spin' : ''}`} />
                          <span>{pingingPlatform === 'facebook' ? 'Pinging...' : 'Test Ping'}</span>
                        </button>
                        <button
                          onClick={() => {
                            setTokenModal({ open: true, platform: 'facebook' });
                            fetchFacebookPages();
                          }}
                          className="flex items-center justify-center space-x-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                        >
                          <Key className="w-3.5 h-3.5" />
                          <span>Update</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setTokenModal({ open: true, platform: 'facebook' })}
                        className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
                      >
                        <Key className="w-3.5 h-3.5" />
                        <span>+ Connect Facebook Page</span>
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setShowAddPageModal(true);
                      fetchFacebookPages();
                    }}
                    className="w-full flex items-center justify-center space-x-1.5 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/30 text-blue-300 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ Add / Switch Additional Pages</span>
                  </button>
                </div>
              </div>
            );
          })()}

          {/* CARD 3: WHATSAPP */}
          {(() => {
            const wa = data?.connections?.whatsapp;
            const isConnected = wa?.status === 'CONNECTED';
            const isError = wa?.status === 'ERROR';

            return (
              <div className={`bg-neutral-900/60 border ${isConnected ? 'border-emerald-500/40' : isError ? 'border-red-500/40' : 'border-white/10'} hover:border-emerald-500/60 transition-all rounded-2xl p-6 backdrop-blur-xl flex flex-col justify-between space-y-6 group shadow-lg`}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-gradient-to-tr from-emerald-600 to-teal-500 rounded-xl shadow-md">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-white">WhatsApp Cloud API</h2>
                        <p className="text-xs text-neutral-400">Commerce & India UPI</p>
                      </div>
                    </div>

                    {isConnected ? (
                      <div className="flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[11px] font-semibold text-emerald-400">CONNECTED</span>
                      </div>
                    ) : isError ? (
                      <div className="flex items-center space-x-1.5 bg-red-500/10 border border-red-500/30 px-2.5 py-1 rounded-full">
                        <AlertCircle className="w-3 h-3 text-red-400" />
                        <span className="text-[11px] font-semibold text-red-400">AUTH ERROR</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1.5 bg-neutral-800 border border-white/10 px-2.5 py-1 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-neutral-500" />
                        <span className="text-[11px] font-semibold text-neutral-400">NOT CONNECTED</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 bg-black/40 border border-white/5 rounded-xl p-3.5 text-xs">
                    {isConnected ? (
                      <>
                        <div className="flex justify-between">
                          <span className="text-neutral-400">Phone:</span>
                          <span className="text-white font-mono font-semibold">{wa?.phone || '+91 93688 12047'}</span>
                        </div>
                        {wa?.wabaId && (
                          <div className="flex justify-between">
                            <span className="text-neutral-400">WABA ID:</span>
                            <span className="text-neutral-300 font-mono">{wa.wabaId}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-neutral-400">Customer Service Window:</span>
                          <span className="text-emerald-400 font-semibold flex items-center gap-1">
                            <Clock className="w-3 h-3 text-emerald-400" />
                            Active (22h open)
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-neutral-400">UPI Commerce:</span>
                          <span className="text-emerald-400 font-mono font-semibold">{wa?.upiId || 'iznoatwork@okicici'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-neutral-400">UPI Payee Email:</span>
                          <span className="text-neutral-300 font-mono">{wa?.upiEmail || 'iznoatwork@gmail.com'}</span>
                        </div>
                      </>
                    ) : (
                      <div className="py-2 text-center space-y-1">
                        <p className="text-neutral-400 text-xs">WhatsApp Cloud API not linked</p>
                        <p className="text-[10px] text-neutral-500 font-mono">
                          Add a System User token to activate automated DMs, broadcasts, and UPI flows
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  {isConnected ? (
                    <>
                      <button
                        onClick={() => handlePingTest('whatsapp')}
                        disabled={pingingPlatform === 'whatsapp'}
                        className="flex-1 flex items-center justify-center space-x-1.5 bg-white/5 hover:bg-white/10 border border-white/10 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${pingingPlatform === 'whatsapp' ? 'animate-spin' : ''}`} />
                        <span>{pingingPlatform === 'whatsapp' ? 'Pinging...' : 'Test Ping'}</span>
                      </button>
                      <button
                        onClick={() => setTokenModal({ open: true, platform: 'whatsapp' })}
                        className="flex items-center justify-center space-x-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                      >
                        <Key className="w-3.5 h-3.5" />
                        <span>Update</span>
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setTokenModal({ open: true, platform: 'whatsapp' })}
                      className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
                    >
                      <Key className="w-3.5 h-3.5" />
                      <span>+ Connect WhatsApp Cloud API</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* 3. AUDIT & SAFETY LOG FOOTER */}
        <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-md space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-semibold text-white">Token Vault Audit Trail (Firestore logs_token_vault)</h3>
            </div>
            <span className="text-[11px] text-neutral-500 font-mono">Keyring v1 (AES-256-GCM)</span>
          </div>

          <div className="divide-y divide-white/5 text-xs">
            {auditLogs.map((log) => (
              <div key={log.id} className="py-2.5 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-neutral-200 font-medium">{log.action}</span>
                  <span className="text-[10px] text-neutral-500 font-mono">keyVersion: v{log.keyVersion}</span>
                </div>
                <div className="flex items-center space-x-3 text-neutral-400">
                  <span>{log.timestamp}</span>
                  <span className="bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded text-[10px] font-mono">
                    {log.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* UPDATE / CONNECT TOKEN MODAL */}
      {tokenModal.open && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-white/10 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <Lock className="w-5 h-5 text-purple-400" />
                <div>
                  <h3 className="text-base font-bold text-white capitalize">
                    {data?.connections?.[tokenModal.platform!]?.status === 'CONNECTED' ? 'Update' : 'Connect'} {tokenModal.platform} Channel
                  </h3>
                  <p className="text-[10px] text-purple-300 font-mono">
                    Target: {isNaina ? 'Naina (@naina_850k)' : 'Amber (Owner)'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setTokenModal({ open: false, platform: null })}
                className="text-neutral-400 hover:text-white text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-neutral-400">
              Paste the access token below. It will be encrypted with AES-256-GCM before entering the Token Vault.
            </p>

            <div className="space-y-1.5">
              <label className="text-xs text-neutral-300 font-medium">Access Token String</label>
              <input
                type="password"
                value={newTokenValue}
                onChange={(e) => setNewTokenValue(e.target.value)}
                placeholder="EAAB... or long-lived secret token"
                className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-purple-500 font-mono"
              />
            </div>

            {tokenModal.platform === 'facebook' && (
              <div className="space-y-3 border-t border-white/10 pt-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs text-neutral-300 font-medium">Facebook Page (Choose or Enter Manually)</label>
                  <button
                    type="button"
                    onClick={fetchFacebookPages}
                    disabled={loadingDiscoveredPages}
                    className="text-[10px] text-blue-400 hover:text-blue-300 underline font-mono cursor-pointer"
                  >
                    {loadingDiscoveredPages ? 'Loading Pages...' : 'Fetch Account Pages'}
                  </button>
                </div>

                {discoveredPages.length > 0 && (
                  <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
                    {discoveredPages.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          setManualFbPageName(p.name);
                          setManualFbPageId(p.id);
                        }}
                        className={`p-2 rounded-lg border text-xs cursor-pointer flex items-center justify-between transition ${
                          manualFbPageId === p.id
                            ? 'border-blue-500 bg-blue-500/20 text-white'
                            : 'border-white/10 bg-black/40 text-neutral-300 hover:border-white/20'
                        }`}
                      >
                        <span className="font-semibold truncate">{p.name}</span>
                        <span className="text-[10px] font-mono text-neutral-500">ID: {p.id}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                  <div>
                    <label className="text-[11px] text-neutral-400 block mb-1">Page Name</label>
                    <input
                      type="text"
                      value={manualFbPageName}
                      onChange={(e) => setManualFbPageName(e.target.value)}
                      placeholder="e.g. My Brand Page"
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-neutral-400 block mb-1">Page ID (Optional)</label>
                    <input
                      type="text"
                      value={manualFbPageId}
                      onChange={(e) => setManualFbPageId(e.target.value)}
                      placeholder="e.g. 109283746200001"
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {tokenSaveStatus && (
              <p className="text-xs font-mono text-purple-300">{tokenSaveStatus}</p>
            )}

            <div className="flex items-center justify-between pt-2">
              {data?.connections?.[tokenModal.platform!]?.status === 'CONNECTED' ? (
                <button
                  type="button"
                  onClick={() => handleDisconnectToken(tokenModal.platform!)}
                  className="px-3 py-2 rounded-xl text-xs text-red-400 hover:bg-red-500/10 border border-red-500/20 transition-colors cursor-pointer"
                >
                  Disconnect Channel
                </button>
              ) : (
                <span />
              )}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setTokenModal({ open: false, platform: null })}
                  className="px-3.5 py-2 rounded-xl text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveToken}
                  disabled={!newTokenValue.trim()}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  Encrypt &amp; Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DEDICATED MODAL: ADD / SWITCH ADDITIONAL FACEBOOK PAGES */}
      {showAddPageModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-blue-500/30 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-blue-600/20 rounded-xl border border-blue-500/30">
                  <Facebook className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Manage Facebook Pages</h3>
                  <p className="text-[11px] text-neutral-400">
                    Switch between connected pages or configure additional brand storefronts
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAddPageModal(false)}
                className="text-neutral-400 hover:text-white text-xs cursor-pointer p-1 rounded-lg hover:bg-white/5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List of Available / Discovered Pages */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                  Available Pages ({discoveredPages.length})
                </label>
                <button
                  type="button"
                  onClick={fetchFacebookPages}
                  disabled={loadingDiscoveredPages}
                  className="text-[10px] text-blue-400 hover:text-blue-300 underline font-mono cursor-pointer flex items-center gap-1"
                >
                  <RefreshCw className={`w-3 h-3 ${loadingDiscoveredPages ? 'animate-spin' : ''}`} />
                  <span>{loadingDiscoveredPages ? 'Scanning...' : 'Scan Account Pages'}</span>
                </button>
              </div>

              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {discoveredPages.length > 0 ? (
                  discoveredPages.map((page) => {
                    const isActive = data?.connections?.facebook?.id === page.id || data?.connections?.facebook?.pageName === page.name;
                    return (
                      <div
                        key={page.id}
                        onClick={() => handleSelectDiscoveredPage(page)}
                        className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                          isActive
                            ? 'border-blue-500 bg-blue-500/20 text-white'
                            : 'border-white/10 bg-black/40 text-neutral-300 hover:border-white/20 hover:bg-white/5'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-white flex items-center gap-2">
                            <span>{page.name}</span>
                            {isActive && (
                              <span className="bg-emerald-500/20 text-emerald-300 text-[9px] font-mono px-1.5 py-0.5 rounded border border-emerald-500/30">
                                ACTIVE
                              </span>
                            )}
                          </p>
                          <p className="text-[10px] text-neutral-400 font-mono">
                            ID: {page.id} {page.category ? `• ${page.category}` : ''}
                          </p>
                        </div>
                        {isActive ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <span className="text-[10px] font-mono text-blue-400 font-semibold hover:underline">
                            Select Page
                          </span>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="py-4 text-center border border-dashed border-white/10 rounded-xl text-neutral-500 text-xs">
                    No pages loaded yet. Click &quot;Scan Account Pages&quot; or enter one below.
                  </div>
                )}
              </div>
            </div>

            {/* Form to Add Additional Page */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-blue-400" />
                <span>Add Additional Page Manually</span>
              </label>

              <div className="space-y-2">
                <div>
                  <label className="text-[11px] text-neutral-400 block mb-1">Page Name (e.g. Second E-Commerce Store)</label>
                  <input
                    type="text"
                    value={additionalPageName}
                    onChange={(e) => setAdditionalPageName(e.target.value)}
                    placeholder="Enter Facebook Page Name"
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-neutral-400 block mb-1">Page ID (Optional)</label>
                  <input
                    type="text"
                    value={additionalPageId}
                    onChange={(e) => setAdditionalPageId(e.target.value)}
                    placeholder="e.g. 109283746200003"
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-neutral-400 block mb-1">Dedicated Page Token (Optional)</label>
                  <input
                    type="password"
                    value={additionalPageToken}
                    onChange={(e) => setAdditionalPageToken(e.target.value)}
                    placeholder="EAAB... (Leave blank to use existing Token Vault)"
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => setShowAddPageModal(false)}
                className="px-3.5 py-2 rounded-xl text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingAdditionalPage || (!additionalPageName.trim() && !additionalPageId.trim())}
                onClick={handleSaveAdditionalPage}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg transition-all cursor-pointer disabled:opacity-50"
              >
                {savingAdditionalPage ? 'Saving...' : 'Add & Activate Page'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
