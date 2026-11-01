import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nazarickDb } from "@/lib/nazarick/db";

const secret =
  process.env.BETTER_AUTH_SECRET ||
  process.env.AUTH_SECRET ||
  "loyalties-sovereign-auth-secret-enterprise-v4";

const baseURL =
  process.env.BETTER_AUTH_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  "https://www.loyalties.space";

export const auth = betterAuth({
  database: prismaAdapter(nazarickDb(), {
    provider: "postgresql",
  }),
  secret,
  baseURL,
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  magicLink: {
    enabled: true,
    sendMagicLink: async ({ email, token, url }) => {
      // Direct integration with Resend / transactional email
      const apiKey = process.env.TRANSACTIONAL_EMAIL_API_KEY;
      const from = process.env.TRANSACTIONAL_FROM || "auth@loyalties.space";
      if (apiKey) {
        try {
          await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from,
              to: email,
              subject: "Sign in to Loyalties Space",
              html: `<p>Click below to sign in directly to your sovereign reader account:</p><p><a href="${url}"><strong>Sign In to Loyalties</strong></a></p><p>Or use this verification code: <code>${token}</code></p>`,
            }),
          });
        } catch (err) {
          console.error("[BetterAuth] Failed to send magic link:", err);
        }
      } else {
        console.log(`[BetterAuth Debug] Magic Link for ${email}: ${url} (Token: ${token})`);
      }
    },
  },
  session: {
    expiresIn: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60,      // 1 day
  },
});

export interface Session {
  user: {
    id: string;
    email: string;
    name?: string;
    image?: string;
  };
  session: {
    id: string;
    userId: string;
    expiresAt: Date;
  };
}
