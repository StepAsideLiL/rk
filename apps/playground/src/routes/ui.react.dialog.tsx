import { Dialog } from "@rk/ui/react";

import { UiPage } from "../components/ui-page";

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-4">
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function DialogPage() {
  return (
    <UiPage
      title="Dialog"
      description="A dialog that keeps the aspect ratio of its content. Its header title prints the dialog name, and closeOnOutsidePress can be turned off."
    >
      <section className="border-border bg-card text-card-foreground flex flex-col gap-4 rounded-xl border p-6">
        <div className="flex flex-wrap items-center gap-3">
          <Dialog.Root name="Setting" closeOnOutsidePress={false}>
            <Dialog.Trigger>Open settings dialog</Dialog.Trigger>

            <Dialog.Backdrop className="fixed inset-0" />

            <Dialog.Content
              ratio={16 / 9}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <Dialog.Header>
                <Dialog.HeaderTitle />
                <Dialog.Close aria-label="Close" variant="icon">
                  <XIcon />
                </Dialog.Close>
              </Dialog.Header>

              <Dialog.Body>
                <div className="flex flex-col gap-4">
                  <label className="flex flex-col gap-1.5 text-sm">
                    Workspace name
                    <input
                      type="text"
                      defaultValue="Acme design"
                      className="border-input bg-background focus-visible:outline-ring h-9 rounded-md border px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-sm">
                    Description
                    <textarea
                      rows={4}
                      defaultValue="Design system and product work."
                      className="border-input bg-background focus-visible:outline-ring resize-none rounded-md border px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
                    />
                  </label>
                  <p className="text-muted-foreground text-sm">
                    Pressing outside this dialog does not close it. Use the close button, Cancel,
                    Save, or Escape.
                  </p>
                </div>
              </Dialog.Body>

              <Dialog.Footer>
                <Dialog.Close>Cancel</Dialog.Close>
                <Dialog.Close variant="primary">Save changes</Dialog.Close>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Root>

          <Dialog.Root name="About this demo">
            <Dialog.Trigger>Open dismissible dialog</Dialog.Trigger>
            <Dialog.Backdrop />
            <Dialog.Content ratio={4 / 3}>
              <Dialog.Header>
                <Dialog.HeaderTitle />
                <Dialog.Close aria-label="Close" variant="icon">
                  <XIcon />
                </Dialog.Close>
              </Dialog.Header>
              <Dialog.Body>
                <p className="text-sm">
                  This one closes on an outside press. The title above comes from the dialog name.
                </p>
              </Dialog.Body>
              <Dialog.Footer>
                <Dialog.Close variant="primary">Close</Dialog.Close>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Root>
        </div>
      </section>
    </UiPage>
  );
}
