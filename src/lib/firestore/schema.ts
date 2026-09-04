/**
 * SWYTCH OS - Firestore Collections Schema Definition
 * App ID: 861417216100392
 * 
 * Defines schemas for Batch 3: WhatsApp Revenue Machine collections:
 * - logs_whatsapp_calls (Feature 41)
 * - catalogs & products (Feature 44)
 * - orders & logs_whatsapp_commerce (Feature 44)
 * - message_qr_codes (Feature 45)
 * - flows & logs_whatsapp_flows (Feature 46)
 * - quick_actions (Feature 47)
 */

export interface WhatsAppCallLog {
  id: string;
  call_id: string;
  from: string;
  to: string;
  direction: 'INBOUND' | 'OUTBOUND';
  status: 'CONNECTING' | 'CONNECTED' | 'COMPLETED' | 'FAILED';
  sdp_offer?: string;
  sdp_answer?: string;
  csw_reset_at: string;
  duration?: string;
  owner_id: string;
  created_at: string;
}

export interface CommerceCatalog {
  id: string;
  catalog_id: string;
  name: string;
  domain: string;
  product_count: number;
  currency: string;
  status: 'ACTIVE' | 'SYNCED';
  owner_id: string;
  created_at: string;
}

export interface CommerceProduct {
  id: string;
  product_retailer_id: string;
  name: string;
  description: string;
  price_inr: number;
  currency: string;
  image_url: string;
  category: string;
  available: boolean;
}

export interface CommerceOrder {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  customer_phone: string;
  customer_name?: string;
  amount_inr: number;
  status: 'PENDING' | 'PAID' | 'PAID & DELIVERED' | 'FAILED';
  upi_status: 'PENDING' | 'CONFIRMED' | 'SETTLED';
  pdf_url?: string;
  document_delivered?: string;
  owner_id: string;
  created_at: string;
}

export interface WhatsAppCommerceLog {
  id: string;
  message_type: 'SPM' | 'MPM';
  recipient_phone: string;
  catalog_id: string;
  product_ids: string[];
  upi_link: string;
  status: 'DISPATCHED' | 'VIEWED' | 'CONVERTED';
  timestamp: string;
  owner_id: string;
}

export interface MessageQRCode {
  id: string;
  qr_id: string;
  campaign_name: string;
  prefilled_message: string;
  qr_image_url: string;
  wa_me_link: string;
  scan_count: number;
  is_sandbox: boolean;
  owner_id: string;
  created_at: string;
}

export interface WhatsAppFlow {
  id: string;
  flow_id: string;
  name: string;
  status: 'DRAFT' | 'PUBLISHED' | 'DEPRECATED';
  categories: string[];
  flow_json: {
    version: string;
    screens: Array<{
      id: string;
      title: string;
      layout: {
        type: string;
        children: Array<{
          type: string;
          label?: string;
          name?: string;
          text?: string;
          required?: boolean;
          on_click_action?: any;
        }>;
      };
    }>;
  };
  owner_id: string;
  created_at: string;
}

export interface WhatsAppFlowLog {
  id: string;
  flow_id: string;
  flow_token: string;
  customer_phone: string;
  dob: string;
  birth_time: string;
  birth_place: string;
  nakshatra_result: string;
  rashi_result: string;
  tithi_result: string;
  reply_sent: string;
  calculated_at: string;
  owner_id: string;
}

export type FlowResponseLog = WhatsAppFlowLog;

export interface QuickActionLog {
  id: string;
  type: 'REACTION' | 'VOICE_NOTE' | 'LOCATION' | 'CONTACT' | 'AUTO_REACTION' | 'PDF_DOCUMENT';
  content: string;
  recipient_phone: string;
  status: 'DISPATCHED' | 'DELIVERED' | 'TRIGGERED' | 'FAILED';
  meta_id?: string;
  owner_id: string;
  created_at: string;
}

// BATCH 1 (FEATURES 18-28) INTERFACES - LIVE ONLY
export interface ProductTagLog {
  id: string;
  media_id: string;
  product_id: string;
  product_name?: string;
  x: number;
  y: number;
  container_id?: string;
  tagged_at: string;
  tagged_by: string;
}

export interface StoryLog {
  id: string;
  story_id: string;
  media_url: string;
  media_type: 'IMAGE' | 'VIDEO';
  link_sticker_url: string;
  insights?: {
    exits: number;
    replies: number;
    taps_forward: number;
    taps_back: number;
    reach: number;
  };
  created_at: string;
}

export interface UgcItem {
  id: string;
  media_id: string;
  username: string;
  caption: string;
  media_url: string;
  media_type: 'IMAGE' | 'VIDEO';
  permalink?: string;
  like_count: number;
  comments_count: number;
  status: 'pending' | 'approved' | 'reposted';
  approved_at?: string;
}

export interface OEmbedLog {
  id: string;
  url: string;
  html: string;
  author_name: string;
  fetched_at: string;
}

export interface IceBreakerItem {
  id: string;
  question: string;
  payload: string;
  updated_at: string;
  live_status: 'ACTIVE' | 'PENDING';
}

export interface PrivateReplyLog {
  id: string;
  comment_id: string;
  recipient_username: string;
  message: string;
  sent_at: string;
  wamid: string;
  status: 'DELIVERED' | 'FAILED';
}

export interface CollabInviteLog {
  id: string;
  media_id: string;
  collab_username: string;
  status: 'pending' | 'accepted' | 'declined';
  invited_at: string;
  responded_at?: string;
}

export interface HashtagSearchLog {
  id: string;
  hashtag: string;
  last_searched_at: string;
  search_count: number;
  result_count: number;
  expires_at: string;
  rate_limit_remaining: number;
}

export interface BusinessLoginProfile {
  id: string;
  ig_user_id: string;
  username: string;
  account_type: 'BUSINESS' | 'CREATOR' | 'PERSONAL';
  media_count: number;
  login_method: 'INSTAGRAM_BUSINESS_LOGIN' | 'PAGE_ACCESS_TOKEN';
  connected_at: string;
}

export interface BrandedContentLog {
  id: string;
  media_id: string;
  partner_name: string;
  has_permission: boolean;
  sponsor_tag_enabled: boolean;
  checked_at: string;
}

export interface ReelsAudioLog {
  id: string;
  media_id: string;
  audio_title: string;
  artist_name: string;
  remix_count?: number;
  avg_reach?: number;
  queried_at: string;
}

export interface PagePublicMetadataLog {
  id: string;
  page_id: string;
  page_name: string;
  fan_count: number;
  followers_count?: number;
  engagement_rate: string;
  top_post_message?: string;
  top_post_likes?: number;
  top_post_comments?: number;
  queried_at: string;
  isLive: boolean;
}

export interface PageMentionLog {
  id: string;
  post_id: string;
  mentioning_page_id: string;
  mentioned_page_id: string;
  message: string;
  formatted_message: string;
  created_at: string;
  status: 'PUBLISHED' | 'FAILED';
}

export interface PageEventLog {
  id: string;
  event_id: string;
  page_id: string;
  name: string;
  description: string;
  start_time: string;
  end_time?: string;
  location: string;
  ticket_uri?: string;
  attending_count: number;
  rsvp_status: string;
  created_at: string;
}

export interface HumanAgentLog {
  id: string;
  recipient_id: string;
  page_id: string;
  message: string;
  tag: 'HUMAN_AGENT';
  message_id: string;
  sent_at: string;
  window_extended_until: string;
  isLive: boolean;
}

export interface BusinessAssetProfile {
  id: string;
  comment_id?: string;
  user_id: string;
  name: string;
  profile_pic_url: string;
  ids_for_business: string;
  verified: boolean;
  fetched_at: string;
}

export interface GroupPostLog {
  id: string;
  post_id: string;
  group_id: string;
  message: string;
  posted_as: 'PAGE' | 'ANONYMOUS' | 'PERSONAL';
  as_page_id?: string;
  created_at: string;
  status: 'PUBLISHED' | 'PENDING';
}

export interface FacebookWebhookLog {
  id: string;
  field: 'feed' | 'ratings' | 'mentions' | 'messaging';
  event_summary: string;
  payload: any;
  received_at: string;
  status: 'PROCESSED' | 'QUEUED';
}

export interface FacebookPrivateReplyLog {
  id: string;
  comment_id: string;
  recipient_id: string;
  message: string;
  message_id: string;
  sent_at: string;
  status: 'DELIVERED' | 'FAILED';
}

export interface FacebookReelStoryLog {
  id: string;
  media_id: string;
  page_id: string;
  type: 'REEL' | 'STORY';
  media_url: string;
  caption?: string;
  created_at: string;
  status: 'PUBLISHED' | 'PROCESSING';
}

export interface MarketingApiTierLog {
  id: string;
  ad_account_id: string;
  access_tier: 'STANDARD_ACCESS' | 'BASIC_ACCESS';
  unlimited_accounts_allowed: boolean;
  active_ad_accounts_count: number;
  verified_at: string;
  isLive: boolean;
}

export interface MetaOEmbedLog {
  id: string;
  platform: 'facebook' | 'threads';
  target_url: string;
  html_embed: string;
  author_name?: string;
  converted_at: string;
}

