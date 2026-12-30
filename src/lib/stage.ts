import { useSyncExternalStore } from "react";

/**
 * The "stage" is covered by the preloader on first load and by the page curtain during
 * navigation. Entrance animations wait for whenStageOpen() so they never play unseen.
 */
export type CurtainPhase = "idle" | "cover" | "reveal";
type Curtain = { phase: CurtainPhase; label: string };

const COVER_MS = 720;
let curtain: Curtain = { phase: "idle", label: "" };
let covered: Promise<void> | null = null;
let open!: () => void;
let stage = new Promise<void>((resolve) => (open = resolve));
const listeners = new Set<() => void>();

function set(next: Curtain) {
  curtain = next;
  listeners.forEach((l) => l());
}

export const whenStageOpen = () => stage;
export const openStage = () => open();
export const whenCovered = () => covered ?? Promise.resolve();

export function coverStage(label: string) {
  stage = new Promise<void>((resolve) => (open = resolve));
  covered = new Promise((resolve) => setTimeout(resolve, COVER_MS));
  set({ phase: "cover", label });
}

export function revealStage() {
  if (curtain.phase !== "cover") return;
  covered = null;
  set({ ...curtain, phase: "reveal" });
  setTimeout(open, 250);
}

const serverCurtain = curtain;
export function useCurtain() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => curtain,
    () => serverCurtain,
  );
}
