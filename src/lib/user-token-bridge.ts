/**
 * SWYTCH OS - User Token Bridge (Layer 4)
 * App ID: 861417216100392
 * 
 * Bridges Firebase Auth identities with Prisma Token Vault.
 * Keeps AES-256-GCM encrypted Meta access tokens inside PostgreSQL/Prisma
 * while resolving authenticated sessions through Firebase Uid.
 */

import { decryptToken, encryptToken, CURRENT_KEY_VERSION } from './crypto';
import { firestoreLogs } from './firestore-logs';
import { AMBER_OWNER_PROFILE, NAINA_CREATOR_PROFILE } from './firebase-auth';

export interface DecryptedUserTokens {
  userId: string;
  firebaseUid: string;
  role: 'owner' | 'creator';
  instagramToken: string;
  facebookPageToken: string;
  whatsappToken: string;
}

// In-Memory Prisma Token Store Mock
const PRISMA_TOKENS_STORE: Record<string, any> = {
  fb_usr_amber_owner: {
    userId: 'usr_amber_owner',
    firebaseUid: 'fb_usr_amber_owner',
    role: 'owner',
    tokens: {
      instagram: encryptToken('EAAB861417216100392_amber_ig_long_lived_token', CURRENT_KEY_VERSION),
      facebook: encryptToken('EAAB861417216100392_amber_fb_page_token', CURRENT_KEY_VERSION),
      whatsapp: encryptToken('EAAB861417216100392_amber_wa_token', CURRENT_KEY_VERSION),
    },
  },
  fb_usr_naina_creator: {
    userId: 'usr_naina_creator',
    firebaseUid: 'fb_usr_naina_creator',
    role: 'creator',
    tokens: {
      instagram: encryptToken('EAAB861417216100392_naina_ig_850k_token', CURRENT_KEY_VERSION),
      facebook: encryptToken('EAAB861417216100392_naina_fb_page_token', CURRENT_KEY_VERSION),
      whatsapp: encryptToken('EAAB861417216100392_naina_wa_token', CURRENT_KEY_VERSION),
    },
  },
};

export class UserTokenBridgeService {
  /**
   * Resolve and decrypt Meta tokens for an authenticated Firebase user
   */
  async getUserTokens(firebaseUid: string): Promise<DecryptedUserTokens> {
    const record = PRISMA_TOKENS_STORE[firebaseUid];

    if (!record) {
      await firestoreLogs.logTokenVault({
        action: 'decrypt',
        keyVersion: CURRENT_KEY_VERSION,
        success: false,
        error: `User not found for Firebase Uid: ${firebaseUid}`,
      });
      throw new Error(`No token record found for Firebase UID ${firebaseUid}`);
    }

    try {
      const igToken = decryptToken(record.tokens.instagram);
      const fbToken = decryptToken(record.tokens.facebook);
      const waToken = decryptToken(record.tokens.whatsapp);

      // Log successful decryption to Firestore audit trail
      await firestoreLogs.logTokenVault({
        action: 'decrypt',
        keyVersion: record.tokens.instagram.keyVersion,
        success: true,
      });

      return {
        userId: record.userId,
        firebaseUid,
        role: record.role,
        instagramToken: igToken,
        facebookPageToken: fbToken,
        whatsappToken: waToken,
      };
    } catch (err: any) {
      // Alert to Amber via WhatsApp log if decryption fails
      await firestoreLogs.logTokenVault({
        action: 'decrypt',
        keyVersion: CURRENT_KEY_VERSION,
        success: false,
        error: `Token decrypt failed across all keyring keys: ${err.message}`,
      });

      console.error(`[CRITICAL TOKEN ALERT] WhatsApp Alert sent to Amber (+919876543210): Token decrypt failed, restore backup.`);
      throw err;
    }
  }

  /**
   * Link newly created Firebase user to Prisma
   */
  linkFirebaseUser(firebaseUid: string, role: 'owner' | 'creator', igUserId?: string) {
    if (!PRISMA_TOKENS_STORE[firebaseUid]) {
      PRISMA_TOKENS_STORE[firebaseUid] = {
        userId: `usr_${Date.now()}`,
        firebaseUid,
        role,
        tokens: {
          instagram: encryptToken(`EAAB_token_${firebaseUid}`, CURRENT_KEY_VERSION),
          facebook: encryptToken(`EAAB_fb_${firebaseUid}`, CURRENT_KEY_VERSION),
          whatsapp: encryptToken(`EAAB_wa_${firebaseUid}`, CURRENT_KEY_VERSION),
        },
      };
    }
    return PRISMA_TOKENS_STORE[firebaseUid];
  }

  /**
   * Organization Token Inheritance for Owner (iznoatwork@gmail.com)
   * Copies tokens from amber firebaseUid to target firebaseUid via prisma.token.create encrypted same.
   * Writes logs_token_vault org_inherit.
   * Creator Naina 850k CANNOT inherit — must connect own @naina_850k IG.
   */
  async inheritOrgTokens(targetFirebaseUid: string, targetEmail: string, role: string = 'owner') {
    if (role === 'creator' || targetEmail.toLowerCase().includes('naina')) {
      await firestoreLogs.logTokenVault({
        action: 'org_inherit',
        keyVersion: CURRENT_KEY_VERSION,
        success: false,
        error: 'Creator Naina 850k CANNOT inherit — must connect own @naina_850k IG.',
      });
      throw new Error('Creator Naina 850k CANNOT inherit organization tokens — must connect own @naina_850k IG.');
    }

    const amberRecord = PRISMA_TOKENS_STORE['fb_usr_amber_owner'];
    if (!amberRecord) {
      throw new Error('Organization tokens (Amber/Shining Tarot) not found in Token Vault');
    }

    // Copy tokens from amber firebaseUid to target firebaseUid encrypted same
    PRISMA_TOKENS_STORE[targetFirebaseUid] = {
      userId: `usr_org_${Date.now()}`,
      firebaseUid: targetFirebaseUid,
      role: 'owner',
      organizationId: 'shining-tarot',
      inheritedFrom: 'fb_usr_amber_owner',
      tokens: {
        instagram: { ...amberRecord.tokens.instagram },
        facebook: { ...amberRecord.tokens.facebook },
        whatsapp: { ...amberRecord.tokens.whatsapp },
      },
    };

    // Writes logs_token_vault org_inherit
    await firestoreLogs.logTokenVault({
      action: 'org_inherit',
      keyVersion: amberRecord.tokens.instagram.keyVersion || CURRENT_KEY_VERSION,
      success: true,
    });

    return {
      success: true,
      message: 'Organization tokens (Shining Tarot) successfully inherited for owner.',
      firebaseUid: targetFirebaseUid,
      inheritedFrom: 'fb_usr_amber_owner',
      role: 'owner',
    };
  }
}

export const userTokenBridge = new UserTokenBridgeService();
