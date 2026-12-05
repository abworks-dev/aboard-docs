> For AI agents: the complete documentation index is available at https://abworks-dev.github.io/aboard-docs/llms.txt, the full documentation bundle is available at https://abworks-dev.github.io/aboard-docs/llms-full.txt.

# Quickstart

Start with a workspace where you can write text and a **当前文本** (Current text) link for your Workbench instance. Its path is `/app/records` on the Workbench address. The current release opens this view through existing text links. The sidebar and command palette no longer list it. The steps below use the Chinese labels shown in Workbench.

## Open a workspace

- **Local installation.** Select **打开工作台** in the Aboard launcher and sign in if prompted. Use the workspace switcher in the sidebar to select your workspace. Follow the prompt if you see **打开并进入** or **进入工作区**. From the workspace management page, you can also select **读取工作区列表**, choose a workspace, and follow the prompts to open it.
- **Self-hosted web.** Open the Workbench address supplied by your administrator and sign in. Use **选择工作区** at the top of the sidebar to switch to an accessible, already-open workspace.

## Preview and confirm the save

1. Return to **当前文本**. If you opened workspace management from the text page, use the browser’s Back button to return to that page. Select **新建文本草稿** to create a draft.
2. Enter `First save` in **文本标题** and `This sample text verifies saving and reopening.` in **文本正文**.
3. Select **获取真实保存预览**. Check the title and the proposed text under **真实候选与差异**. If you edit the draft again, request a fresh preview.
4. Select **明确确认此预览并保存** once and wait for **保存已确认**. If Workbench reports an unknown result, [look up the original save](https://abworks-dev.github.io/aboard-docs/troubleshooting.md#save-result-unknown).

![Save preview in a sample workspace showing before and after text and the confirmation button](./screenshots/first-save-preview.png)

## Read the saved record

1. Select **正式复读保存结果与列表**. Check that the readback agrees with the saved content, version, and operation.
2. The next time you open Workbench, return to **当前文本** in the same workspace. Select **读取文本列表**, open **First save**, and check the content and version under **正式文本**. Use **下一页文本** if the list has more pages.

![The saved sample record after reopening, showing its title, current version, and text](./screenshots/first-save-readback.png)

See [Troubleshooting](https://abworks-dev.github.io/aboard-docs/troubleshooting.md) if the workspace is missing or your account can only read records.
