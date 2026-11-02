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
};

/** The build must succeed with no database. Pages render on request instead of at build time. */
export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0b",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var s=localStorage.getItem('theme')||localStorage.getItem('ls-theme')||localStorage.getItem('ls-comic-theme');var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var r=document.documentElement;r.setAttribute('data-theme',t);r.setAttribute('data-comic-theme',t);r.classList.remove('light','dark');r.classList.add(t);r.style.colorScheme=t;var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',t==='dark'?'#080504':'#fbf9f4');}catch(e){}",
          }}
        />
      </head>
      <body className="font-sans antialiased overflow-x-hidden min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SoundProvider>
            <AuthProvider>
              <RealtimeProvider>

                {/* ⚡ MAIN CONTENT WRAPPER */}
                <AppFrame>{children}</AppFrame>

                {/* Toast notifications */}
                <Toaster 
                  position="bottom-right" 
                  theme="system"
                  toastOptions={{
                    duration: 4000,
                    className: "apple-glass border text-foreground font-sans text-xs font-semibold rounded-2xl shadow-2xl backdrop-blur-3xl",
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