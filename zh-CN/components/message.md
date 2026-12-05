> For AI agents: the complete documentation index is available at https://abworks-dev.github.io/aboard-docs/zh-CN/llms.txt, the full documentation bundle is available at https://abworks-dev.github.io/aboard-docs/zh-CN/llms-full.txt.

# Message 消息

传入包含角色与内容片段的消息对象。下面使用一条合成助手消息，在文本片段中提供 Markdown，由组件在本地渲染。


````
import { Message } from '@aboard/ai-ui/message';

export function Example() {
  return <Message message={{
    id: 'docs-preview',
    role: 'assistant',
    parts: [{ type: 'text', text: "**工作区已就绪。** 打开文档即可开始。" }],
  }} />;
}
````
