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
    avatar: 'https://platform-lookaside.fbsbx.com/platform/profilepic/?asid=10227481109972449&height=50&width=50&ext=1791323507&hash=AftWtnv-qtb12YRoZNWv0Ohh',
    isOwner: true,
    selectedForPost: true,
  },
];

export const INITIAL_COMMENTS: CommentItem[] = [];

export const INITIAL_SCHEDULED_JOBS: ScheduledJob[] = [];
