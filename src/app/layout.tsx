import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

// --- PROVIDERS ---
import { AuthProvider } from "@/lib/context/auth-context";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { RealtimeProvider } from "@/providers/realtime-provider"; 

// --- FONTS ---
const sans = Plus_Jakarta_Sans({ 
  subsets: ["latin"], 
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: "swap",
});

// --- METADATA ---
export const metadata: Metadata = {
  title: {
    default: "Loyalties Network | High-Speed Digital Architectures for Indian SMBs",
    template: "%s | Loyalties Network"
  },
  description: "Deploy high-converting custom websites, local SEO dominators, modular UI power-ups, and viral growth playbooks in under 24 hours.",
  keywords: ["SaaS Builder", "Custom Websites India", "Local Business Growth", "Website Development", "High Performance Web Apps"],
  authors: [{ name: "Loyalties Network" }],
  creator: "Loyalties Network",
  metadataBase: new URL("https://loyalties.network"),
  openGraph: {
    title: "Loyalties Network | Deploy Your Digital Empire",
    description: "Modular architectures, verified payment gateways, and viral growth protocols for high-growth businesses.",
    url: "/",
    siteName: "Loyalties Network",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Loyalties Network | Fast & Custom Websites",
    description: "Launch your custom, high-speed website today. Own your brand online.",
    creator: "@loyalties_net",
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
  themeColor: "#08090e",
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
      </head>
      <body
        className={`${sans.variable} ${display.variable} ${mono.variable} font-sans bg-[#08090e] text-slate-100 antialiased selection:bg-indigo-600 selection:text-white overflow-x-hidden min-h-screen`}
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
                <div className="relative flex flex-col min-h-screen bg-[#08090e] text-slate-100">
                  {children}
                </div>

                {/* 🔔 NOTIFICATION SYSTEM (Obsidian Aurora Glass) */}
                <Toaster 
                  position="bottom-right" 
                  theme="dark"
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: 'rgba(14, 18, 27, 0.95)',
                      backdropFilter: 'blur(16px)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#f8fafc',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '13px',
                      fontWeight: '600',
                      borderRadius: '16px',
                      boxShadow: '0 20px 40px -10px rgba(0,0,0,0.7), 0 0 20px -5px rgba(99,102,241,0.3)',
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