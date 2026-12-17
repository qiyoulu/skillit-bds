# Navigation — Skillit Kit BDS
**Last updated:** 2026-12-08
---
## Rules
- All components use tokens from `tokens/docs/color.md`, `tokens/docs/typography.md`, and `tokens/docs/spacing.md`. Never hardcode values.
- Use sentence case for authored labels, buttons, and UI text; preserve acronyms, proper nouns, user-entered capitalization, and verbatim quoted content. The fixed wordmark is an asset exception.
- **Paired padding:** Button-like controls use the canonical `--padding-*x` token matching their text tier in `rem`: Text-1x = 8px / 16px, Text-1.5x = 12px / 24px, Text-2x = 16px / 32px at a 16px root. Text-0.75x = 6px / 12px, the same half-size / full-size ratio. See `tokens/docs/spacing.md`; do not derive local `em` padding or use unapproved type sizes. Outlook email may use an explicit approved pixel fallback matching the chosen canonical pair.
- Every interactive element needs a visible focus state: 2px solid Traffic Cone (`--color-primary`), 2px offset. On Canvas this is a documented contrast failure (2.6958:1); on Plaster it narrowly meets 3:1 (3.0177:1). Keep Orange in authored contexts, preserve native and forced-colors focus, and verify the actual adjacent surface; see `rules/accessibility.md`.
- Touch targets minimum 40px in both dimensions (app).

## Primary navigation
The primary navigation is a 64px row on Canvas: the 32px logo with 16px above and below. There is no texture band; the row is the whole header.
On desktop, the full "Skillit" lockup is visible. When the viewport scales down, the lockup hides and is replaced by the 32px `mark` icon, while the navigation items collapse into a full-width dropdown menu. SKILLIT Hire pages use the SKILLIT Hire lockup wherever it fits, and the mark only where it does not (see `tokens/docs/logo.md`, Product lockup).
```css
.nav {
  position: relative;
  background-color: var(--color-background); /* Canvas */
  border-bottom: none;
}
.nav-inner {
  max-width: calc(var(--max-width-content) + 2 * var(--space-gutter)); /* 1200px content once both 32px margins fit (1264px) */
  margin: 0 auto;
  box-sizing: border-box;
  width: 100%;
  padding: 0 var(--space-gutter); /* 16px to 512px, 32px at 768px; shared with body content */
  min-height: var(--nav-height); /* 64px row: 32px logo centered, 16px above and below; grows for text resizing */
  padding-block: var(--space-2);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav-logo img { height: var(--logo-height); }  /* 32px — lockup height */
.logo-mark { display: none; width: var(--logo-height); height: var(--logo-height); }  /* 32px */
.nav-right {
  display: flex;
  align-items: center;
  gap: var(--space-12);               /* 48px — nav right cluster */
}
.nav-menu-btn {
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: var(--space-2); /* icon-only geometry, not text-tier padding */
  width: var(--touch-target-min);
  height: var(--touch-target-min);
  border-radius: var(--radius-pill);
  position: relative;
}
.nav-menu-btn:hover { background-color: var(--color-surface-hover); } /* header is Plaster; on Canvas use --color-background-hover */
.nav-links {
  display: flex;
  gap: var(--space-8);               /* 32px — nav links */
  align-items: center;
}
.nav-cta {
  margin-left: var(--space-8);       /* 32px — separates Join button from nav links */
}
.mobile-dropdown {
  display: none;
  flex-direction: column;
  gap: var(--space-8);               /* 32px — mobile dropdown links */
  box-sizing: border-box;
  max-width: calc(var(--max-width-content) + 2 * var(--space-gutter));
  margin: 0 auto;
  padding: var(--space-16) var(--space-gutter);
   border-top: 1px solid var(--color-foreground);
}
.mobile-dropdown .nav-link { font-size: var(--text-1\.5x); font-weight: var(--text-1\.5x-weight); }
.nav-link {
  font-family: var(--font-primary);
  font-size: var(--text-1x);             /* 1rem / 16px */
  font-weight: var(--weight-medium);       /* 500 */
  color: var(--color-foreground);                  /* Iron */
  text-decoration: none;
}
.nav-link:hover {
  color: var(--color-link);                /* Painter’s Tape on Canvas: 4.2312:1, existing brand exception, not an AA pass */
  text-decoration: underline;
}
.nav-link[aria-current="page"] {
  color: var(--color-foreground); /* Iron: active 16px text must not use Cone */
  font-weight: var(--text-1x-weight-bold);
  text-decoration: underline;
  text-underline-offset: 2px;
}
 .nav-link:focus-visible, .nav-menu-btn:focus-visible, .nav-logo:focus-visible, .logo-mark:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
/* Responsive Nav and the shared header/body content-width contract */
@media (max-width: 1279px) { /* below xl: menu button and mark (SKILLIT Hire pages keep their lockup); the full bar needs the 960px+ of room only xl guarantees */
  .nav-links, .nav-cta { display: none; }
  .nav-menu-btn { display: block; }
  .nav-logo { display: none; }
  .logo-mark { display: block; }
}
.mobile-dropdown.open { display: flex; }
```
**Mobile menu layout.** Links are top-aligned and flush-left, directly under the header, as Text-1.5x rows 48px tall. The primary button and, where present, the secondary trigger sit in a bar pinned to the foot of the menu, hugging their labels. The space between the two is empty; links never stretch or center to fill it. The position of a language picker is not yet specified.

**Example nav labels (not a live-site inventory):** How it works · Our network · Jobs · About us · Resources
**Right side:** Primary button ("Join") — Traffic Cone, tactile padding.

## App shell (Skillit Hire)
Logged-in product pages have no header bar. A sidebar on the left carries the logo, global search, the product's sections and the account, and every page gets the full height of the window.

- **Sidebar, expanded:** 272px wide, Plaster, full height. Top to bottom:
  - the Hire lockup at 24px high with a 32px sidebar toggle (`sidebar-left-chevron-left`, 16px icon) at the right edge, at least 16px apart so they read as two things;
  - global search, a 40px Canvas pill field;
  - the top-level sections: icon plus Text-1x label, 1–2 words;
  - the link back to the previous product, then Settings, then the account (avatar and name) at the bottom.
- **Sections:** a section with things you jump to (AI Searches, Candidates) is a group with a chevron and a count, such as "Candidates (73)". Only the section you're in is open. Inbox shows its unread count. Home has no count. Hide a group with nothing in it, such as "Archived pools (0)". A section row has two targets. The label goes to the section's page (AI Searches, Candidates), and that page opens the section. The chevron is its own 24px button that only opens or closes the section, without leaving the page, so you can look inside a section from anywhere. The chevron turns and the list slides open in 200–250ms (ease-out). A section's main action is its last item ("New search", "New pool"). A group with no page of its own, such as Starred pools, opens and closes from anywhere on its row. This split is how Notion pages and Gmail labels work: the name opens it, the arrow expands it.
- **Sidebar, collapsed:** a 64px icon rail: the toggle (`sidebar-left-chevron-right`, a 24px icon in a 40px button like the rail's other icons) at the top, then search, the section icons, the old-product link, Settings and the account avatar. The toggle stays in the same top spot in both states.
- **Selected section:** a Canvas pill and a SemiBold label.
- **No action buttons** in the sidebar: actions such as "New pool" live on their page or in a section's list.
- **Content:** `--space-gutter` side padding (32px from 768px) and `--space-8` (32px) above the first element. Content keeps the 1200px cap from `rules/layout.md`.
- **Why no header:** once the account menu moved into the sidebar, a header held only the logo, search and the old-product link, which all fit in the sidebar. Dropping it gives every page 64px more height and puts all navigation in one place, as in Juicebox, Linear, Claude and ChatGPT. The cost is a narrower search field; its results list may be wider than the field.

- **Floating menus and dropdown lists:** white, 16px corners, with one overlay shadow, `var(--shadow-overlay)`: Iron at 16% (0 8px 24px) plus Iron at 8% (0 1px 2px). The floating action bar for selected items uses the same shadow. These are the only shadows in the system: they show something sits above the page; cards and panels stay flat.
- **Breadcrumbs:** on every page below a top-level section, above the page title. Only the parent pages, never the current one, since the title already names it. Text-0.75x Iron, underlined links, separated by "/". A top-level page such as Settings has none. On mobile the app bar's back arrow replaces them.
- **Side panel:** a page can show a panel to the right of its main column, such as search results beside the chat. The panel header holds, left to right, `sidebar-right-chevron-left` (16px icon in a 32px button) to expand the panel to full width, the title, the panel's main action, and `x-mark` to close it. The panel has three sizes and no drag-to-resize: large (the main column shrinks to 320px and the icon becomes `sidebar-right-chevron-right` to make it smaller again), small (the normal split) and none (closed). Closed leaves nothing at the edge: a secondary button at the right of the main column's top row (`sidebar-right-chevron-left` plus the panel's name and count, such as "Results (22)") and the link on the item that opened it bring the panel back. The size buttons carry tooltips: "Make panel larger" and "Make panel smaller". The title can be a menu (title plus `chevron-down`) that switches what the panel shows, such as results or a review. When the panel shows a detail opened from its own list, such as a profile or a conversation, a tonal back button naming the list (← Results) replaces the title; expand and close stay.
- **Segmented toggles and tabs:** the selected option has a Canvas fill and a SemiBold label; the other options have no fill and a regular label. On a white card the options sit straight on the card. On a Canvas page they sit in a white pill track, so the control reads as one unit next to other white controls. Never Iron fill for selection; Iron reads as a heavy button.
- **Tooltips:** Iron, Plaster Text-0.75x SemiBold, 4px / 8px padding, 16px corners, 8px below the control. Icon-only buttons whose meaning isn't obvious get one.
- **Scroll fade:** wherever scrollable content is cut off, at the top, the bottom, or both, a fade from transparent to the surface color shows there is more. Under a header it is as tall as the scroll area’s padding on that edge (16–24px), so nothing is faded at rest; above pinned content such as a composer or action bar it is 40–48px. Never a border.
- **Pages opened from an email link** (confirming an email change, an expired or used link, the wrong account): no sidebar or app bar, even when signed in. They follow the email that led there: Canvas, the Hire lockup, a 600px column, the title, the explanation, then the button, and the Iron footer with the mark and copyright. A card holds only facts worth checking, such as the current and new address; explanations and buttons sit on the page in reading order, and each button comes right after the text that says why to press it. The way back into the app is the button ("Go to Settings"), not navigation. Why: these are one-step security pages, the signed-in account may be the wrong one, and a page that looks like the email reads as genuine. This is common practice rather than research: Google, GitHub, Slack and Stripe all drop their navigation on confirm and verify screens ([SaaSFrame verification patterns](https://www.saasframe.io/patterns/verification)).

## Mega menu panel (marketing site)
For a nav item that leads to a family of offerings, each with its own page. A plain destination stays a plain link. The panel is a marketing-site pattern, not an app one.

**Trigger.** A secondary button at the right of the header, after the primary: Canvas fill on the white header, Iron text, pill, Text-1x. It carries a 16px `chevron-down` that turns 180° while the panel is open. While open the button holds its Canvas hover fill. Traffic Cone stays with the primary alone, so one dominant CTA remains.

**Panel.** Plaster, under the header, across the content container; header and panel read as one white surface. Inside, one Canvas card per offering (16px corners), equal width, one column below 899px. Each card keeps its own copy, buttons and "Ideal for" list. Behind the panel, the modal backdrop (Iron at 40% with an 8px blur), below the header.

**Audience line.** One line of Text-1x Iron below the cards, naming who the menu serves. Sentence case; acronyms keep their capitals (ENR). It carries no claim and no closing period.

**Motion.** The panel opens as a blind: `clip-path` plus a short translate, never height. `--duration-medium` (300ms), `--ease-out` to open, `--ease-in` to close. Reduced motion is instant.

**Behavior.**
- **Pointer:** opens on hover; a 200ms leave delay stops it closing on the way into the panel. Hovering any other header control closes it.
- **Touch:** the first tap opens; a second tap follows the link.
- **Keyboard:** ArrowDown opens and focuses the first link; Tab walks the panel; Escape closes and returns focus to the trigger.
- **State:** `aria-expanded` on the trigger is the single source of truth.

**Mobile.** The trigger leaves the header and sits beside the primary in the pinned bar at the foot of the menu, both hugging their labels. Tapping it drills in: the root list slides out to the left and the panel slides in from the right, as the language picker does. A Back row (Text-1x, 48px tall) leads the panel; Escape steps back one level before it closes the menu. The cards stack in one column with the same copy. Root rows are Text-1.5x on 48px rows; the panel text is Text-1x, so type steps 24px then 16px.

## Mobile tab bar (app)
Bottom navigation between the app's top-level sections, on phones only. Tablets and desktop use the sidebar.

- **Tabs:** five, each a 24px icon over a short Text-0.75x label: Home, Searches, Candidates, Inbox, and the account (avatar and the person’s name, as on desktop) at the right end. One word where possible. Never icon-only.
- **Active tab:** the icon sits in a 40px Canvas circle, like the selected item on the desktop icon rail, and the label is bold. Inactive tabs have no circle, a regular label, and Iron at full opacity.
- **Always visible** on top-level screens. A modal or full-screen task may cover it.
- **Navigation only.** Actions that act on the screen go in the screen or a bottom bar, never in the tab bar.
- **Badges:** a small Traffic Cone dot only for something that needs attention, such as unread messages. No counts.
- **Size:** 72px tall plus `env(safe-area-inset-bottom)`, Plaster, tabs share the width equally, each at least 40 × 40px.
- **Bulk actions:** when items are selected, a white drawer with the count, Clear and the actions sits directly above the tab bar. On desktop the same actions float in a white pill bar at the bottom of the page, with the overlay shadow.

## Back and forward sticky bar

Replaces persistent footer navigation on app views currently using a footer with back and next controls. Sits as a fixed bar at the bottom of the mobile viewport, decouples navigation from the page chrome, and lets the footer be removed.

**When to use.** Any app view that needs a discrete back and next affordance — pagination, step flows, detail-to-listing transitions. One bar per screen, both ends optional; hide whichever side has no action.

**Placement.** `position: sticky; bottom: 0` on mobile. Not sticky on tablet and up — disappears at the tablet breakpoint and the surrounding layout takes over. Do not use `position: fixed` unless the bar must stay on screen across a scroll container that owns the viewport (rare).

**Bar.** Canvas fill (`--color-background`), matching the app page, so the bar reads as part of the page rather than a separate strip.

| Property | Value |
|---|---|
| Fill | Canvas (`--color-background`) |
| Side margins | Page gutter (`--space-gutter`), so the buttons align with the page content. Not a bar-specific padding. |
| Top and bottom padding | `--space-2` (8px), matching the buttons' 0.5em vertical padding. Add `env(safe-area-inset-bottom)` below. |
| Columns | Two equal columns, `--space-4` (16px) gap: Back left, Next right |
| Separation | 1px Iron (`--color-foreground`) top border, only while content scrolls under the bar. Short screens that don't scroll show no line. |

```css
.step-bar {
  position: sticky;
  bottom: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
  padding: var(--space-2) var(--space-gutter)
    calc(var(--space-2) + env(safe-area-inset-bottom));
  background-color: var(--color-background);
}
.step-bar.is-overlapping { border-top: 1px solid var(--color-foreground); }
.step-bar .btn-next { grid-column: 2; }   /* stays in the right column even without Back */
```

**Button spec.** Two labeled pill buttons, each filling half the bar: ( ← Back ) ( Next → ). These are non-hugging buttons (`buttons.md`): the arrow sits at the outer edge it points toward and the label at the opposite edge (`justify-content: space-between`).

| Property | Back | Next |
|---|---|---|
| Content | ← Back | Next → |
| Width | Half the bar | Half the bar |
| Arrow | 24px, at the far left edge; label at the far right | 24px, at the far right edge; label at the far left |
| Fill | Plaster (`--color-surface`) — the secondary default on Canvas | Traffic Cone (`--color-primary`) |
| Text and arrow | Iron (`--color-foreground`), Text-1x semibold | Iron (`--color-foreground`), Text-1x semibold |
| Padding | `--padding-1x` (8px / 16px) | `--padding-1x` (8px / 16px) |
| Height | `--touch-target-min` (40px) minimum | `--touch-target-min` (40px) minimum |
| Shape | Pill (`--radius-pill`) | Pill (`--radius-pill`) |
| Hover | `--color-surface-hover` | `--color-primary-hover` |
| Focus | 2px solid Traffic Cone, 2px offset | 2px solid Traffic Cone, 2px offset |

- Iron on Traffic Cone is 4.5443:1 and Iron on Plaster passes easily; both meet AA for the label.
- The visible labels are the accessible names ("Back", "Next"). Arrows are decorative: `aria-hidden="true"`.
- Each button needs about 96px (16px padding, label and arrow, 16px padding). A half column is 136px at 320px wide, so labels fit on every supported phone.

**Intercom.** On mobile, the Intercom launcher (spacing settings do not apply on mobile) sits over the right end of Next, and the covered end opens Intercom when tapped. Stopgap until help has a home on mobile that doesn't float over content.

**One-sided bars.** If only one direction is available, keep the button in its own column at its normal half width: Back alone stays left, Next alone stays right with the left column empty. Never stretch or center a lone button — Next stays in the same place on every screen, so it never moves under the worker's thumb.

**Back behavior.** The back button navigates to the previous screen in the app's navigation flow. Which route that is — browser history back, a specific prior route, or a flow-aware previous step — is an engineering decision. The BDS specifies the visual and interaction contract only: the button looks and behaves like a back control, and the destination is whatever the implementation wires it to. Do not hardwire a specific routing strategy in this spec.

**Next behavior.** The next button advances to the next screen or step in the current flow. The same rule applies: the BDS defines the affordance, not the routing.

**One-sided bars.** If only one direction is available, render a single button on the appropriate side. Do not center a lone button in the bar — keep it to the back side (left) or forward side (right), matching the direction it affects.

**Disabled state.** The forward button is always rendered. On screens where the form is incomplete, the button is present but disabled (`disabled` attribute). The universal disabled rule applies: `opacity: 0.5`, no color change. The worker sees where the button is and what it does — they just can't activate it yet. Do not hide the button entirely.

A disabled navigation control reads as "complete the form to proceed," not "absent." Hiding the button creates a dead-end: the worker doesn't know where it went, why there's no forward path, or what they're supposed to do next.

**Focus and a11y.** Both buttons are real links or buttons, not div clicks. They carry an accessible label — "Back" and "Next" by default — and a visible focus ring (2px solid Traffic Cone, 2px offset) per the button and interactive element rules. Keyboard users must be able to reach and activate them.
