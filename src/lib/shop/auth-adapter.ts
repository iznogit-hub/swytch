import type { Adapter, AdapterAccount, AdapterUser, VerificationToken } from "@auth/core/adapters";
import { nazarickDb } from "@/lib/nazarick/db";

function toUser(row: { id: string; email: string; emailVerified: Date | null; name: string | null; image: string | null }): AdapterUser {
  return { id: row.id, email: row.email, emailVerified: row.emailVerified, name: row.name, image: row.image };
}

export function shopAdapter(): Adapter {
  const db = nazarickDb();
  return {
    async createUser(user) {
      const row = await db.shopReader.create({
        data: {
          email: user.email,
          name: user.name,
          image: user.image,
          emailVerified: user.emailVerified,
        },
      });
      return toUser(row);
    },
    async getUser(id) {
      const row = await db.shopReader.findUnique({ where: { id } });
      return row ? toUser(row) : null;
    },
    async getUserByEmail(email) {
      const row = await db.shopReader.findUnique({ where: { email } });
      return row ? toUser(row) : null;
    },
    async getUserByAccount({ provider, providerAccountId }) {
      const account = await db.shopAuthAccount.findUnique({
        where: { provider_providerAccountId: { provider, providerAccountId } },
        include: { reader: true },
      });
      return account ? toUser(account.reader) : null;
    },
    async updateUser(user) {
      const row = await db.shopReader.update({
        where: { id: user.id },
        data: {
          email: user.email ?? undefined,
          name: user.name,
          image: user.image,
          emailVerified: user.emailVerified,
        },
      });
      return toUser(row);
    },
    async linkAccount(account: AdapterAccount) {
      await db.shopAuthAccount.create({
        data: {
          userId: account.userId,
          type: account.type,
          provider: account.provider,
          providerAccountId: account.providerAccountId,
          refresh_token: account.refresh_token,
          access_token: account.access_token,
          expires_at: typeof account.expires_at === "number" ? account.expires_at : null,
          token_type: account.token_type,
          scope: account.scope,
          id_token: account.id_token,
          session_state: account.session_state == null ? null : String(account.session_state),
        },
      });
    },
    async createVerificationToken(token: VerificationToken) {
      await db.shopVerificationToken.create({ data: token });
      return token;
    },
    async useVerificationToken({ identifier, token }) {
      try {
        return await db.shopVerificationToken.delete({ where: { identifier_token: { identifier, token } } });
      } catch {
        return null;
      }
    },
  };
}
