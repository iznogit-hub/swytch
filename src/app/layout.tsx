import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "sonner";

// --- PROVIDERS ---
import { AuthProvider } from "@/lib/context/auth-context";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { RealtimeProvider } from "@/providers/realtime-provider"; 
import { SWYTCHSidebar } from "@/components/swytch/sidebar";

// --- METADATA ---
export const metadata: Metadata = {
  title: {
    default: "SWYTCH OS | Enterprise Distribution Engine",
    template: "%s | SWYTCH OS"
  },
  description: "Distribution OS for content: One intent typed in loyalties.space -> Published everywhere (Instagram Collab, Facebook Pages, WhatsApp Business API).",
  keywords: ["SWYTCH OS", "Instagram Graph API v23.0", "Distribution OS", "Comment to DM", "Token Vault", "Content Publishing Limit", "loyalties.space"],
  authors: [{ name: "SWYTCH Team" }],
  creator: "SWYTCH OS",
  metadataBase: new URL("https://loyalties.space"),
  openGraph: {
    title: "SWYTCH OS | Enterprise Distribution Engine",
    description: "Publish everywhere with Instagram Collab, Comment-to-DM automation, and multi-account switching.",
    url: "/",
    siteName: "SWYTCH OS",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SWYTCH OS | Distribution Engine",
    description: "One intent typed -> Published everywhere.",
    creator: "@swytch_os",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  verification: {
    other: {
      'facebook-domain-verification': ['m0bgpv09bkycx4pudk1bhcmtdmjgfi'],
    },
  },
  other: {
    'facebook-domain-verification': 'm0bgpv09bkycx4pudk1bhcmtdmjgfi',
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="facebook-domain-verification" content="m0bgpv09bkycx4pudk1bhcmtdmjgfi" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&family=Outfit:wght@600;700;800;900&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body
        className="font-sans bg-[#0a0a0a] text-slate-100 antialiased selection:bg-violet-600 selection:text-white overflow-x-hidden min-h-screen"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SoundProvider>
            <AuthProvider>
              <RealtimeProvider>

                {/* ⚡ MAIN CONTENT WRAPPER */}
                <div className="relative flex flex-col md:flex-row h-[100dvh] bg-[#0a0a0a] text-slate-100 w-full overflow-hidden">
                  <SWYTCHSidebar />
                  <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden relative">
                    {children}
                  </div>
                </div>

                {/* 🔔 NOTIFICATION SYSTEM (SWYTCH Purple Glass) */}
                <Toaster 
                  position="bottom-right" 
                  theme="dark"
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: 'rgba(17, 17, 21, 0.95)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      color: '#f8fafc',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: '600',
                      borderRadius: '12px',
                      boxShadow: '0 20px 40px -10px rgba(0,0,0,0.8), 0 0 25px -5px rgba(139,92,246,0.25)',
                    },
                  }} 
                />

              </RealtimeProvider>
            </AuthProvider>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}