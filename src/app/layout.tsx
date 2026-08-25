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
    <html lang="en" className="light scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Prevent zoom on mobile inputs to keep the "App" feel */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </head>
      <body
        className={`${inter.variable} ${orbitron.variable} ${mono.variable} font-sans bg-[#F7F7F8] text-[#1F1F23] antialiased selection:bg-[#9146FF] selection:text-white overflow-x-hidden min-h-screen`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SoundProvider>
            <AuthProvider>
              <RealtimeProvider>

                {/* ⚡ MAIN CONTENT WRAPPER */}
                <div className="relative flex flex-col min-h-screen">
                  {children}
                </div>

                {/* 🔔 NOTIFICATION SYSTEM (Twitch Purple Light Theme) */}
                <Toaster 
                  position="bottom-right" 
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: '#FFFFFF',
                      border: '1px solid #E5E5EA',
                      color: '#1F1F23',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '12px',
                      fontWeight: '600',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                    },
                    className: "light-toast",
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