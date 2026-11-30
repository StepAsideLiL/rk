"use client";

import type { ComponentProps, ReactNode } from "react";
import { createParts } from "@ui-sdk/react/primitive";
import { sidebar } from "../../primitive/sidebar";
import { cnPart } from "../../lib/cn";

const parts = createParts(sidebar, {
  root: "div",
  toggle: "button",
  container: "div",
  handle: "div",
});

function SidebarRoot({
  children,
  resizeLabel = "Resize sidebar",
  handleClassName,
  className,
  ...props
}: Omit<ComponentProps<typeof parts.Root>, "children"> & {
  children?: ReactNode;
  resizeLabel?: string;
  handleClassName?: ComponentProps<typeof parts.Handle>["className"];
}) {
  return (
    <parts.Root {...props} className={cnPart("bg-muted/40 border-r", className)}>
      {children}
      <parts.Handle
        aria-label={resizeLabel}
        className={cnPart(
          "bg-border/60 hover:bg-ring/60 focus-visible:outline-ring relative w-2 shrink-0 cursor-col-resize touch-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
          handleClassName,
        )}
      />
    </parts.Root>
  );
}

function SidebarContainer({ className, ...props }: ComponentProps<typeof parts.Container>) {
  return (
    <parts.Container
      {...props}
      className={cnPart(
        "w-(--sidebar-width) overflow-hidden transition-[width] duration-160 ease-[ease]",
        className,
      )}
    />
  );
}

function SidebarToggleButton({
  "aria-label": label = "Toggle sidebar",
  className,
  ...props
}: ComponentProps<typeof parts.Toggle>) {
  return (
    <parts.Toggle
      aria-label={label}
      {...props}
      className={cnPart(
        "text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-ring m-2 flex size-9 shrink-0 items-center justify-center self-start rounded-md focus-visible:outline-2 focus-visible:outline-offset-2",
        className,
      )}
    />
  );
}

const Sidebar = {
  Root: SidebarRoot,
  Container: SidebarContainer,
  ToggleButton: SidebarToggleButton,
};

export { Sidebar };
