"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";

type State = "idle" | "copied" | "failed";

const LABELS: Record<State, string> = {
  idle: "copy email",
  copied: "copied!",
  failed: "couldn’t copy",
};

export default function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: State = "copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      next = "failed";
    }
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  }

  return (
    <Button size="sm" onClick={copy} aria-live="polite">
      {LABELS[state]}
    </Button>
  );
}
