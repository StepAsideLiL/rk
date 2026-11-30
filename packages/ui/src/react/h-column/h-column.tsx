"use client";

import type { ComponentProps } from "react";
import { createParts } from "@ui-sdk/react/primitive";
import { hColumn } from "../../primitive/h-column";
import { cnPart } from "../../lib/cn";

const parts = createParts(hColumn, {
  root: "div",
  cell: "div",
});

function HColumnRoot({ className, ...props }: ComponentProps<typeof parts.Root>) {
  return <parts.Root {...props} className={cnPart("flex gap-4", className)} />;
}

function HColumnCell({ className, ...props }: ComponentProps<typeof parts.Cell>) {
  return (
    <parts.Cell
      {...props}
      className={cnPart(
        "bg-muted/40 text-muted-foreground flex min-w-0 flex-1 flex-col gap-1 rounded-lg data-[h=start]:items-start data-[h=center]:items-center data-[h=end]:items-end data-[h=stretch]:items-stretch data-[v=top]:justify-start data-[v=center]:justify-center data-[v=bottom]:justify-end data-[v=stretch]:justify-normal",
        className,
      )}
    />
  );
}

const HColumn = {
  Root: HColumnRoot,
  Cell: HColumnCell,
};

export { HColumn };
