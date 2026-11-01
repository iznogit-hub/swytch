declare module "better-auth" {
  export interface BetterAuthOptions {
    database?: any;
    secret?: string;
    baseURL?: string;
    emailAndPassword?: {
      enabled: boolean;
      requireEmailVerification?: boolean;
    };
    magicLink?: {
      enabled: boolean;
      sendMagicLink?: (data: { email: string; token: string; url: string }) => Promise<void>;
    };
    session?: {
      expiresIn?: number;
      updateAge?: number;
    };
    plugins?: any[];
  }

  export function betterAuth(options: BetterAuthOptions): {
    handler: (request: Request) => Promise<Response>;
    api: {
      getSession: (context: { headers: Headers }) => Promise<{
        user: { id: string; email: string; name?: string; image?: string };
        session: { id: string; userId: string; expiresAt: Date };
      } | null>;
      signInEmail: (data: { body: { email: string; password?: string } }) => Promise<any>;
      signUpEmail: (data: { body: { email: string; password?: string; name?: string } }) => Promise<any>;
      signOut: (context: { headers: Headers }) => Promise<any>;
    };
    $Infer: {
      Session: {
        user: { id: string; email: string; name?: string; image?: string };
        session: { id: string; userId: string; expiresAt: Date };
      };
    };
  };
}

declare module "better-auth/adapters/prisma" {
  export function prismaAdapter(prisma: any, options?: { provider?: string }): any;
}

declare module "better-auth/react" {
  export function createAuthClient(options?: { baseURL?: string }): {
    signIn: {
      email: (data: { email: string; password?: string }, options?: any) => Promise<any>;
      magicLink: (data: { email: string }, options?: any) => Promise<any>;
    };
    signUp: {
      email: (data: { email: string; password?: string; name?: string }, options?: any) => Promise<any>;
    };
    signOut: (options?: any) => Promise<any>;
    useSession: () => {
      data: {
        user?: { id: string; email: string; name?: string; image?: string };
        session?: { id: string; userId: string; expiresAt: Date };
      } | null;
      isPending: boolean;
      error: any;
    };
    getSession: () => Promise<any>;
  };
}
