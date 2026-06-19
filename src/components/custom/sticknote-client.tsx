"use client";

import {
  createContext,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
  useContext,
  useState,
} from "react";
import { Button } from "../ui/button";

export const Mode = { Normal: "Normal", Edit: "Edit" } as const;
export type Mode = (typeof Mode)[keyof typeof Mode];

const Context = createContext<[Mode, Dispatch<SetStateAction<Mode>>] | null>(
  null,
);

export function ModeContext({
  children,
  defaultMode = "Normal",
}: PropsWithChildren<{ defaultMode: Mode }>) {
  const value = useState<Mode>(defaultMode);
  return <Context value={value}>{children}</Context>;
}

export function useMode() {
  const context = useContext(Context);
  if (context === null) {
    throw new Error("<ModeTrigger> need to be wrapped in <ModeContext>");
  }
  return context;
}

export function ModeTrigger({
  children,
  mode,
}: PropsWithChildren<{ mode: Mode }>) {
  const [_, setMode] = useMode();

  return (
    <button type="button" onClick={() => setMode(mode)}>
      {children}
    </button>
  );
}

export function ModeContent({
  children,
  showOnMode,
}: PropsWithChildren<{ showOnMode: Mode }>) {
  const [mode] = useMode();
  if (mode !== showOnMode) return null;
  return <>{children}</>;
}
