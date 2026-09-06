/**
 * SWYTCH OS - Firebase Authentication & Team Engine (Layer 1)
 * App ID: 861417216100392
 *
 * Manages Firebase Auth sessions, multi-role team claims:
 * "owner" | "admin" | "creator" | "moderator" | "viewer",
 * organization multi-tenancy, and invite onboarding.
 *
 * Bridge pattern: real Firebase Auth (bubblepops-39e96) is checked first.
 * If a real user is signed in, their UID + email are used to resolve the role
 * from STORE_MEMBERS. Falls back to in-memory profiles for demo/tester mode.
 */

import { firestoreLogs } from './firestore-logs';
import { auth } from './firebase';

export type SwytchRole = 'owner' | 'admin' | 'creator' | 'moderator' | 'viewer';

export interface SwytchUser {
  uid: string;
  email: string;
  displayName: string;
  role: SwytchRole;
  orgId: string;
  photoURL?: string;
  phoneNumber?: string;
  instagramUserId?: string;
  instagramUsername?: string;
}

export interface TeamMemberData {
  id: string;
  organizationId: string;
  firebaseUid?: string;
  email: string;
  role: SwytchRole;
  phoneNumber?: string;
  instagramUserId?: string;
  status: 'invited' | 'active';
  invitedBy?: string;
  joinedAt?: string;
  inviteCode?: string;
}

// Default Known Tester Profiles
export const AMBER_OWNER_PROFILE: SwytchUser = {
  uid: 'fb_usr_amber_owner',
  email: 'iznoatwork@gmail.com',
  displayName: 'Amber Kumar (Owner)',
  role: 'owner',
  orgId: 'shining-tarot',
  photoURL: 'https://platform-lookaside.fbsbx.com/platform/profilepic/?asid=10227481109972449&height=50&width=50&ext=1791323507&hash=AftWtnv-qtb12YRoZNWv0Ohh',
  phoneNumber: '+919368812047',
  instagramUserId: '10227481109972449',
  instagramUsername: 'st33ngy_n33ga',
};

export const NAINA_CREATOR_PROFILE: SwytchUser = {
  uid: 'fb_usr_naina_creator',
  email: 'creator@swytch.space',
  displayName: 'Amber Kumar (Creator)',
  role: 'creator',
  orgId: 'shining-tarot',
  photoURL: 'https://platform-lookaside.fbsbx.com/platform/profilepic/?asid=10227481109972449&height=50&width=50&ext=1791323507&hash=AftWtnv-qtb12YRoZNWv0Ohh',
  instagramUserId: '10227481109972449',
  instagramUsername: 'st33ngy_n33ga',
};

// Seed Team Members Store
const STORE_MEMBERS: TeamMemberData[] = [
  {
    id: 'mem_amber_owner',
    organizationId: 'shining-tarot',
    firebaseUid: 'fb_usr_amber_owner',
    email: 'iznoatwork@gmail.com',
    role: 'owner',
    phoneNumber: '+919368812047',
    instagramUserId: '17841400000000001',
    status: 'active',
    joinedAt: '2026-08-01T10:00:00.000Z',
  },
  {
    id: 'mem_naina_creator',
    organizationId: 'shining-tarot',
    firebaseUid: 'fb_usr_naina_creator',
    email: '', // Empty: Naina will add her own email & accounts using onboarding
    role: 'creator',
    status: 'invited',
    inviteCode: 'inv_naina_creator',
  },
];

// Current Active Session Store
let currentActiveUser: SwytchUser = AMBER_OWNER_PROFILE;
const authSubscribers: Array<(user: SwytchUser | null) => void> = [];

export class FirebaseAuthService {
  /**
   * Amber / Team Member Email Authentication
   */
  async signInWithEmail(email: string, _password?: string): Promise<SwytchUser> {
    const normalizedEmail = email.toLowerCase().trim();
    const existingMember = STORE_MEMBERS.find((m) => m.email.toLowerCase() === normalizedEmail);

    if (existingMember) {
      currentActiveUser = {
        uid: existingMember.firebaseUid || `fb_usr_${existingMember.id}`,
        email: existingMember.email,
        displayName: existingMember.role.toUpperCase() + ' User',
        role: existingMember.role,
        orgId: existingMember.organizationId,
        instagramUserId: existingMember.instagramUserId,
      };
    } else if (normalizedEmail.includes('naina')) {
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
    currentActiveUser = NAINA_CREATOR_PROFILE;
    this.notifySubscribers();
    return currentActiveUser;
  }

  /**
   * Sign Out
   */
  async signOut(): Promise<void> {
    currentActiveUser = AMBER_OWNER_PROFILE;
    this.notifySubscribers();
  }

  /**
   * Get currently authenticated user with custom claim role & orgId.
   * Priority: real Firebase Auth currentUser → in-memory active session → default owner profile.
   */
  getCurrentUser(): SwytchUser {
    // Check real Firebase Auth first (covers Google Sign-In via loyalties.space)
    const realUser = auth.currentUser;
    if (realUser?.email) {
      const email = realUser.email.toLowerCase();
      const member = STORE_MEMBERS.find((m) => m.email.toLowerCase() === email);
      if (member) {
        return {
          uid: realUser.uid,                        // Real Firebase UID
          email: realUser.email,
          displayName: realUser.displayName || member.role.toUpperCase() + ' User',
          role: member.role,
          orgId: member.organizationId,
          photoURL: realUser.photoURL || undefined,
          instagramUserId: member.instagramUserId,
        };
      }
      // Signed in with Google but email not in team yet → treat as owner if it's the main account
      if (email === 'iznoatwork@gmail.com') {
        return {
          ...AMBER_OWNER_PROFILE,
          uid: realUser.uid,
          photoURL: realUser.photoURL || AMBER_OWNER_PROFILE.photoURL,
          displayName: realUser.displayName || AMBER_OWNER_PROFILE.displayName,
          phoneNumber: realUser.phoneNumber || '+919368812047',
          instagramUsername: 'st33ngy_n33ga',
        };
      }
    }
    // Fallback: in-memory session (quick-login buttons, tester mode)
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
   * 1. Invite a new team member
   */
  async inviteMember(
    email: string,
    role: SwytchRole,
    invitedBy: string = 'fb_usr_amber_owner',
    orgId: string = 'shining-tarot'
  ): Promise<{ member: TeamMemberData; inviteLink: string }> {
    const normalized = email.toLowerCase().trim();
    const existing = STORE_MEMBERS.find((m) => m.email.toLowerCase() === normalized);
    if (existing) {
      existing.role = role;
      existing.status = 'invited';
      const inviteLink = `https://loyalties.space/onboarding?invite=${existing.id}`;
      await firestoreLogs.logTeam({
        action: 'invite',
        byFirebaseUid: invitedBy,
        targetEmail: normalized,
        role,
      });
      return { member: existing, inviteLink };
    }

    const id = `mem_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const newMember: TeamMemberData = {
      id,
      organizationId: orgId,
      email: normalized,
      role,
      status: 'invited',
      invitedBy,
      inviteCode: `inv_${id}`,
    };
    STORE_MEMBERS.push(newMember);

    await firestoreLogs.logTeam({
      action: 'invite',
      byFirebaseUid: invitedBy,
      targetEmail: normalized,
      role,
    });

    const inviteLink = `https://loyalties.space/onboarding?invite=${id}`;
    return { member: newMember, inviteLink };
  }

  /**
   * 2. Accept invite during onboarding
   */
  async acceptInvite(email: string, firebaseUid: string, igUserId?: string): Promise<TeamMemberData | null> {
    const normalized = email.toLowerCase().trim();
    const member = STORE_MEMBERS.find((m) => m.email.toLowerCase() === normalized);
    if (!member) return null;

    member.status = 'active';
    member.firebaseUid = firebaseUid;
    member.joinedAt = new Date().toISOString();
    if (igUserId) member.instagramUserId = igUserId;

    await firestoreLogs.logTeam({
      action: 'accept',
      byFirebaseUid: firebaseUid,
      targetEmail: normalized,
      role: member.role,
    });

    return member;
  }

  /**
   * 3. Get all team members for organization
   */
  getTeamMembers(_orgId: string = 'shining-tarot'): TeamMemberData[] {
    return [...STORE_MEMBERS];
  }

  /**
   * 4. Change role of a team member
   */
  async changeRole(memberId: string, newRole: SwytchRole, byUid: string = 'fb_usr_amber_owner'): Promise<TeamMemberData | null> {
    const member = STORE_MEMBERS.find((m) => m.id === memberId);
    if (!member) return null;

    member.role = newRole;
    await firestoreLogs.logTeam({
      action: 'role_change',
      byFirebaseUid: byUid,
      targetEmail: member.email,
      role: newRole,
    });

    if (currentActiveUser.email.toLowerCase() === member.email.toLowerCase()) {
      currentActiveUser.role = newRole;
      this.notifySubscribers();
    }

    return member;
  }

  /**
   * 5. Remove a team member
   */
  async removeMember(memberId: string, byUid: string = 'fb_usr_amber_owner'): Promise<boolean> {
    const idx = STORE_MEMBERS.findIndex((m) => m.id === memberId);
    if (idx === -1) return false;

    const removed = STORE_MEMBERS.splice(idx, 1)[0];
    await firestoreLogs.logTeam({
      action: 'remove',
      byFirebaseUid: byUid,
      targetEmail: removed.email,
      role: removed.role,
    });

    return true;
  }

  /**
   * Enforce Route Permissions Based on Role
   * - owner: full access (/system, /billing, /team, /settings, publish, delete)
   * - admin: can access /publishing, /engagement, /analytics, /live, /events, /whatsapp, but NOT /system, /billing, /team
   * - creator: Easy Mode only like Naina — / only, 2-step publish, cannot access /system, /billing, /team, /settings
   * - moderator: /engagement only + /system/logs read, can approve AI queue, reply DMs, hide spam
   * - viewer: /analytics only read
   */
  canAccessRoute(route: string, role: SwytchRole): { allowed: boolean; redirectUrl?: string } {
    if (role === 'owner') {
      return { allowed: true };
    }

    if (role === 'admin') {
      const forbiddenForAdmin = ['/system', '/billing', '/team'];
      if (forbiddenForAdmin.some((p) => route.startsWith(p))) {
        return { allowed: false, redirectUrl: '/?restricted=admin_lock' };
      }
      return { allowed: true };
    }

    if (role === 'creator') {
      if (route !== '/' && !route.startsWith('/onboarding') && !route.startsWith('/ugc')) {
        return { allowed: false, redirectUrl: '/?mode=easy&restricted=creator_lock' };
      }
      return { allowed: true };
    }

    if (role === 'moderator') {
      const allowedForModerator = ['/engagement', '/system/logs', '/onboarding'];
      if (!allowedForModerator.some((p) => route.startsWith(p))) {
        return { allowed: false, redirectUrl: '/engagement?restricted=moderator_lock' };
      }
      return { allowed: true };
    }

    if (role === 'viewer') {
      const allowedForViewer = ['/analytics', '/onboarding'];
      if (!allowedForViewer.some((p) => route.startsWith(p))) {
        return { allowed: false, redirectUrl: '/analytics?restricted=viewer_lock' };
      }
      return { allowed: true };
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
