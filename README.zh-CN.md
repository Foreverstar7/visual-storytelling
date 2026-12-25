# Visual Storytelling

[English](README.md) · **简体中文**

用一句想法、一份已有 PPT 或一篇完整讲稿，都可以让 Codex 制作单文件 HTML 演示。离线打开，滚轮能停在图形变化的中途，方向键可以逐步推进。

[体验演示](https://foreverstar7.github.io/visual-storytelling/zh.html) · [安装](#安装) · [查看技能指令](skills/visual-storytelling/SKILL.md)

[![库存检查和贺卡分成两条路径，再汇合到打包环节。](docs/images/order-zh.webp)](https://foreverstar7.github.io/visual-storytelling/order/zh.html)

## 对照讲稿看演示

| 案例 | 试一试 | 讲稿 |
| --- | --- | --- |
| [一笔订单走几条路？](https://foreverstar7.github.io/visual-storytelling/order/zh.html) | 回退到两条路并行的位置，再看看普通订单怎么绕过写卡环节。 | [阅读](docs/order/script.zh-CN.md) |
| [多开一个窗口，排队就快一倍吗？](https://foreverstar7.github.io/visual-storytelling/coffee/zh.html) | 跟着六份订单走一遍，对比最后点单和最后取杯的时间。 | [阅读](docs/coffee/script.zh-CN.md) |
| [哪班车更早到？](https://foreverstar7.github.io/visual-storytelling/transit/zh.html) | 晚五分钟到站，看看还会不会选同一班车。 | [阅读](docs/transit/script.zh-CN.md) |

咖啡店演示由独立的 Codex 会话根据中文讲稿和技能生成，英文版由中文版翻译而来。通勤讲稿根据技能自带示例整理。

下载仓库后打开 `docs/zh.html` 即可在本地体验。每份演示 HTML 也能单独使用。建议使用桌面浏览器，手机可横屏观看。

## 安装

将下面这段话发给能访问 GitHub 的 Codex。只需安装技能目录。

```text
请安装这个 Skill：https://github.com/Foreverstar7/visual-storytelling/tree/main/skills/visual-storytelling
```

手动安装时，将整个 `skills/visual-storytelling` 目录复制到 `$CODEX_HOME/skills/`（默认为 `~/.codex/skills/`），保留内部的 `assets` 和 `references`。如果没有识别到技能，请新开一个会话。

## 制作演示

直接给 Codex 你手头的材料。它会根据你的要求和内容完整度判断需要补充多少内容，无需选择模式。可以混用多份材料，也可以指定哪些内容必须保留。

**只有一个想法**，Codex 会围绕听众和主题组织讲解、设计例子。

```text
用 $visual-storytelling 做个两分钟的小分享，给刚学编程的人讲讲，
为什么撤销和重做像两摞牌？
```

**有现成材料**，Codex 可以重新组织 PPT、PDF、表格和笔记，也可以根据能访问的网页或代码制作演示。能读取哪些内容取决于当前会话的工具和权限，输出为 HTML。如果原文件无法读取，可能需要提供 PDF 导出件或相关片段。

```text
用 $visual-storytelling 把附件里的 PPT 改成给门店主管讲的演示。
本季度数据以表格为准，和 PPT 不一致的地方请告诉我。
```

**已有完整讲稿**，Codex 会保留讲解顺序、个人语气和结论的适用条件，设计每个阶段的画面。

```text
用 $visual-storytelling 把这篇讲稿做成 12 分钟的演示。
保留开场提问，等对比结束后再揭晓答案。
```

演练后也可以局部调整，例如“第二台点单机出现时保留原来的图，其他场景不动”。默认跟随主要材料的语言，没有材料时跟随你的描述。也可以指定其他语言。

Skill 会根据内容决定是否显示目录、需要几层，讲解时只展开当前分支。导航和操作方式保持一致，图形、布局和动画由 AI 根据主题设计。

| 操作 | 控制方式 |
| --- | --- |
| 连续浏览 | 滚轮或触屏滑动。系统开启减少动态效果时，图形按步骤切换。 |
| 前进 / 回退 | → / ←、↓ / ↑、空格 / Shift + 空格、Page Down / Page Up |
| 首尾跳转 | Home / End |
| 切换速览 | M，点击速览中的说明可以从对应步骤继续演示 |
| 章节跳转后返回 | Backspace |

收到文件的人都能阅读速览，请勿将私密备注写入分享用的 HTML。

## 许可

[MIT](LICENSE) © 2026 Foreverstar7。分发包含模板代码的 HTML 时，请保留其中的许可注释。
