import type { Metadata, Viewport } from "next";
import { Orbitron, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

// --- PROVIDERS ---
import { AuthProvider } from "@/lib/context/auth-context";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { RealtimeProvider } from "@/providers/realtime-provider"; 

// --- GLOBAL UI ---
import { Cursor } from "@/components/ui/cursor"; 

// --- FONTS (Optimized with display swap and variable subsets) ---
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-sans",
  display: "swap",
});

const orbitron = Orbitron({ 
  subsets: ["latin"], 
  variable: "--font-orbitron",
  display: "swap",
});

const mono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: "swap",
});

// --- METADATA (High-Ticket Branding & SEO) ---
export const metadata: Metadata = {
  title: {
    default: "Loyalties Network | Premium Empire Infrastructure",
    template: "%s | Loyalties Network"
  },
  description: "Stop renting, start owning. Deploy high-speed custom architectures, modular UI power-ups, and viral growth playbooks. Built for the next generation of Indian founders.",
  keywords: ["SaaS Builder", "Custom Websites India", "AI Agency", "Digital Empire", "Hustle Culture UI"],
  authors: [{ name: "Loyalties Network" }],
  creator: "Loyalties Network",
  metadataBase: new URL("https://loyalties.network"), // Replace with your production domain
  openGraph: {
    title: "Loyalties Network | Build Your Digital Empire",
    description: "Modular architectures and viral growth protocols for high-ticket creators and businesses.",
    url: "/",
    siteName: "Loyalties Network",
    images: [
      {
        url: "/og-main.jpg", // Ensure this exists in your public folder
        width: 1200,
        height: 630,
        alt: "Loyalties Network Empire Console",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Loyalties Network | Fast & Custom Websites",
    description: "Launch your custom, high-speed website today. Own your brand online.",
    images: ["/og-main.jpg"],
    creator: "@loyalties_net",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

// --- VIEWPORT (Mobile & Theme Optimization) ---
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Prevent zoom on mobile inputs to keep the "App" feel */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </head>
      <body
        className={`${inter.variable} ${orbitron.variable} ${mono.variable} font-sans bg-black text-zinc-300 antialiased selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden min-h-screen`}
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
                
                {/* 🎯 CUSTOM CURSOR: Restricted to Large Screens */}
                <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999]">
                  <Cursor />
                </div>

                {/* ⚡ MAIN CONTENT WRAPPER */}
                <div className="relative flex flex-col min-h-screen">
                  {children}
                </div>

                {/* 🔔 NOTIFICATION SYSTEM (Synced with Emerald/Empire Vibe) */}
                <Toaster 
                  position="bottom-right" 
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: 'rgba(10, 11, 14, 0.9)',
                      border: '1px solid rgba(16, 185, 129, 0.2)', // Emerald border
                      color: '#ecfdf5', // Emerald-50
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      backdropFilter: 'blur(16px)',
                      borderRadius: '12px',
                      boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)',
                    },
                    className: "empire-toast",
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