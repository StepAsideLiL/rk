import { Button } from "@rk/ui/react";

import { UiPage } from "../components/ui-page";

export default function ButtonPage() {
  return (
    <UiPage
      title="Button"
      description="A button with a built-in tooltip. The tooltip only appears when a tooltip is provided."
    >
      <section className="border-border bg-card text-card-foreground flex flex-col gap-4 rounded-xl border p-6">
        <h2 className="text-sm font-semibold">Tooltip</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button tooltip="Click me">Click me</Button>
          <Button tooltip="Saves the document" tooltipSide="bottom">
            Save with a bottom tooltip
          </Button>
          <Button tooltip="Opens the release notes" tooltipSide="right" variant="primary">
            Release notes
          </Button>
        </div>
      </section>

      <section className="border-border bg-card text-card-foreground flex flex-col gap-4 rounded-xl border p-6">
        <h2 className="text-sm font-semibold">Without a tooltip</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button>No tooltip</Button>
          <Button variant="primary">Also no tooltip</Button>
        </div>
      </section>
    </UiPage>
  );
}
