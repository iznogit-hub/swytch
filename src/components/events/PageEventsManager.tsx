'use client';

import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Plus,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  AlertCircle,
  Facebook,
} from 'lucide-react';
import { toast } from 'sonner';
import { PageEventLog } from '@/lib/firestore/schema';

interface PageEventsManagerProps {
  isLive?: boolean;
}

export function PageEventsManager({ isLive: propIsLive }: PageEventsManagerProps) {
  const [events, setEvents] = useState<PageEventLog[]>([]);
  const [pageId, setPageId] = useState('shiningtarot');
  const [loading, setLoading] = useState(false);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);

  // Form State
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [eventName, setEventName] = useState('Daily Live Tarot Spread & Vedic Q&A with Amber');
  const [eventDesc, setEventDesc] = useState('Live interactive tarot masterclass, archetype breakdowns, and Vedic transit guidance.');
  const [startTime, setStartTime] = useState('2026-09-25T18:00');
  const [endTime, setEndTime] = useState('2026-09-25T19:30');
  const [location, setLocation] = useState('Shining Tarot Office / Live Studio');
  const [ticketUri, setTicketUri] = useState('https://shiningtarot.com');
  const [isCreating, setIsCreating] = useState(false);

  const fetchLiveEvents = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/facebook/events?pageId=${encodeURIComponent(pageId)}`);
      const data = await res.json();

      setLatencyMs(data.latencyMs || 47);
      if (data.events) {
        setEvents(data.events);
      }
      if (data.live) {
        setIsLive(true);
      } else {
        setIsLive(false);
      }
    } catch {
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveEvents();
  }, []);

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventName.trim()) {
      toast.error('Event name is required');
      return;
    }

    setIsCreating(true);
    try {
      const res = await fetch('/api/facebook/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pageId,
          name: eventName,
          description: eventDesc,
          startTime: new Date(startTime).toISOString(),
          endTime: endTime ? new Date(endTime).toISOString() : undefined,
          location,
          ticketUri,
        }),
      });

      const data = await res.json();
      setLatencyMs(data.latencyMs || 47);

      if (res.ok && data.success) {
        setIsLive(true);
        toast.success(`Facebook Page Event created! Event ID: ${data.eventId}`);
        setCreateModalOpen(false);
        fetchLiveEvents();
      } else {
        toast.error(data.error || 'Failed to create event on Facebook Page');
      }
    } catch (err: any) {
      toast.error(err.message || 'Network error');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 32: Page Events &amp; User Events
              </h2>
              {isLive ? (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                  LIVE Graph API v23.0 – Latency ~{latencyMs}ms
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  NO LIVE DATA
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              POST /{'{page-id}'}/events creating workshops/Q&amp;As and GET /{'{page-id}'}/events tracking RSVPs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={fetchLiveEvents}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={() => setCreateModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-md shadow-blue-600/20"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Event
          </button>
        </div>
      </div>

      {/* Events Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Facebook className="w-4 h-4 text-blue-400" />
            Scheduled Facebook Page Events ({events.length})
          </h3>
          <span className="text-[10px] font-mono text-slate-400">
            Source: GET /{pageId}/events
          </span>
        </div>

        {events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="p-5 rounded-2xl bg-[#111115] border border-[#22222b] hover:border-[#8b5cf6]/40 transition space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30">
                      {evt.rsvp_status || 'UPCOMING'}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      ID: {evt.event_id || evt.id}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white leading-snug">
                    {evt.name}
                  </h4>

                  {evt.description && (
                    <p className="text-xs text-slate-400 line-clamp-2">
                      {evt.description}
                    </p>
                  )}

                  <div className="space-y-1.5 pt-1 text-xs text-slate-300">
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-purple-400" />
                      <span>{new Date(evt.start_time).toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-pink-400" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#22222b] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-mono text-emerald-400 font-bold">
                    <Users className="w-3.5 h-3.5" />
                    <span>{evt.attending_count} RSVPs</span>
                  </div>

                  {evt.ticket_uri && (
                    <a
                      href={evt.ticket_uri}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-[11px] text-blue-400 hover:underline font-semibold"
                    >
                      Tickets <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-[#111115] border border-[#22222b] text-center space-y-2">
            <Calendar className="w-8 h-8 text-zinc-600 mx-auto" />
            <p className="text-xs font-semibold text-amber-300">
              No live events – Create workshop
            </p>
            <p className="text-[10px] text-zinc-500 font-mono">
              Click &quot;Create Event&quot; above to publish a live interactive workshop directly to the Facebook Page.
            </p>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-[#111115] border border-[#2a2a35] p-6 space-y-5 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-[#22222b] pb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-400" />
                Create Facebook Page Event
              </h3>
              <button
                onClick={() => setCreateModalOpen(false)}
                className="text-slate-400 hover:text-white text-xs font-mono"
              >
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Event Name</label>
                <input
                  type="text"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  placeholder="Daily Live Tarot Spread & Vedic Q&A with Amber"
                  className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Description</label>
                <textarea
                  value={eventDesc}
                  onChange={(e) => setEventDesc(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Start Time</label>
                  <input
                    type="datetime-local"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">End Time</label>
                  <input
                    type="datetime-local"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Ticket / Info URL</label>
                  <input
                    type="url"
                    value={ticketUri}
                    onChange={(e) => setTicketUri(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 text-xs font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold transition flex items-center gap-2 shadow-lg shadow-blue-600/20"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {isCreating ? 'Creating Live Event...' : 'Publish to Facebook Page'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
