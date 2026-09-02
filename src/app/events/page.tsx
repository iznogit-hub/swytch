'use client';

import React, { useState } from 'react';
import {
  Calendar,
  Plus,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { metaGraph } from '@/lib/meta-graph';

export default function EventsPage() {
  const [events, setEvents] = useState([
    {
      id: 'evt_1',
      name: 'Live Interactive Tarot Workshop & Q&A',
      startTime: 'Thu, Sep 10, 2026 • 6:00 PM IST',
      location: 'SWYTCH Live Studio (Facebook Page + Group)',
      description: 'Join Amber and Naina 850k for an exclusive deep dive into 78-card archetypes and live audience readings.',
      rsvpCount: 142,
    },
    {
      id: 'evt_2',
      name: 'Vedic Kundli & Planetary Shifts Seminar',
      startTime: 'Sun, Sep 20, 2026 • 7:30 PM IST',
      location: 'Facebook Live Event',
      description: 'Interactive breakdown of major planetary transits and customized remedial gemstones.',
      rsvpCount: 89,
    },
  ]);

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [eventName, setEventName] = useState('');
  const [eventTime, setEventTime] = useState('2026-09-25T18:00');
  const [eventLocation, setEventLocation] = useState('Facebook Live Event');
  const [eventDesc, setEventDesc] = useState('');
  const [creating, setCreating] = useState(false);

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventName.trim()) return;

    setCreating(true);
    const res = await metaGraph.createPageEvent('fb_p1', {
      name: eventName,
      description: eventDesc,
      startTime: eventTime,
      location: eventLocation,
    });

    setEvents([
      {
        id: res.eventId,
        name: eventName,
        startTime: eventTime,
        location: eventLocation,
        description: eventDesc,
        rsvpCount: 1,
      },
      ...events,
    ]);

    setCreating(false);
    setCreateModalOpen(false);
    setEventName('');
    setEventDesc('');
    alert('Event created and published to Facebook Page!');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-violet-600/20 text-violet-400">
                <Calendar className="h-5 w-5" />
              </div>
              <h1 className="text-xl font-bold text-white">Facebook Page Events Manager (Feature 32)</h1>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Create, publish, and track RSVPs for online workshops, live streams, and community sessions.
            </p>
          </div>

          <button
            onClick={() => setCreateModalOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-lg hover:bg-violet-500 transition"
          >
            <Plus className="h-4 w-4" /> Create Facebook Event
          </button>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((evt) => (
            <div
              key={evt.id}
              className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20 px-2.5 py-0.5 text-[10px] font-bold">
                    Official Page Event
                  </span>
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" /> {evt.rsvpCount} RSVPs
                  </span>
                </div>

                <h2 className="text-base font-bold text-white leading-snug">{evt.name}</h2>
                <p className="text-xs text-zinc-400 leading-relaxed">{evt.description}</p>
              </div>

              <div className="pt-4 border-t border-zinc-800 space-y-1.5 text-xs text-zinc-300">
                <div className="flex items-center gap-2 text-zinc-300 font-medium">
                  <Clock className="h-3.5 w-3.5 text-violet-400" />
                  <span>{evt.startTime}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                  <span>{evt.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create Event Modal */}
        {createModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-[#121217] p-6 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <h3 className="text-base font-bold text-white">Create New Page Event</h3>
                <button onClick={() => setCreateModalOpen(false)} className="text-zinc-500 hover:text-white">✕</button>
              </div>

              <form onSubmit={handleCreateEvent} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-zinc-300">Event Title</label>
                  <input
                    type="text"
                    required
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    placeholder="e.g. Masterclass: Tarot for Modern Creators"
                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-zinc-100 focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-zinc-300">Start Time</label>
                    <input
                      type="datetime-local"
                      required
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2 text-zinc-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-zinc-300">Location</label>
                    <input
                      type="text"
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2 text-zinc-100"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-zinc-300">Description</label>
                  <textarea
                    rows={3}
                    value={eventDesc}
                    onChange={(e) => setEventDesc(e.target.value)}
                    placeholder="Event details..."
                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-zinc-100 focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setCreateModalOpen(false)}
                    className="px-3 py-2 rounded-xl text-zinc-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creating}
                    className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold"
                  >
                    {creating ? 'Publishing Event...' : 'Publish to Facebook Page'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
