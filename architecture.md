# Campus Crew architecture and design

## Product architecture
- React + TypeScript single-page web prototype using the initialized Webdev starter.
- `client/src/pages/Home.tsx` owns demo state for the four journey stages: brief, compare, vote and locked.
- No server or database is enabled because the prototype intentionally uses simulated data and has no real order, payment, identity or persistence requirement.
- `client/src/index.css` contains the visual system and responsive layout.
- `public/manus-routes.json` declares the `/` route for the Webdev runtime.

## Design movement
A warm editorial operations console: the friendliness of a campus noticeboard with the clarity of a lightweight decision dashboard.

## Core principles
- Make trade-offs legible: show the per-person ceiling, total, fit score and operational detail together.
- Make the group visible: the crew's participation and decision threshold are part of the primary flow.
- Keep energy warm but precise: orange actions, cream surfaces, charcoal copy and small research/impact moments.
- End in an actionable handoff: the locked plan always points to the next Swiggy rail.

## Color philosophy
Swiggy orange is reserved for decisions and momentum. Cream and off-white surfaces keep the app calm during comparison. Mint, gold, coral and lavender identify option cards without pretending they are real restaurant imagery. Dark charcoal is used for the insight card and sticky decision bar to create focus.

## Layout paradigm
A vertical story with compact utility chrome, then a wide working surface. The brief stage pairs the working form with the campus insight. The compare stage expands into option cards. The vote and locked stages use split layouts so social proof and business impact remain visible beside the primary action.

## Signature elements
- Small monospace eyebrow labels for product signal and stage context.
- Rounded option cards with abstract color fields and emoji food cues instead of stock imagery.
- A persistent stepper and action bar that make progress and the next decision obvious.

## Interaction philosophy
Every selection changes visible state: budget filters options, selecting a plan updates the vote/lock story, crew votes update the live progress bar, and the threshold enables the lock action. Toasts explain simulated actions such as copying an invite link or opening a handoff.

## Typography
Manrope handles headlines and metrics; DM Sans handles readable UI text; DM Mono handles labels and prototype instrumentation. The hierarchy favors large concise headlines and small operational annotations.

## Brand essence
Campus Crew turns “where should we eat?” into a shared, budget-safe plan for student crews. Personality: clear, warm, decisive.

## Voice examples
- “Two ways to make Friday work.”
- “The crew has a shared answer. Now Swiggy can hand off to the right rail.”

## Wordmark and signature color
The prototype uses a compact orange S mark paired with “Campus Crew” as a product extension. The ownable product color is Swiggy orange, used sparingly for decisions rather than decoration.
