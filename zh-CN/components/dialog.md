> For AI agents: the complete documentation index is available at https://abworks-dev.github.io/aboard-docs/zh-CN/llms.txt, the full documentation bundle is available at https://abworks-dev.github.io/aboard-docs/zh-CN/llms-full.txt.

# Dialog 对话框

需要读者集中处理一项短任务时，可以使用对话框。提供标题、需要确认的内容和明确的关闭方式。在下面的示例中按 Escape 关闭后，焦点回到打开按钮。


````
import { Button } from '@aboard/ui/core/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@aboard/ui/core/dialog';

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>打开预览</DialogTrigger>
      <DialogContent showCloseButton={false} closeLabel="关闭">
        <DialogTitle>审阅更改</DialogTitle>
        <DialogDescription>应用更改前，请核对详细信息。</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
````

`showCloseButton` 控制是否显示关闭按钮。用 `closeLabel` 为按钮设置与页面语言匹配的名称。
