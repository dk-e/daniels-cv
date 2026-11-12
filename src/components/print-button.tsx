"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintButton() {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="print-button"
      aria-label="Print CV"
      onClick={() => window.print()}
    >
      <Printer aria-hidden="true" className="size-3.5" />
    </Button>
  );
}
