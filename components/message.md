> For AI agents: the complete documentation index is available at https://abworks-dev.github.io/aboard-docs/llms.txt, the full documentation bundle is available at https://abworks-dev.github.io/aboard-docs/llms-full.txt.

# Message

Pass a message with a role and an array of parts. This example renders a synthetic assistant message with a text part containing Markdown. The component displays the supplied content locally.


````
import { Message } from '@aboard/ai-ui/message';

export function Example() {
  return <Message message={{
    id: 'docs-preview',
    role: 'assistant',
    parts: [{ type: 'text', text: "**Workspace ready.** Open a document to begin." }],
  }} />;
}
````
