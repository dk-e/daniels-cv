"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cv } from "@/content/cv";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      className="no-print sticky top-0 z-50 border-b bg-background/95 backdrop-blur-xl"
    >
      <div className="relative mx-auto flex h-20 max-w-[1168px] items-center justify-between px-6 sm:px-10">
        <a
          href="#"
          aria-label={`${cv.name}, back to top`}
          className="flex items-center gap-3"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-foreground text-xs font-semibold tracking-tight text-white">
            {cv.initials}
            <span className="text-[#aebdff]">.</span>
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            {cv.domain}
          </span>
        </a>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {cv.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden border-border bg-transparent text-xs shadow-none sm:inline-flex"
          >
            <a href={`mailto:${cv.email}`}>
              Let’s talk <ArrowUpRight className="size-3.5" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            ref={menuButton}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
        {open && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute inset-x-4 top-[70px] flex flex-col rounded-xl border bg-card p-2 shadow-lg md:hidden"
          >
            {cv.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
