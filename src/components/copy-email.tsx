"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );

  async function copy() {
    if (timeout.current) clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timeout.current = setTimeout(() => setStatus("idle"), 3500);
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        onClick={copy}
        variant="outline"
        size="sm"
        className="border-white/25 bg-transparent text-white shadow-none hover:bg-white/10 hover:text-white"
      >
        {status === "copied" ? (
          <Check className="size-3.5" />
        ) : (
          <Copy className="size-3.5" />
        )}
        {status === "copied" ? "Copied" : "Copy email"}
      </Button>
      <span
        role="status"
        className={status === "error" ? "text-xs text-white/90" : "sr-only"}
      >
        {status === "copied"
          ? "Email address copied to clipboard."
          : status === "error"
            ? "Couldn’t copy. Select the email address above."
            : ""}
      </span>
    </div>
  );
}
