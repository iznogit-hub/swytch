import NextAuth from "next-auth";
import Resend from "next-auth/providers/resend";
import type { Provider } from "next-auth/providers";
import { shopAdapter } from "@/lib/shop/auth-adapter";

const providers: Provider[] = [];

// Magic links via Resend (free tier). Authors do not need a GitHub account, and Google is not used.
if (process.env.TRANSACTIONAL_EMAIL_API_KEY && process.env.TRANSACTIONAL_FROM) {
  providers.push(
    Resend({
      apiKey: process.env.TRANSACTIONAL_EMAIL_API_KEY,
      from: process.env.TRANSACTIONAL_FROM,
    }),
  );
}

const secret =
  process.env.AUTH_SECRET ||
  (process.env.NEXT_PHASE === "phase-production-build" ? "build-placeholder-not-used-for-sessions" : undefined);

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: shopAdapter(),
  providers,
  secret,
  trustHost: true,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/sign-in",
    error: "/sign-in",
    verifyRequest: "/sign-in/check",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) token.sub = user.id;
      if (user?.email) token.email = user.email;
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        if (typeof token.email === "string") session.user.email = token.email;
      }
      return session;
    },
  },
});

export async function readerSession() {
  if (!process.env.AUTH_SECRET) return null;
  try {
    return await auth();
  } catch {
    return null;
  }
}
