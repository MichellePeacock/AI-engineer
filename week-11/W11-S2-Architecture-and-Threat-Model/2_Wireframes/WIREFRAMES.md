# Wireframes

Sketch every screen in your main user journeys: on paper, in Excalidraw or in Figma. Photograph or export
them into `docs/wireframes/` and link them here. Low fidelity is fine: boxes and labels, no colours.

## Screens

| Screen | Link | Stories it covers |
| --- | --- | --- |
| Log in and register | | |
| | | |

## AI screens checklist

For every screen where the AI feature appears:

- [ ] What the user sees while waiting (a loading state, or streamed text)
- [ ] Where sources or reasons are shown, so users can check the answer
- [ ] The "I don't know" or refusal state
- [ ] The error state when the AI service fails, without losing the user's input
- [ ] The approval step before any action is taken, showing exactly what will happen
- [ ] A way to give feedback (thumbs up or down) or report a bad answer
- [ ] It's clear the content is AI-generated

## Accessibility checklist

- [ ] Every input has a visible label
- [ ] Text contrast of at least 4.5 to 1
- [ ] Everything works with the keyboard alone
- [ ] Loading and error messages are announced to screen readers (role="status" or role="alert")
