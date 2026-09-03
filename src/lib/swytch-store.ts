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
    name: 'Amber Kumar (Owner)',
    handle: '@st33ngy_n33ga',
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

export const INITIAL_COMMENTS: CommentItem[] = [];

export const INITIAL_SCHEDULED_JOBS: ScheduledJob[] = [];
