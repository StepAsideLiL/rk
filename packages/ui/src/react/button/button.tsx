"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { createParts, type PartProps } from "@ui-sdk/react/primitive";
import { button, type ButtonOptions } from "../../primitive/button";
import { cnPart } from "../../lib/cn";

const parts = createParts(button, {
  root: "button",
  content: "div",
});

const buttonVariants = cva(
  "border-border bg-background hover:bg-accent focus-visible:outline-ring inline-flex h-9 items-center justify-center gap-2 rounded-md border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        default: "",
        primary: "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;

type ButtonProps = ButtonOptions &
  Omit<PartProps<"button">, "type" | "render"> & {
    variant?: ButtonVariant;
  };

function Button({
  tooltip,
  tooltipSide,
  variant = "default",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <parts.Root
      {...props}
      tooltip={tooltip}
      tooltipSide={tooltipSide}
      className={cnPart(buttonVariants({ variant }), className)}
      render={(rootProps, state) => (
        <>
          <button {...rootProps}>
            {typeof children === "function" ? children(state) : children}
          </button>
          <parts.Content
            side={tooltipSide}
            className="bg-primary text-primary-foreground origin-(--transform-origin) rounded-md px-2.5 py-1.5 text-xs leading-none font-medium shadow-lg transition-[opacity,scale] duration-120 ease-out data-starting-style:opacity-0 data-starting-style:scale-95 data-ending-style:opacity-0 data-ending-style:scale-95"
          >
            {tooltip}
          </parts.Content>
        </>
      )}
    />
  );
}

export { Button, buttonVariants };
export type { ButtonProps, ButtonVariant };
