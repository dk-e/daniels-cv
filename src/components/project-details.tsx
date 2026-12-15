"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function ProjectDetails({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button
        type="button"
        className="project-toggle no-print"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {open ? "Hide details" : "Show details"}
        <span className="sr-only"> for {name}</span>
        <ChevronDown size={15} />
      </button>
      <div id={id} className={open ? undefined : "print-only"}>
        {children}
      </div>
    </>
  );
}
