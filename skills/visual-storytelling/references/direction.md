# Direction and checks

## Choose a visual by what the audience needs to compare

**A changing workflow.** “I used to confirm every plan. Now simple changes can go straight to implementation, but I still check the result.” Draw the full route. Keep nodes in place, add a bypass around plan review labeled “Simple changes”, then focus on the shared acceptance step. If responsibility matters, use lanes for the participants. Check who executes, approves, and accepts the work. Leave out the generic caption about flexibility.

**A decision that flips.** In the example, the express saves seven minutes on board. Give just the ride times on the cover. Start with one route, then align both on the same scale. Let viewers compare arrival times before changing the time they reach the stop. Move departures only when the speaker introduces the delay. Preserve the meaning of the origin. Include both outcomes in the overview so the final frame alone cannot mislead.

**An unresolved trade-off.** A beginner might want fewer decisions while an expert wants to skip steps. Open a route into branches, collapse it into a fixed path, then show the two situations together. Stop there if the speaker has no recommendation.

**An interface or object.** Establish the whole, then focus on one action and its result. Avoid repeating legible screenshot labels. Identify simulations. A personal story or quote may need just one image or a few words.

## Adapt the example

Each direct section of main contains an article. data-title supplies a short navigation label and data-theme selects a palette. Use data-hide-nav on covers and endings. Omit titles for a continuous story or follow [Chapter navigation](navigation.md) for grouped scenes.

- Start at step 0. An element with data-show="1" appears by step 1. Reserve its space to prevent layout shifts. Each aside button represents one pause and returns readers to it. The largest reveal index or number of overview entries determines the last step. Single screens need no extra buttons. Remove empty or decorative steps.
- Before the controls script runs, listen for the section's step event. detail.k is the nearest integer step, detail.t is continuous, and detail.quick signals overview mode. Interpolate position and area from t. Label actual values using k. Derive each frame from its current inputs so reversal, direct jumps, and reduced motion all work.
- The overview renders the last step by default. Recover important earlier states with a short comparison or paired diagrams. Keep private presenter notes outside the HTML.
- Preserve free scrolling without snapping. Respect reduced motion. Arrows, Space, Shift + Space, Page Up and Page Down navigate by step or by scene in overview. Home and End jump to the boundaries. M switches modes. Backspace returns after a chapter jump. Mark external references that require a connection.

## Inspect the result

1. Open the local file offline. Check console errors, the cover, the densest scene, both sides of a key change, theme transitions, and the ending. Try 1280×720, 1920×1080, and 1024×768 when available. Inspect SVG bounds, label collisions, cropping, contrast, and projection legibility. Split or trim a crowded scene before reducing type.
2. With motion enabled, stop the wheel in both halves of a transition. Check that the intermediate image holds after scrolling ends, then navigate in both directions without skipping a step. Walk all stops. Test rapid keys, chapter jump and return, overview navigation, return to an exact pause, resize, and reduced motion. Recheck numbers, units, scales, arrows, and responsibilities.
3. Scan the upper and lower margins for unnecessary copy. Check for early answers. Read the overview without narration to ensure the reasoning survives. Distinguish browser tests from live projection tests.
