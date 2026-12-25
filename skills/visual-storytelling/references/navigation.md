# Choose a chapter outline

Keep the diagram, visual design, chapter names, and pacing specific to the talk. Use the integrated controls in assets/talk.html. No build step or external script is needed for a generated presentation.

Decide whether an outline would help the audience return to a meaningful point. Omit it for a short continuous story. Use flat chapters for independent topics. Nest only where the audience needs a sense of location within a topic. Sibling branches may have different depths. Do not map every heading, scene, or animation step to a button.

## Mark chapter starts in reading order

```html
<section data-theme="night" data-hide-nav>…</section>
<section data-theme="paper" data-title="Architecture">…</section>
<section data-theme="paper" data-title="Storage" data-depth="2">…</section>
<section data-theme="paper" data-title="Caching" data-depth="3">…</section>
<section data-theme="paper" data-title="Local" data-depth="4">…</section>
<section data-theme="paper">…</section>
<section data-theme="paper" data-title="Distributed" data-depth="4">…</section>
<section data-theme="night" data-title="Operations">…</section>
<section data-theme="night" data-hide-nav>…</section>
```

Each section still contains its own article. Escape attribute values. A nonempty data-title starts a chapter and supplies its jump label. Choose concise labels that do not give away conclusions. Depth defaults to 1. Start at 1, descend one level at a time, and return to any ancestor level. There is no fixed depth limit. A section without a title continues the last chapter. Omit all titles for a centered talk without a menu. Fewer than two entries hide the menu automatically.

Use data-hide-nav for a full-width cover or closing scene. Give it a title only if it should be a jump destination. Otherwise keep it out of the outline.

## Check navigation

The current branch expands automatically. Other branches collapse. On overflow, the list tightens and prioritizes top-level navigation, ancestors, peers and immediate children. Indentation stops growing to preserve label width. The sidebar scrolls independently. Use the theme variables for readable text and active accents.

Try the deepest branch and longest labels in a short window. Jump away mid-reveal, press Backspace to return, then try the same chapters in overview. Confirm hidden links are out of the tab order. If customizing the style, preserve these behaviors and reduced motion. The component sources are [navigation.js](../assets/components/navigation.js) and [navigation.css](../assets/components/navigation.css). The template already embeds them. Do not include them twice.
