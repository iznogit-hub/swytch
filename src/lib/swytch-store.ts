'use client';

import { useState, useEffect } from 'react';

export interface SWYTCHAccount {
  id: string;
  name: string;
  handle: string;
  followers: string;
  avatar: string;
  isOwner: boolean;
  selectedForPost: boolean;
}

export interface ScheduledJob {
  id: string;
  time: string;
  day: string;
  title: string;
  channel: string;
  status: 'Queued' | 'Scheduled' | 'Completed';
}

export interface CommentItem {
  id: string;
  username: string;
  text: string;
  time: string;
  isHidden: boolean;
  isSpam: boolean;
  autoDMSent: boolean;
}

export const INITIAL_ACCOUNTS: SWYTCHAccount[] = [
  {
    id: 'amber',
    name: 'Amber (Owner)',
    handle: '@amber',
    followers: '14.2k',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    isOwner: true,
    selectedForPost: true,
  },
  {
    id: 'naina_850k',
    name: 'Naina 850k',
    handle: '@naina_850k',
    followers: '852.4k',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    isOwner: false,
    selectedForPost: true,
  },
];

export const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 'c1',
    username: 'sarah_creator',
    text: 'link please! Want to test the automation flow 🚀',
    time: '2m ago',
    isHidden: false,
    isSpam: false,
    autoDMSent: true,
  },
  {
    id: 'c2',
    username: 'growth_dan',
    text: 'What is the price for the VIP bundle?',
    time: '8m ago',
    isHidden: false,
    isSpam: false,
    autoDMSent: true,
  },
  {
    id: 'c3',
    username: 'crypto_spambot_99',
    text: 'CLICK LINK IN BIO TO EARN $5000 FAST CRYPTO FLIP',
    time: '14m ago',
    isHidden: true,
    isSpam: true,
    autoDMSent: false,
  },
  {
    id: 'c4',
    username: 'elena_style',
    text: 'Can I get demo access for my team?',
    time: '26m ago',
    isHidden: false,
    isSpam: false,
    autoDMSent: true,
  },
];

export const INITIAL_SCHEDULED_JOBS: ScheduledJob[] = [
  {
    id: 'job_1',
    day: 'Mon 16 Sep',
    time: '09:00',
    title: 'Publish Weekly Growth Breakdown Reel',
    channel: 'Instagram Collab + Facebook Pages',
    status: 'Queued',
  },
  {
    id: 'job_2',
    day: 'Mon 16 Sep',
    time: '12:30',
    title: 'WhatsApp Broadcast: 850k VIP Drop Announcement',
    channel: 'WhatsApp Business API',
    status: 'Scheduled',
  },
  {
    id: 'job_3',
    day: 'Tue 17 Sep',
    time: '15:00',
    title: 'Token Vault AES Rotation & Health Check',
    channel: 'Token Vault Cron',
    status: 'Queued',
  },
  {
    id: 'job_4',
    day: 'Wed 18 Sep',
    time: '18:00',
    title: 'Unity Bubble Pop Game Telemetry Sync & Cleanup',
    channel: 'App Events API',
    status: 'Scheduled',
  },
];
