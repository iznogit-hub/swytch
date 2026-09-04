'use client';

import { isInstagramBrowser } from './instagram';

export const igRouter = {
  /**
   * Safe navigate within Instagram in-app browser without opening blocked popups
   */
  push(url: string) {
    if (typeof window === 'undefined') return;

    if (isInstagramBrowser()) {
      // Instagram WebView blocks window.open and struggles with async multi-tab routing.
      // Use in-place replace/href for seamless transition.
      window.location.replace(url);
    } else {
      window.location.href = url;
    }
  },

  /**
   * Safe replace for state preservation
   */
  replace(url: string) {
    if (typeof window === 'undefined') return;
    window.location.replace(url);
  },

  /**
   * Launch deep-link protocols like upi://pay without window.open
   */
  launchUPI(upiUri: string) {
    if (typeof window === 'undefined') return;
    // Instagram in-app browser handles upi:// scheme directly via top-level location.href
    window.location.href = upiUri;
  },

  /**
   * External link handler for Instagram in-app browser
   */
  openExternal(url: string, targetBlank = false) {
    if (typeof window === 'undefined') return;

    if (isInstagramBrowser() || !targetBlank) {
      window.location.href = url;
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  },

  isIG(): boolean {
    return isInstagramBrowser();
  },
};
