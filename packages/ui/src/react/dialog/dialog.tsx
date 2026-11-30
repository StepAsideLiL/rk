"use client";

import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { createParts } from "@ui-sdk/react/primitive";
import { dialog } from "../../primitive/dialog";
import { buttonVariants, type ButtonVariant } from "../button";
import { cnPart } from "../../lib/cn";

const parts = createParts(dialog, {
  trigger: "button",
  backdrop: "div",
  content: "div",
  title: "h2",
  close: "button",
  header: "div",
  body: "div",
  footer: "div",
});

const dialogCloseVariants = cva("", {
  variants: {
    variant: {
      default: buttonVariants({ variant: "default" }),
      primary: buttonVariants({ variant: "primary" }),
      icon: "text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-ring -m-2 flex size-8 shrink-0 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type DialogCloseVariant = NonNullable<VariantProps<typeof dialogCloseVariants>["variant"]>;

function DialogTrigger({
  variant = "default",
  className,
  ...props
}: ComponentProps<typeof parts.Trigger> & { variant?: ButtonVariant }) {
  return <parts.Trigger {...props} className={cnPart(buttonVariants({ variant }), className)} />;
}

function DialogBackdrop({ className, ...props }: ComponentProps<typeof parts.Backdrop>) {
  return <parts.Backdrop {...props} className={cnPart("bg-black/50", className)} />;
}

function DialogContent({ className, ...props }: ComponentProps<typeof parts.Content>) {
  return (
    <parts.Content
      {...props}
      className={cnPart(
        "bg-card text-card-foreground border-border flex aspect-(--dialog-ratio,auto) max-h-[85vh] w-[min(90vw,900px)] flex-col overflow-hidden rounded-xl border shadow-2xl",
        className,
      )}
    />
  );
}

function DialogHeader({ className, ...props }: ComponentProps<typeof parts.Header>) {
  return (
    <parts.Header
      {...props}
      className={cnPart(
        "border-border flex shrink-0 items-start justify-between gap-4 border-b px-6 py-4",
        className,
      )}
    />
  );
}

function DialogBody({ className, ...props }: ComponentProps<typeof parts.Body>) {
  return (
    <parts.Body
      {...props}
      className={cnPart("min-h-0 flex-1 overflow-y-auto px-6 py-5", className)}
    />
  );
}

function DialogFooter({ className, ...props }: ComponentProps<typeof parts.Footer>) {
  return (
    <parts.Footer
      {...props}
      className={cnPart(
        "border-border bg-muted/30 flex shrink-0 items-center justify-end gap-2 border-t px-6 py-3",
        className,
      )}
    />
  );
}

function DialogClose({
  variant = "default",
  className,
  ...props
}: ComponentProps<typeof parts.Close> & { variant?: DialogCloseVariant }) {
  return <parts.Close {...props} className={cnPart(dialogCloseVariants({ variant }), className)} />;
}

function DialogHeaderTitle({ children, className, ...props }: ComponentProps<typeof parts.Title>) {
  return (
    <parts.Title {...props} className={cnPart("text-xl font-semibold tracking-tight", className)}>
      {children ?? ((state) => state.name)}
    </parts.Title>
  );
}

const Dialog = {
  Root: parts.Root,
  Trigger: DialogTrigger,
  Backdrop: DialogBackdrop,
  Content: DialogContent,
  Header: DialogHeader,
  HeaderTitle: DialogHeaderTitle,
  Body: DialogBody,
  Footer: DialogFooter,
  Close: DialogClose,
};

export { Dialog };
export type { DialogCloseVariant };
