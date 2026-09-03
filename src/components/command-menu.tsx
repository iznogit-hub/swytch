"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Terminal, Zap, Crosshair, Users, ShieldCheck,
  LogOut, Globe, Moon, Sun, Briefcase, LayoutGrid, Component, BookOpen, FolderGit2,
  Send, Activity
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

  const runCommand = React.useCallback((command: () => unknown) => {
    play("click");
    setOpen(false);
    command();
  }, [play]);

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
      <CommandInput placeholder="Execute command or search studio..." />
      <CommandList>
        <CommandEmpty>No directives found.</CommandEmpty>
        
        <CommandGroup heading="Swytch OS Navigation">
          <CommandItem onSelect={() => runCommand(() => router.push("/publishing"))}>
            <Send className="mr-2 h-4 w-4 text-violet-400" />
            <span className="font-bold text-violet-300">Publishing Studio // Distribution Engine</span>
            <CommandShortcut>PUB</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/team"))}>
            <Users className="mr-2 h-4 w-4 text-pink-400" />
            <span className="font-bold text-pink-300">Team &amp; Channel Connections</span>
            <CommandShortcut>TEAM</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/system"))}>
            <Activity className="mr-2 h-4 w-4 text-amber-400" />
            <span className="font-bold text-amber-300">System Diagnostics &amp; PM2 Health</span>
            <CommandShortcut>SYS</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/analytics/algo-matrix"))}>
            <Zap className="mr-2 h-4 w-4 text-violet-400" />
            <span className="font-bold text-violet-300">Algo-Matrix // Algorithmic Intelligence</span>
            <CommandShortcut>MTRX</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/settings/connections"))}>
            <Terminal className="mr-2 h-4 w-4 text-emerald-400" />
            <span>Connections &amp; Account Switcher</span>
            <CommandShortcut>CONN</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/advisor"))}>
            <Zap className="mr-2 h-4 w-4 text-[#ccff00]" />
            <span className="font-bold text-[#ccff00]">AURA // AI Growth Advisor</span>
            <CommandShortcut>AI</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/dashboard"))}>
            <LayoutGrid className="mr-2 h-4 w-4 text-[#ccff00]" />
            <span>Dashboard // Playbooks &amp; Frameworks</span>
            <CommandShortcut>HQ</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/vip/naina"))}>
            <Crosshair className="mr-2 h-4 w-4 text-[#bbf246]" />
            <span>VIP PR Influencer Gateway</span>
            <CommandShortcut>VIP</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/niche/tattoo/demo"))}>
            <Users className="mr-2 h-4 w-4 text-[#bbf246]" />
            <span>Growth Engines Simulator</span>
            <CommandShortcut>SIM</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/"))}>
            <Globe className="mr-2 h-4 w-4 text-[#ccff00]" />
            <span>Public Home // AI Drop Hub</span>
          </CommandItem>
        </CommandGroup>

        {isAdmin && (
           <>
            <CommandSeparator className="bg-white/10" />
            <CommandGroup heading="Administration">
                <CommandItem onSelect={() => runCommand(() => router.push("/overseer"))} className="data-[selected=true]:bg-amber-950/20 data-[selected=true]:text-amber-400">
                    <ShieldCheck className="mr-2 h-4 w-4 text-amber-400" />
                    <span className="text-amber-400 font-bold">Overseer Command Console</span>
                    <CommandShortcut>ADM</CommandShortcut>
                </CommandItem>
            </CommandGroup>
           </>
        )}

        {userData && (
            <>
                <CommandSeparator className="bg-white/10" />
                <CommandGroup>
                    <CommandItem onSelect={handleLogout} className="data-[selected=true]:bg-rose-950/20">
                        <LogOut className="mr-2 h-4 w-4 text-rose-500" />
                        <span>Sign Out Account</span>
                    </CommandItem>
                </CommandGroup>
            </>
        )}
      </CommandList>
      <div className="border-t border-white/10 p-2.5 bg-[#050609] text-[10px] text-slate-500 font-mono flex justify-between items-center uppercase">
         <span>LOYALTIES EMPIRE OS v3.2</span>
         <div className="flex gap-2 font-bold text-slate-400"><span>CTRL</span><span>K</span></div>
      </div>
    </CommandDialog>
  );
}