# Chat — Skillit Kit BDS
**Last updated:** 2026-11-23
---
Message threads between a recruiter and a worker, and conversations with Skillit AI.

## Rules
- All components use tokens from `tokens/docs/color.md`, `tokens/docs/typography.md`, and `tokens/docs/spacing.md`. Never hardcode values.
- The thread sits on Canvas; the input follows the chat input in `components/forms.md`.

## Message pane
Messages with a candidate always open in the same right-hand pane, whatever page opened it. In Inbox the middle column lists conversations and the pane shows the selected one; in AI Searches the middle column is the chat with Skillit AI and the pane shows the candidate you are reaching out to. Top to bottom: the header (panel toggle, back control when there is one, close), the candidate (avatar, name, title and place, status, "View profile"), actions such as Change status or Call when contact is unlocked, the message history anchored to the bottom, and the chat input. Before a first message, the job details and contact checkbox sit above the input, with "Message to [name]" labelling it.

Notes from Skillit inside the history, such as what happens after sending, are system lines: Text-0.75x Iron with a 16px icon, centered in the history, no fill or bubble. Only messages someone sent get bubbles, so a note never reads as a message.

## Questions above the input
When Skillit AI needs answers before it can search, a white question card (16px corners) sits directly above the chat input, 8px apart, both pinned to the bottom of the thread. The card holds the question with a "← 1 of 3 →" pager, numbered answer rows, and a "Something else…" row with Skip; the input below is the normal pill and reads "Or reply directly…". The question, the numbers and the input text share one left edge. The card and input stay separate shapes, never one box with a pill nested inside, so corner radii never clash. When the last question is answered, the card closes and the plain input remains.

## Message bubbles
- **Bubble:** Plaster, 16px corners, 16px (1em) padding on all sides, one line or many, Text-1x Iron.
- **Sides:** the person using the app on the right; the other person on the left. Side, not color, says who sent it, so both sides are Plaster.
- **Width:** at most about 70% of the thread, so even a long message sits clearly to one side.
- **Spacing:** 4px between messages from the same sender, 16px when the sender changes.
- **Avatar:** optional, beside the first message of each turn from the other person.

## Skillit AI messages
- Replies from Skillit AI are plain text on Canvas with no bubble, so they read as the product talking, not a person.
- Results, plans, and decisions appear as Plaster cards in the thread (16px corners and padding, per `components/cards.md`).
- Name the product "Skillit AI". Do not give it a human name or a persona.
