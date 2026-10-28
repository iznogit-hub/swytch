import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "sonner";

// --- PROVIDERS ---
import { AuthProvider } from "@/lib/context/auth-context";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { RealtimeProvider } from "@/providers/realtime-provider"; 
import { AppFrame } from "@/components/storefront/app-frame";

// --- METADATA ---
export const metadata: Metadata = {
  title: {
    default: "loyalties.space",
    template: "%s · loyalties.space"
  },
  description: "loyalties.space is the marketing agency for book authors.",
  keywords: ["loyalties.space", "book marketing", "author launch", "MailerLite", "BookFunnel"],
  authors: [{ name: "loyalties.space" }],
  creator: "loyalties.space",
  metadataBase: new URL("https://www.loyalties.space"),
  openGraph: {
    title: "loyalties.space",
    description: "The marketing agency for book authors.",
    url: "/",
    siteName: "loyalties.space",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "loyalties.space",
    description: "The marketing agency for book authors.",
    creator: "@loyaltiesspace",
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

/** The build must succeed with no database. Pages render on request instead of at build time. */
export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3ead7",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var k='ls-comic-theme';var s=localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-comic-theme',t);var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',t==='dark'?'#12100e':'#f3ead7');}catch(e){}",
          }}
        />
        <meta name="facebook-domain-verification" content="m0bgpv09bkycx4pudk1bhcmtdmjgfi" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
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
                <AppFrame>{children}</AppFrame>

                {/* Toast notifications */}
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