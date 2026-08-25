"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User, signOut } from "firebase/auth";
import { doc, onSnapshot, updateDoc, serverTimestamp, Timestamp, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { toast } from "sonner";

// --- 1. LOYALTIES DATA STRUCTURES ---

export interface UserWallet {
  credits: number;
  popCoins?: number;
}

export interface UserMembership {
  tier: "member" | "verified" | "partner" | "sovereign";
  joinedAt?: string;
  paymentId?: string;
}

export interface UserReputation {
  trustScore: number;
  successfulDeployments?: number;
}

export interface ActiveUpgrade {
  upgradeId: string;
  name: string;
  status: string; 
  purchasedAt: string;
}

export interface InventoryItem {
  itemId: string;
  name: string;
  purchasedAt: string;
}

export interface DeploymentState {
  paymentStatus?: "idle" | "pending_verification" | "verified";
  status?: "idle" | "building" | "live";
  vercelUrl?: string;
  startTime?: number;
  adminFeedback?: string;
  currentMilestone?: string;
  ownedTemplates?: string[];
  ownedMarketing?: string[];
  ownedComponents?: string[];
  ownedPlaybooks?: string[];
  step?: number;
  brandData?: {
    name: string;
    mission: string;
    colors: string;
    domain: string; 
  };
  selectedTemplate?: string | null; 
  selectedAddons?: string[];        
  selectedUpgrades?: string[];
  selectedMarketing?: string[];
  totalCredits?: number;
  txnRef?: string;
  deployedAt?: string;
}

export interface UserData {
  uid: string;
  email: string | null;
  username: string; 
  brandName?: string; 
  mission?: string;
  aesthetic?: string;
  preferredFoundation?: string; 
  avatar?: string;
  
  instagramHandle?: string; 
  inventory?: InventoryItem[]; 
  websiteStatus?: string;
  prDistributions?: any[];
  
  deployment?: DeploymentState;

  wallet: UserWallet;
  membership: UserMembership;
  reputation: UserReputation;

  activeUpgrades: ActiveUpgrade[]; 
  status: "active" | "banned" | "review";
  createdAt: string;
  lastActive?: Timestamp;
}

const DEFAULT_USER_DATA: Partial<UserData> = {
  wallet: { credits: 0, popCoins: 1350 },
  membership: { tier: "member" },
  reputation: { trustScore: 100, successfulDeployments: 0 },
  activeUpgrades: [],
  status: "active",
};

// --- 2. CONTEXT SETUP ---

interface AuthContextType {
  user: User | null;
  userData: UserData | null;
  loading: boolean;
  isAdmin: boolean;
  isVIP: boolean;
  updateDeployment: (data: Partial<DeploymentState>) => Promise<void>;
  commitFeedback: (message: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userData: null,
  loading: true,
  isAdmin: false,
  isVIP: false,
  updateDeployment: async () => {},
  commitFeedback: async () => {},
  logout: async () => {},
});

export const useAuth = () => useContext(AuthContext);

// --- 3. PROVIDER ---

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        const userDocRef = doc(db, "users", currentUser.uid);
        
        const docSnap = await getDoc(userDocRef);
        if (!docSnap.exists()) {
          // Initialize profile if it doesn't exist
          await setDoc(userDocRef, {
            uid: currentUser.uid,
            email: currentUser.email,
            username: currentUser.displayName || "New operative",
            createdAt: new Date().toISOString(),
            ...DEFAULT_USER_DATA
          });
        } else {
          // Fail silently if rules block this
          updateDoc(userDocRef, { lastActive: serverTimestamp() }).catch(() => null);
        }

        // Listen for real-time updates
        const unsubscribeSnapshot = onSnapshot(
          userDocRef, 
          (snap) => {
            if (snap.exists()) {
              setUserData(snap.data() as UserData);
            }
            setLoading(false);
          },
          (error) => {
            if (error.code === 'permission-denied') return; // Ignore on logout
            console.error("Auth Sync Error:", error);
          }
        );

        return () => unsubscribeSnapshot();
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // 🚀 FUNCTION: Persist Dashboard Progress Safely
  const updateDeployment = async (data: Partial<DeploymentState>) => {
    if (!user) return;
    const userDocRef = doc(db, "users", user.uid);
    try {
      const updatePayload: Record<string, any> = {};
      Object.keys(data).forEach((key) => {
        updatePayload[`deployment.${key}`] = data[key as keyof DeploymentState];
      });

      await updateDoc(userDocRef, updatePayload);
    } catch (error) {
      console.error("FAILED_TO_SYNC_DEPLOYMENT:", error);
    }
  };

  // 🚀 FUNCTION: Dispatch Feedback to Admin
  const commitFeedback = async (message: string) => {
    if (!user) return;
    const feedbackRef = doc(db, "feedback", `${user.uid}_${Date.now()}`);
    await setDoc(feedbackRef, {
      uid: user.uid,
      username: userData?.username || "Unknown",
      brandName: userData?.deployment?.brandData?.name || "N/A",
      message,
      timestamp: serverTimestamp(),
      status: "unread"
    });
  };

  const logout = async () => {
    await signOut(auth);
  };

  const isAdmin = userData?.email === "iznoatwork@gmail.com";
  const isVIP = userData?.membership?.tier === "partner" || userData?.membership?.tier === "sovereign";

  return (
    <AuthContext.Provider value={{ 
      user, 
      userData, 
      loading, 
      isAdmin, 
      isVIP, 
      updateDeployment,
      commitFeedback,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};