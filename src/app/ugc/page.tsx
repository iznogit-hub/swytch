'use client';

import React, { useState } from 'react';
import {
  Users,
  CheckCircle2,
  Share2,
  ExternalLink,
  Repeat,
  Heart,
  Instagram,
  Sparkles,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function UGCWallPage() {
  const [ugcPosts, setUgcPosts] = useState([
    {
      id: 'ugc_tag_1',
      caption: 'Got my Shining Tarot deck today and it arrived in 2 days! @amber @naina_850k love this so much ✨',
      username: 'priya_spiritual',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
      mediaType: 'IMAGE',
      permalink: 'https://instagram.com/p/C_test1',
      taggedAt: '25m ago',
      isApproved: false,
      likes: 142,
    },
    {
      id: 'ugc_tag_2',
      caption: 'Daily tarot reading using @shiningtarot card #7. Absolutely accurate vibes 🙏',
      username: 'mystic_rahul',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      mediaUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
      mediaType: 'VIDEO',
      permalink: 'https://instagram.com/p/C_test2',
      taggedAt: '2h ago',
      isApproved: true,
      likes: 389,
    },
    {
      id: 'ugc_tag_3',
      caption: 'Unboxing the luxury tarot bundle. The gold foil edges are insane! Tagging @naina_850k 🔮',
      username: 'tarot_with_ananya',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      mediaUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80',
      mediaType: 'IMAGE',
      permalink: 'https://instagram.com/p/C_test3',
      taggedAt: '5h ago',
      isApproved: false,
      likes: 512,
    },
  ]);

  const [repostingId, setRepostingId] = useState<string | null>(null);

  const handleApproveRepost = (id: string) => {
    setRepostingId(id);
    setTimeout(() => {
      setUgcPosts(
        ugcPosts.map((post) =>
          post.id === id ? { ...post, isApproved: true } : post
        )
      );
      setRepostingId(null);
      alert('Approved! Repost container created and queued for Amber + Naina 850k Story distribution.');
    }, 600);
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
                <Users className="h-5 w-5" />
              </div>
              <h1 className="text-xl font-bold text-white">UGC Tagged Wall & Repost Engine</h1>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Posts, Reels, and Stories where customers tagged @amber or @naina_850k (Feature 20: GET /{'{ig-user-id}'}/tags).
            </p>
          </div>

          <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-semibold">
            {ugcPosts.length} Tagged Posts Detected
          </span>
        </div>

        {/* UGC Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ugcPosts.map((post) => (
            <div
              key={post.id}
              className="rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden shadow-xl flex flex-col justify-between"
            >
              {/* Image Preview */}
              <div className="relative aspect-video w-full bg-zinc-900 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.mediaUrl})` }}
                />
                <div className="absolute top-3 right-3 rounded-full bg-black/60 backdrop-blur-md px-2.5 py-1 text-[10px] text-white flex items-center gap-1 font-semibold border border-white/10">
                  <Instagram className="h-3 w-3 text-pink-400" />
                  <span>{post.mediaType}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-6 w-6 rounded-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${post.userAvatar})` }}
                      />
                      <span className="text-xs font-bold text-white">@{post.username}</span>
                    </div>
                    <span className="text-[10px] text-zinc-500">{post.taggedAt}</span>
                  </div>

                  <p className="text-xs text-zinc-300 line-clamp-3 leading-relaxed">
                    {post.caption}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                    <Heart className="h-3.5 w-3.5 text-red-400 fill-red-400" /> {post.likes} likes
                  </span>

                  <button
                    onClick={() => handleApproveRepost(post.id)}
                    disabled={post.isApproved || repostingId === post.id}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                      post.isApproved
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_12px_rgba(139,92,246,0.3)]'
                    }`}
                  >
                    {post.isApproved ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Reposted
                      </>
                    ) : (
                      <>
                        <Repeat className="h-3.5 w-3.5" /> Approve Repost
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
