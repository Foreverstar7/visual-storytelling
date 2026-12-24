---
name: visual-storytelling
description: Turn a talk, outline, or notes into a self-contained HTML presentation with speaker-controlled reveals, scroll-driven diagrams, and a readable overview. Use for live talks, lessons, retrospectives, and rehearsal edits. 适用于将讲稿、提纲或笔记制作成可离线放映的 HTML 演示。 Skip for prose-only editing, ordinary websites, or native PPTX requests.
---

# Visual Storytelling

Deliver a working first draft for review unless the speaker asks only for discussion, a storyboard, or a specific edit. Use the requested language, otherwise follow the source talk. Localize the page language, navigation, controls, charts, accessibility labels, and overview as well as the visible story. Leave the manuscript and original assets intact.

## Plan around the audience

Read the whole talk. Identify what people might initially believe, which evidence changes that belief, and when the conclusion holds. Preserve the speaker's voice, doubts, and open questions. Distinguish personal experience, hypothetical figures, and measurements. Never invent quotes, results, or sources. Ask only when a missing fact materially changes the story and the materials cannot resolve it.

For each pause, decide what the speaker says, what people need to see now, and what changes next. Merge pauses that add neither a visual change nor thinking time. Allocate time by importance. Keep this plan internal unless requested.

## Edit the screen

- Leave the footer empty by default. Omit recurring labels, taglines, captions that repeat the chart, and summary lines. A title and one relevant visual can carry the opening. Avoid particle lettering, typewriter reveals, and stock intros.
- Test each phrase by removing it. If viewers can still read the scene correctly, cut it. Keep essential units, assumptions, qualifications, and citations beside the evidence. Put spoken context in the overview only where readers need it.
- Give questions room. Check that the title, chapter list, colors, and legend do not reveal the answer early. An unresolved choice can end the talk.
- Keep positions, colors, and scales consistent as a diagram evolves. Animate relationships that change. Choose a fresh palette, composition, and type treatment for the subject. Avoid repeated card grids and dashboard layouts.

## Build and verify

Read [Direction and checks](references/direction.md). Start a separate output file from [the working example](assets/talk.html). Replace its story, title, topic-specific CSS and first script. Keep the general controls and embedded MIT notice. Use inline assets and fonts available locally. Avoid network dependencies and absolute paths. Escape text for HTML or use textContent. Never splice untrusted material into executable code. Everything in the overview travels with the file, so exclude private notes.

Keep wheel movement continuous and leave the image where scrolling stops. Draw from fractional progress t. Use integer k for discrete facts. Keys should reach the first stop in the requested direction, including from halfway through a change. Preserve keyboard control in both modes.

For rehearsal edits, change only the requested scenes and necessary shared elements. Preserve approved pacing, visuals, and order. Check the adjacent steps in both directions and revisit the overview.

Test the actual deliverable with motion enabled. Stop partway through a graphic change, wait for scrolling to end, and verify that the intermediate image persists. Test forward and backward keyboard takeover, overview switching, and jumps. Report what you actually checked. Supply a direct file link, essential controls, and material assumptions or limits. Keep production notes out of the presentation.
