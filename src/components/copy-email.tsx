"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Copy unavailable");
    }
    window.setTimeout(() => setMessage(""), 2000);
  }
  return (
    <button
      type="button"
      className="copy-email no-print"
      aria-label="Copy email address"
      title="Copy email address"
      onClick={copy}
    >
      {message === "Copied" ? <Check /> : <Copy />}
      <span role="status">{message}</span>
    </button>
  );
}
