# Visual Storytelling

[English](README.md) · **简体中文**

用 Codex 把讲稿变成一份可以离线打开的 HTML 演示。滚轮控制图形变化，停在中间也能继续讲解。按方向键，从当前位置进入下一个讲解步骤。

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

附上讲稿或粘贴提纲，再说明听众、时长和重点。

```text
用 $visual-storytelling 把这篇讲稿做成面向新同事的 12 分钟分享。
用同一张图展示瓶颈变化时队伍如何移动。保留原稿，交付单个离线 HTML。
```

演练后也可以局部调整，例如“第二台点单机出现时保留原来的图，其他场景不动”。默认跟随讲稿语言，也可以指定其他语言。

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
