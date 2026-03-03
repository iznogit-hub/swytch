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

// --- FONTS ---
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

// --- METADATA (SEO & BROWSER TAB) ---
export const metadata: Metadata = {
  title: "LOYALTIES | Trustless Marketing Infrastructure",
  description: "One click gamified trustless marketing. Deploy campaigns, track PR, and scale your brand with absolute transparency.",
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/manifest.json",
};

// --- VIEWPORT (MOBILE SCALING) ---
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false, // Prevents zooming for "App-like" feel
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${orbitron.variable} ${mono.variable} font-sans bg-black text-white antialiased selection:bg-cyan-900 selection:text-white overflow-x-hidden min-h-screen`}
      >
        {/* THEME PROVIDER */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {/* SOUND ENGINE */}
          <SoundProvider>
            {/* AUTHENTICATION STATE */}
            <AuthProvider>
              {/* REALTIME DB LISTENERS */}
              <RealtimeProvider>
                
                {/* 🔴 TACTICAL OVERLAY: Pointer Events None is CRITICAL here */}
                <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999]">
                  <Cursor />
                </div>

                {/* 🔴 CORE ARCHITECTURE (Handles Global State/Loading) */}
                {children}

                {/* 🔴 INDUSTRIAL NOTIFICATIONS (Updated to Loyalties Cyan) */}
                <Toaster 
                  position="bottom-right" 
                  toastOptions={{
                    style: {
                      background: 'rgba(5, 5, 5, 0.95)',
                      border: '1px solid rgba(8, 145, 178, 0.3)', // Cyan border
                      color: 'white',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      backdropFilter: 'blur(12px)',
                      borderRadius: '8px', 
                    },
                    className: "font-mono"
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