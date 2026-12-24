# Visual Storytelling

**English** · [简体中文](README.zh-CN.md)

Turn a talk into an interactive HTML presentation with Codex. Scroll through a diagram at your own pace, pause between steps, or use the keyboard to move from one idea to the next. The result is one file you can present offline.

[Explore the demos](https://foreverstar7.github.io/visual-storytelling/) · [Install](#install) · [Read the skill](skills/visual-storytelling/SKILL.md)

[![The stock check and gift card branches split and rejoin before packing.](docs/images/order.webp)](https://foreverstar7.github.io/visual-storytelling/order/)

## Compare a script with its presentation

| Talk | What to try | Script |
| --- | --- | --- |
| [How many routes can one order take?](https://foreverstar7.github.io/visual-storytelling/order/) | Rewind to the split, then trace the path of an order without a card. | [Read](docs/order/script.md) |
| [Will a second register cut the wait in half?](https://foreverstar7.github.io/visual-storytelling/coffee/) | Follow six orders. Compare the last order with the last pickup. | [Read](docs/coffee/script.md) |
| [Which bus gets there first?](https://foreverstar7.github.io/visual-storytelling/transit/) | Reach the stop five minutes later and see which bus wins. | [Read](docs/transit/script.md) |

The café example came from an independent Codex session using the Chinese script and this skill. The English edition is a translation. The bus script was reconstructed from the working template.

To browse locally, download the repository and open `docs/index.html`. Each demo HTML also works by itself. Use a desktop browser or turn your phone sideways.

## Install

Paste this into Codex with GitHub access. Only the skill directory is needed.

```text
Install the visual-storytelling skill from https://github.com/Foreverstar7/visual-storytelling/tree/main/skills/visual-storytelling
```

For a manual install, copy the entire `skills/visual-storytelling` directory into `$CODEX_HOME/skills/` (default `~/.codex/skills/`). Keep `assets` and `references` inside it. Start a new session if necessary.

## Make a talk

Attach a manuscript or paste notes along with a prompt like this.

```text
Use $visual-storytelling to turn my notes into a 12-minute talk for new engineers.
Show how the queue changes as each bottleneck moves. Keep the manuscript intact.
Give me one offline HTML file.
```

After rehearsal, try “Keep the first diagram on screen while the second register appears. Leave the other scenes alone.” The skill follows your manuscript’s language unless you specify another.

| Action | Controls |
| --- | --- |
| Move continuously | Scroll or swipe. Reduced motion uses discrete diagram states. |
| Next / previous | → / ←, ↓ / ↑, Space / Shift + Space, Page Down / Page Up |
| First / last | Home / End |
| Switch to overview | M. Select an explanation to resume at that step. |
| Return after a chapter jump | Backspace |

Anyone with the file can read the overview. Keep private speaker notes out of shared HTML.

## License

[MIT](LICENSE) © 2026 Foreverstar7. Keep the embedded notice when distributing HTML that includes the template.
