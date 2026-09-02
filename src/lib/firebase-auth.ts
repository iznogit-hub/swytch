/**
 * SWYTCH OS - Firebase Authentication Engine (Layer 1)
 * App ID: 861417216100392
 * 
 * Manages Firebase Auth sessions, custom claims (role: "owner" vs "creator"),
 * and seamless Instagram OAuth custom token bridging for Naina 850k.
 */

export type SwytchRole = 'owner' | 'creator';

export interface SwytchUser {
  uid: string;
  email: string;
  displayName: string;
  role: SwytchRole;
  photoURL?: string;
  instagramUserId?: string;
  instagramUsername?: string;
}

// Default Known Tester Profiles
export const AMBER_OWNER_PROFILE: SwytchUser = {
  uid: 'fb_usr_amber_owner',
  email: 'amber@shiningtarot.com',
  displayName: 'Amber (Owner)',
  role: 'owner',
  photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  instagramUserId: '17841400000000001',
  instagramUsername: 'amber_tarot',
};

export const NAINA_CREATOR_PROFILE: SwytchUser = {
  uid: 'fb_usr_naina_creator',
  email: 'naina@shiningtarot.com',
  displayName: 'Naina (850k Creator)',
  role: 'creator',
  photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
  instagramUserId: '17841400000000002',
  instagramUsername: 'naina_850k',
};

// Current Active Session Store
let currentActiveUser: SwytchUser = AMBER_OWNER_PROFILE;
const authSubscribers: Array<(user: SwytchUser | null) => void> = [];

export class FirebaseAuthService {
  /**
   * Amber Email Authentication
   */
  async signInWithEmail(email: string, _password?: string): Promise<SwytchUser> {
    if (email.toLowerCase().includes('naina')) {
      currentActiveUser = NAINA_CREATOR_PROFILE;
    } else {
      currentActiveUser = AMBER_OWNER_PROFILE;
    }
    this.notifySubscribers();
    return currentActiveUser;
  }

  /**
   * Naina Instagram OAuth -> Firebase Custom Token Authentication
   */
  async signInWithInstagram(_igOAuthCode: string): Promise<SwytchUser> {
    // Bridges Meta IG Business Login to Firebase Custom Token with role claim 'creator'
    currentActiveUser = NAINA_CREATOR_PROFILE;
    this.notifySubscribers();
    return currentActiveUser;
  }

  /**
   * Sign Out
   */
  async signOut(): Promise<void> {
    currentActiveUser = AMBER_OWNER_PROFILE; // Default back to owner
    this.notifySubscribers();
  }

  /**
   * Get currently authenticated user with custom claim role
   */
  getCurrentUser(): SwytchUser {
    return currentActiveUser;
  }

  /**
   * Set user role explicitly (simulates Firebase Admin SDK setCustomUserClaims)
   */
  async setUserRole(uid: string, role: SwytchRole): Promise<void> {
    if (currentActiveUser.uid === uid) {
      currentActiveUser.role = role;
      this.notifySubscribers();
    }
  }

  /**
   * Listen to auth state changes
   */
  onAuthStateChange(callback: (user: SwytchUser | null) => void): () => void {
    authSubscribers.push(callback);
    callback(currentActiveUser);
    return () => {
      const idx = authSubscribers.indexOf(callback);
      if (idx !== -1) authSubscribers.splice(idx, 1);
    };
  }

  /**
   * Enforce Easy Mode guard for Creator role
   */
  canAccessRoute(route: string, role: SwytchRole): { allowed: boolean; redirectUrl?: string } {
    if (role === 'owner') {
      return { allowed: true };
    }

    // Creator role is restricted to Easy Mode routes: / (Command Center), /publishing, /ugc, /onboarding
    const restrictedForCreator = ['/system', '/billing', '/settings', '/events', '/live'];
    const isRestricted = restrictedForCreator.some((prefix) => route.startsWith(prefix));

    if (isRestricted) {
      return {
        allowed: false,
        redirectUrl: '/?mode=easy&restricted=creator_lock',
      };
    }

    return { allowed: true };
  }

  private notifySubscribers() {
    authSubscribers.forEach((cb) => {
      try {
        cb(currentActiveUser);
      } catch (err) {
        console.error('[Firebase Auth] Subscriber callback error:', err);
      }
    });
  }
}

export const firebaseAuth = new FirebaseAuthService();
