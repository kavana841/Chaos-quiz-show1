# Project memory

## Product intent & audience

- Project: "The Chaos Quiz Show" — an intentionally annoying, fully functional quiz game-show web app for a college Dumbathon competition.
- Core requirement: three combos must all remain intact — (1) Kannada↔English hover-based language switching, (2) rapid mouse-shake (swipe on mobile) bonus scoring, (3) overexcited game-show host with pop-ups/emojis/interruptions.
- Judged on humor + visual memorability + intentional bad UX, while staying technically functional and interactive (no placeholder interactions, no external APIs).
- User keeps requesting MORE chaos/annoyances ("add some more things to annoy them").

## Brand personality & voice

- Chaotic TV game-show energy: ALL-CAPS shouting host lines, fake suspense, over-the-top congratulations.
- Humor style: absurd, self-aware, mock-annoying ("YOUR MOUSE NEEDS COFFEE!", "OOPS! WE DROPPED THE QUESTION!").
- Bilingual voice: English and Kannada used interchangeably as part of the joke, not accessibility.

## Visual design & UX direction

- Bright clashing colors, animated gradient backgrounds, flashing stage lights, oversized buttons.
- Cartoon host character (wobbles, blinks, speech bubbles), floating emoji layer, animated scoreboard with pop effects, confetti finale.
- Desktop + mobile responsive; mobile uses swipe instead of mouse shake; touch devices excluded from hover-only annoyances (e.g. dodging button).
- Structure: Welcome screen → Quiz (progress, feedback, Next) → Results (calm/readable by design, "CONGRATULATIONS! YOU SURVIVED THE CHAOS!", funny rank category, Play Again + Share).
- Chaos layer (current annoyance set): earthquake stage-shake, question card flipping fully upside down temporarily, "evil accountant" chaos-tax red flash with cartoon subtraction, fake loading screen between questions with sarcastic spinner messages, shy Next button that dodges cursor twice then surrenders, permanent breaking-news ticker across the quiz top.

## Decisions, constraints & rationale

- Vite + React + Tailwind scaffold; only lucide-react for icons per `.bolt/prompt`; no extra UI packages; `@/` path alias for modules.
- Modules: quiz data with real local EN/KN strings, host engine (popups/emoji/chaos timing), shake-detection hook (direction-reversal + velocity; 7 pts/shake, 500-pt cap), language-switch hook (random hover flips, flip-backs, autonomous flips).
- Chaos-torment safeguards: chaos tax only steals quiz points, never shake bonus; dodging Next button skips dodge on touch; upside-down card auto-rights itself; host pop-ups transient, never permanently block UI.
- Results page deliberately kept calm/readable despite quiz chaos (user asked for this).
- Share uses native share sheet with clipboard fallback.

## Open questions & assumptions

- User offered to tune any torment up/down/keep/remove — awaiting feedback on the five new ones plus ticker.
- Exact quiz-point value per correct answer not specified; implemented value assumed.
- How player name is set/customized is unconfirmed.
- Whether Dumbathon judges need a plain HTML/CSS/JS version delivered separately is unresolved.