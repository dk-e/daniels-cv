"use client";

import { Popover } from "radix-ui";
import { X } from "lucide-react";
import type { ReactNode } from "react";

export function InlineNote({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <Popover.Root>
      <Popover.Trigger className="note-trigger">{label}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className="note no-print"
          aria-label={label}
          sideOffset={8}
          collisionPadding={16}
        >
          <strong>{label}</strong>
          <Popover.Close aria-label="Close note">
            <X size={16} />
          </Popover.Close>
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
