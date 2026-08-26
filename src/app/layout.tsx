import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "sonner";

// --- PROVIDERS ---
import { AuthProvider } from "@/lib/context/auth-context";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { RealtimeProvider } from "@/providers/realtime-provider"; 

// --- METADATA ---
export const metadata: Metadata = {
  title: {
    default: "Exorrhiza by Loyalties Space | Autonomous Local Business Intelligence OS",
    template: "%s | Exorrhiza by Loyalties Space"
  },
  description: "Autonomous lead discovery, diagnostic audits, Spintax outreach, and 5 retention growth engines for high-growth local businesses.",
  keywords: ["Exorrhiza", "Loyalties Space", "Autonomous Growth OS", "Local Business Intelligence", "High Performance Next.js"],
  authors: [{ name: "Exorrhiza by Loyalties Space" }],
  creator: "Exorrhiza",
  metadataBase: new URL("https://loyalties.network"),
  openGraph: {
    title: "Exorrhiza by Loyalties Space | Autonomous Local Business Intelligence OS",
    description: "Modular architectures, automated Google Maps audits, Spintax outreach, and VIP PR broadcaster for modern businesses.",
    url: "/",
    siteName: "Exorrhiza by Loyalties Space",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Exorrhiza | Autonomous Local Business Intelligence OS",
    description: "Launch your autonomous local growth pipeline with zero cloud costs.",
    creator: "@exorrhiza_os",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

// --- VIEWPORT ---
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#050508",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800;900&family=JetBrains+Mono:wght@400;600;700;800&family=Outfit:wght@500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@600;700;800&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body
        className="font-sans bg-[#050508] text-slate-100 antialiased selection:bg-[#ccff00] selection:text-black overflow-x-hidden min-h-screen"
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
                <div className="relative flex flex-col min-h-screen bg-[#050508] text-slate-100">
                  {children}
                </div>

                {/* 🔔 NOTIFICATION SYSTEM (Obsidian Electric Lime Glass) */}
                <Toaster 
                  position="bottom-right" 
                  theme="dark"
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: 'rgba(9, 10, 15, 0.95)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(187, 242, 70, 0.25)',
                      color: '#f8fafc',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: '600',
                      borderRadius: '16px',
                      boxShadow: '0 20px 40px -10px rgba(0,0,0,0.8), 0 0 25px -5px rgba(204,255,0,0.25)',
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