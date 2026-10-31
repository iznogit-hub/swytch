export interface DeskItem {
  title: string;
  detail: string;
  href: string;
}

export interface DeskRecord {
  title: string;
  lede: string;
  items: DeskItem[];
}

export const DESKS: Record<string, DeskRecord> = {
  "/advisor": {
    "title": "Strategic Business Advisor",
    "lede": "This desk is part of the house. Nothing sends until an account is connected. Live counts are not shown here.",
    "items": [
      {
        "title": "Strategic Business Advisor",
        "detail": "Opened from the house desk. No private keys are shown on this page.",
        "href": ""
      }
    ]
  },
  "/niche/[id]/demo": {
    "title": "demo",
    "lede": "This desk is part of the house. Nothing sends until an account is connected. Live counts are not shown here.",
    "items": [
      {
        "title": "demo",
        "detail": "Opened from the house desk. No private keys are shown on this page.",
        "href": ""
      }
    ]
  },
  "/niche/[id]": {
    "title": "id",
    "lede": "This desk is part of the house. Nothing sends until an account is connected. Live counts are not shown here.",
    "items": [
      {
        "title": "id",
        "detail": "Opened from the house desk. No private keys are shown on this page.",
        "href": ""
      }
    ]
  },
  "/settings/brands": {
    "title": "Product &amp; Multi-Brand Engine",
    "lede": "Self-serve manager for Pages, WhatsApp, and Instagram. Account connections stay on the server.",
    "items": [
      {
        "title": "Product &amp; Multi-Brand Engine",
        "detail": "Opened from the house desk. No private keys are shown on this page.",
        "href": ""
      }
    ]
  },
  "/auth/login": {
    "title": "Sign In to the house OS",
    "lede": "Centralized distribution network for Shining Tarot. Access Collab publishing, Meta the desk Brain, and real-time telemetry.",
    "items": [
      {
        "title": "Sign In to the house OS",
        "detail": "Opened from the house desk. No private keys are shown on this page.",
        "href": ""
      }
    ]
  },
  "/blog/[slug]": {
    "title": "slug",
    "lede": "Tap here to unlock a premium personalized fortune reading instantly.",
    "items": [
      {
        "title": "slug",
        "detail": "Opened from the house desk. No private keys are shown on this page.",
        "href": ""
      }
    ]
  },
  "/explore/[slug]": {
    "title": "slug",
    "lede": "Tap here to unlock a premium personalized fortune reading instantly.",
    "items": [
      {
        "title": "slug",
        "detail": "Opened from the house desk. No private keys are shown on this page.",
        "href": ""
      }
    ]
  },
  "/settings/connections": {
    "title": "Multi-Account Switcher & Live Connections",
    "lede": "Real-time Graph API health monitor, instant role-context toggling, and AES-256-GCM token rotation.",
    "items": [
      {
        "title": "Multi-Account Switcher & Live Connections",
        "detail": "Opened from the house desk. No private keys are shown on this page.",
        "href": ""
      }
    ]
  },
  "/settings/knowledge-base": {
    "title": "Meta the desk Knowledge Base Versioning",
    "lede": "Manage truth sources & catalog groundings fed into the house desk 70B prompt context.",
    "items": [
      {
        "title": "Meta the desk Knowledge Base Versioning",
        "detail": "Opened from the house desk. No private keys are shown on this page.",
        "href": ""
      }
    ]
  },
  "/vip/[handle]": {
    "title": "Scale 10x With The",
    "lede": "You received this VIP invitation link from",
    "items": [
      {
        "title": "Scale 10x With The",
        "detail": "Opened from the house desk. No private keys are shown on this page.",
        "href": ""
      }
    ]
  }
};
