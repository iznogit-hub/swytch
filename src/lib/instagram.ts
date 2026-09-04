import axios from "axios";

const resolvedClientId = process.env.NEXT_PUBLIC_META_CLIENT_ID || process.env.META_APP_ID;
const resolvedClientSecret = process.env.META_CLIENT_SECRET || process.env.META_APP_SECRET;

const isBrowser = typeof window !== 'undefined';
const isBuildPhase = process.env.NEXT_PHASE === 'phase-production-build' || process.env.npm_lifecycle_event === 'build';
if (process.env.NODE_ENV === 'production' && !isBuildPhase && !isBrowser) {
  if (!resolvedClientId) throw new Error('CRITICAL: META_APP_ID / NEXT_PUBLIC_META_CLIENT_ID is missing in production.');
  if (!resolvedClientSecret) throw new Error('CRITICAL: META_APP_SECRET / META_CLIENT_SECRET is missing in production.');
}

const CLIENT_ID = resolvedClientId || "861417216100392";
const CLIENT_SECRET = resolvedClientSecret || "0a2ecc05f90d7a16802d9e6a202dde90";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://loyalties.space";
const REDIRECT_URI = `${APP_URL}/api/auth/instagram/callback`;

const GRAPH_API_VERSION = process.env.NEXT_PUBLIC_META_GRAPH_VERSION || "v23.0";

// 1. GENERATE THE LOGIN URL
// We pass the User's UID as 'state' so we know who is connecting when they come back.
export const getInstagramAuthUrl = (userId: string) => {
  const scopes = [
    "instagram_basic",
    "instagram_manage_insights",
    "pages_show_list",
    "pages_read_engagement"
  ];
  
  return `https://www.facebook.com/${GRAPH_API_VERSION}/dialog/oauth?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&state=${userId}&scope=${scopes.join(",")}&response_type=code`;
};

// 2. EXCHANGE CODE FOR TOKEN
export const getLongLivedToken = async (code: string) => {
  try {
    // A. Get Short Token
    const shortRes = await axios.get(`https://graph.facebook.com/${GRAPH_API_VERSION}/oauth/access_token`, {
      params: {
        client_id: CLIENT_ID,
        redirect_uri: REDIRECT_URI,
        client_secret: CLIENT_SECRET,
        code: code
      }
    });

    const shortToken = shortRes.data.access_token;

    // B. Upgrade to Long Token (60 Days)
    const longRes = await axios.get(`https://graph.facebook.com/${GRAPH_API_VERSION}/oauth/access_token`, {
      params: {
        grant_type: "fb_exchange_token",
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        fb_exchange_token: shortToken
      }
    });

    return longRes.data.access_token;
  } catch (error) {
    console.error("Token Exchange Failed:", error);
    throw new Error("Meta handshake failed.");
  }
};

// 3. INSTAGRAM IN-APP BROWSER DETECTION
export const isInstagramBrowser = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  return /Instagram/i.test(navigator.userAgent);
};

export const isMobileDevice = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

export const detectInAppEnvironment = () => {
  const isIG = isInstagramBrowser();
  const isMobile = isMobileDevice();
  return {
    isInstagram: isIG,
    isMobile,
    prefersLocationReplace: isIG,
    allowPopups: !isIG,
  };
};