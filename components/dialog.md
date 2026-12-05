> For AI agents: the complete documentation index is available at https://abworks-dev.github.io/aboard-docs/llms.txt, the full documentation bundle is available at https://abworks-dev.github.io/aboard-docs/llms-full.txt.

# Dialog

Use a dialog when a short task needs the reader’s full attention. Give it a title, describe the decision, and keep a clear way to dismiss it. Press Escape to close this example and return focus to its trigger.


````
import { Button } from '@aboard/ui/core/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@aboard/ui/core/dialog';

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Open preview</DialogTrigger>
      <DialogContent showCloseButton={false} closeLabel="Close">
        <DialogTitle>Review changes</DialogTitle>
        <DialogDescription>Confirm the details before applying changes.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
````

`showCloseButton` adds a close control. Set `closeLabel` to a name appropriate for the page’s language.
