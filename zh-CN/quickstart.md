> For AI agents: the complete documentation index is available at https://abworks-dev.github.io/aboard-docs/zh-CN/llms.txt, the full documentation bundle is available at https://abworks-dev.github.io/aboard-docs/zh-CN/llms-full.txt.

# 快速开始

准备一个你有权编辑文本的工作区，以及这个工作台的「当前文本」链接（路径为 `/app/records`）。请在工作台自己的地址打开它。当前版本通过已有文本链接进入此页，侧栏和命令面板已移除该入口。下面以新建「第一次保存」为例。

## 打开工作区

- **本机运行**。从 Aboard 启动器选择「打开工作台」，按提示登录。在侧栏打开工作区切换器，选择目标工作区；如果出现「打开并进入」或「进入工作区」，按提示继续。如果你在工作区管理页，选择「读取工作区列表」，选中目标后按页面提示打开并进入。
- **自托管 Web**。访问管理员提供的 Workbench 地址并登录。用侧栏顶部的「选择工作区」切换到你有权访问且已打开的工作区。

## 预览并确认保存

1. 回到「当前文本」。如果刚从文本页进入工作区管理，可按浏览器「后退」回到原文本页。选择「新建文本草稿」。
2. 在「文本标题」输入 `第一次保存`，在「文本正文」输入 `这是一段用来验证保存与重开的样例文本。`。
3. 选择「获取真实保存预览」。在「真实候选与差异」中核对标题和修改后的正文。如果修改了草稿，重新获取预览。
4. 核对无误后，选择「明确确认此预览并保存」。等待页面显示「保存已确认」。如果页面显示结果未知，按[原保存操作排障](https://abworks-dev.github.io/aboard-docs/zh-CN/troubleshooting.md#%E4%BF%9D%E5%AD%98%E7%BB%93%E6%9E%9C%E6%9C%AA%E7%9F%A5)调查。

![合成工作区中的保存预览，显示修改前、修改后和确认保存按钮](../screenshots/first-save-preview.png)

## 从正式记录复读

1. 选择「正式复读保存结果与列表」，确认复读与原保存内容、版本及操作一致。
2. 下次打开工作台时，回到同一个工作区的「当前文本」。选择「读取文本列表」，打开「第一次保存」，核对「正式文本」显示的正文和版本。如果列表有多页，使用「下一页文本」继续查找。

![重新打开后读到的正式文本，显示样例标题、当前版本和正文](../screenshots/first-save-readback.png)

工作区不可见或当前账号只能读取时，见[排障](https://abworks-dev.github.io/aboard-docs/zh-CN/troubleshooting.md)。
