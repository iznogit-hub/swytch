"use client";

import { useCallback, useEffect, useState } from "react";
import { useSfx } from "@/hooks/use-sfx";

const STORAGE_POINTS_KEY = "ls_reader_points";
const STORAGE_CHAPTERS_KEY = "ls_collected_chapters";
const STORAGE_BADGES_KEY = "ls_reader_badges";

export function useReaderPoints() {
  const [points, setPoints] = useState<number>(150); // Welcome bonus of 150 pts
  const [collectedChapters, setCollectedChapters] = useState<number[]>([0]); // Monday unlocked by default
  const [badges, setBadges] = useState<string[]>(["First Edition Initiate"]);
  const [lastUnlockedDay, setLastUnlockedDay] = useState<number | null>(null);
  const [newBadgeAlert, setNewBadgeAlert] = useState<string | null>(null);

  const { play } = useSfx();

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const savedPoints = localStorage.getItem(STORAGE_POINTS_KEY);
      if (savedPoints) setPoints(parseInt(savedPoints, 10));

      const savedChapters = localStorage.getItem(STORAGE_CHAPTERS_KEY);
      if (savedChapters) setCollectedChapters(JSON.parse(savedChapters));

      const savedBadges = localStorage.getItem(STORAGE_BADGES_KEY);
      if (savedBadges) setBadges(JSON.parse(savedBadges));
    } catch {
      // Safe fallback
    }
  }, []);

  // Save changes to localStorage
  const saveState = useCallback((newPoints: number, newChapters: number[], newBadges: string[]) => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_POINTS_KEY, String(newPoints));
      localStorage.setItem(STORAGE_CHAPTERS_KEY, JSON.stringify(newChapters));
      localStorage.setItem(STORAGE_BADGES_KEY, JSON.stringify(newBadges));
    } catch {
      // private mode
    }
  }, []);

  // Collect today's serial chapter
  const collectChapter = useCallback(
    (dayIndex: number): { success: boolean; message: string } => {
      if (collectedChapters.includes(dayIndex)) {
        return { success: false, message: "Chapter piece already stamped in your dossier!" };
      }

      play("success");
      const nextChapters = [...collectedChapters, dayIndex];
      const ptsReward = dayIndex === 6 ? 200 : 50; // Bonus 200 on Sunday finale!
      const nextPoints = points + ptsReward;
      let nextBadges = [...badges];

      // Check if all 7 days collected (0 to 6)
      const allSevenCollected = [0, 1, 2, 3, 4, 5, 6].every((d) => nextChapters.includes(d));
      if (allSevenCollected && !badges.includes("Sovereign Chronicler")) {
        nextBadges.push("Sovereign Chronicler");
        setNewBadgeAlert("Sovereign Chronicler");
      }

      setCollectedChapters(nextChapters);
      setPoints(nextPoints);
      setBadges(nextBadges);
      setLastUnlockedDay(dayIndex);
      saveState(nextPoints, nextChapters, nextBadges);

      return {
        success: true,
        message: `+${ptsReward} Reader Points claimed! Stamped Day ${dayIndex + 1} piece.`,
      };
    },
    [collectedChapters, points, badges, play, saveState]
  );

  // Spend points on festival perks
  const spendPoints = useCallback(
    (cost: number, perkName: string): boolean => {
      if (points < cost) {
        play("error");
        return false;
      }

      play("click");
      const nextPoints = points - cost;
      setPoints(nextPoints);
      saveState(nextPoints, collectedChapters, badges);
      return true;
    },
    [points, collectedChapters, badges, play, saveState]
  );

  return {
    points,
    collectedChapters,
    badges,
    lastUnlockedDay,
    newBadgeAlert,
    setNewBadgeAlert,
    collectChapter,
    spendPoints,
  };
}
