"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Zap,
  Users,
  ShieldCheck,
  LogOut,
  Send,
  Activity,
  Instagram,
  Facebook,
  Phone,
  Radio,
  BarChart3,
  MessageSquare,
  Key,
  Sparkles,
  QrCode,
  Tag,
  Headphones,
  LayoutGrid,
  Flame,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { useSfx } from "@/hooks/use-sfx";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { toast } from "sonner";

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { play } = useSfx();
  const { userData } = useAuth();

  const isAdmin = userData?.email === "iznoatwork@gmail.com";

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
        if (!open) play("hover");
      }
    };
    window.addEventListener("keydown", down);
    window.addEventListener("open-command-menu", () => setOpen(true));
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("open-command-menu", () => setOpen(true));
    };
  }, [play]);

  const runCommand = React.useCallback(
    (command: () => unknown) => {
      play("click");
      setOpen(false);
      command();
    },
    [play]
  );

  const handleLogout = async () => {
    play("off");
    setOpen(false);
    try {
      await signOut(auth);
      toast.success("SESSION_TERMINATED", { description: "You have been logged out." });
      router.push("/");
    } catch (error) {
      toast.error("ERROR", { description: "Failed to terminate session." });
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Execute command or jump to workspace..." />
      <CommandList className="bg-[#0e0e12] text-white">
        <CommandEmpty>No directives found.</CommandEmpty>

        {/* 1. INSTAGRAM PILLAR */}
        <CommandGroup heading="Instagram Creator Pillar">
          <CommandItem onSelect={() => runCommand(() => router.push("/publishing"))}>
            <Instagram className="mr-2 h-4 w-4 text-pink-400" />
            <span className="font-bold text-pink-300">Reels Publisher (Dual-Tenant Collab)</span>
            <CommandShortcut>PUB</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/analytics"))}>
            <Flame className="mr-2 h-4 w-4 text-[#ff2d78]" />
            <span className="font-bold text-pink-300">Viral Trends &amp; AI Radar</span>
            <CommandShortcut>TRND</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/analytics/algo-matrix"))}>
            <BarChart3 className="mr-2 h-4 w-4 text-pink-400" />
            <span>Algo-Matrix (0s-60s Retention Radar)</span>
            <CommandShortcut>MTRX</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/ugc"))}>
            <Tag className="mr-2 h-4 w-4 text-pink-400" />
            <span>UGC Wall (Customer Testimonials)</span>
            <CommandShortcut>UGC</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/engagement"))}>
            <MessageSquare className="mr-2 h-4 w-4 text-pink-400" />
            <span>Comment-to-DM Inbound Automation</span>
            <CommandShortcut>INBOX</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator className="bg-zinc-800" />

        {/* 2. FACEBOOK PILLAR */}
        <CommandGroup heading="Facebook Broadcast Pillar">
          <CommandItem onSelect={() => runCommand(() => router.push("/live"))}>
            <Radio className="mr-2 h-4 w-4 text-blue-400" />
            <span className="font-bold text-blue-300">Live RTMP Broadcast Studio</span>
            <CommandShortcut>LIVE</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/publishing"))}>
            <Facebook className="mr-2 h-4 w-4 text-blue-400" />
            <span>Facebook Page Distribution &amp; Stories</span>
            <CommandShortcut>PAGE</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator className="bg-zinc-800" />

        {/* 3. WHATSAPP PILLAR */}
        <CommandGroup heading="WhatsApp Commerce Pillar">
          <CommandItem onSelect={() => runCommand(() => router.push("/whatsapp/groups"))}>
            <Users className="mr-2 h-4 w-4 text-emerald-400" />
            <span className="font-bold text-emerald-300">VIP Broadcast Groups</span>
            <CommandShortcut>WA</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/whatsapp/calls"))}>
            <Headphones className="mr-2 h-4 w-4 text-emerald-400" />
            <span>WebRTC 1-on-1 Consultation Calls</span>
            <CommandShortcut>CALL</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/whatsapp/qr"))}>
            <QrCode className="mr-2 h-4 w-4 text-emerald-400" />
            <span>Dynamic QR Code Lead Generator</span>
            <CommandShortcut>QR</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator className="bg-zinc-800" />

        {/* 4. CORE OS & SECURITY */}
        <CommandGroup heading="Core OS &amp; Token Keyring">
          <CommandItem onSelect={() => runCommand(() => router.push("/dashboard"))}>
            <LayoutGrid className="mr-2 h-4 w-4 text-pink-400" />
            <span className="font-bold text-white">Dashboard Cockpit</span>
            <CommandShortcut>HQ</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/advisor"))}>
            <Sparkles className="mr-2 h-4 w-4 text-pink-400" />
            <span className="font-bold text-pink-300">Llama 3 AI Copilot</span>
            <CommandShortcut>AI</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/settings/connections"))}>
            <Key className="mr-2 h-4 w-4 text-emerald-400" />
            <span>Token Vault (AES-256 Keyring)</span>
            <CommandShortcut>VAULT</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/team"))}>
            <Users className="mr-2 h-4 w-4 text-violet-400" />
            <span>Team &amp; Creator Profiles</span>
            <CommandShortcut>TEAM</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/system/check/all"))}>
            <ShieldCheck className="mr-2 h-4 w-4 text-emerald-400" />
            <span>90/90 System Master Checks</span>
            <CommandShortcut>90</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/system/logs"))}>
            <Activity className="mr-2 h-4 w-4 text-amber-400" />
            <span>Real-Time Firestore Activity Logs</span>
            <CommandShortcut>LOGS</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        {isAdmin && (
          <>
            <CommandSeparator className="bg-zinc-800" />
            <CommandGroup heading="Overseer Control">
              <CommandItem
                onSelect={() => runCommand(() => router.push("/overseer"))}
                className="data-[selected=true]:bg-pink-950/20 data-[selected=true]:text-pink-400"
              >
                <ShieldCheck className="mr-2 h-4 w-4 text-pink-400" />
                <span className="text-pink-400 font-bold">Overseer Deployments &amp; Tokens</span>
                <CommandShortcut>ADM</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </>
        )}

        {userData && (
          <>
            <CommandSeparator className="bg-zinc-800" />
            <CommandGroup>
              <CommandItem onSelect={handleLogout} className="data-[selected=true]:bg-rose-950/20">
                <LogOut className="mr-2 h-4 w-4 text-rose-500" />
                <span>Sign Out Account</span>
              </CommandItem>
            </CommandGroup>
          </>
        )}
      </CommandList>
      <div className="border-t border-zinc-800 p-2.5 bg-black text-[10px] text-zinc-500 font-mono flex justify-between items-center uppercase">
        <span className="text-pink-400 font-bold">SWYTCH OS v3.2 &bull; Graph API v23.0</span>
        <div className="flex gap-2 font-bold text-zinc-400">
          <span>CTRL</span>
          <span>K</span>
        </div>
      </div>
    </CommandDialog>
  );
}