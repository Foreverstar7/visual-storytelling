# Visual Storytelling

**English** · [简体中文](README.zh-CN.md)

Start with a one-line idea, an existing slide deck, or a finished script. Codex turns it into one interactive HTML file you can present offline. Scroll to pause a diagram mid-change, or use the keyboard to advance one step at a time.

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

Give Codex what you have. It decides how much to write from your instructions and the material. You can mix sources or specify what to keep. No mode selection is needed.

**Only an idea** — Codex develops the story and chooses an example for your audience.

```text
Use $visual-storytelling for a two-minute introduction to undo and redo.
Explain it to new programmers with two stacks of cards.
```

**Existing material** — Codex can reshape slides, PDFs, tables, and notes into a talk. It can also work from accessible web pages or source code. Reading those inputs depends on the tools and permissions available in your session. The output is HTML. If a file cannot be read, you may need to provide a PDF export or a relevant excerpt.

```text
Use $visual-storytelling to turn the attached PowerPoint into a talk for store managers.
Use the spreadsheet for this quarter’s figures. Flag any differences with the slides.
```

**Finished script** — Codex preserves your sequence, voice, and qualifications while deciding what to show on screen.

```text
Use $visual-storytelling to turn this script into a 12-minute talk.
Keep my opening question and reveal the answer only after the comparison.
```

After rehearsal, try “Keep the first diagram on screen while the second register appears. Leave the other scenes alone.” Specify a language if you want to change it. Otherwise the talk follows the primary material or your prompt.

The skill chooses whether to show a chapter list and how deeply to nest it. Only the active branch expands. The controls stay familiar while the diagrams, layout, and animation change with the subject.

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
