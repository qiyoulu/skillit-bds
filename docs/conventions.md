# Conventions log

Industry conventions we looked up while designing, with sources and how Skillit applies them. This is background, not rules: the design system rules in `components/`, `rules/` and `tokens/` win, and `LLM-INSTRUCTIONS.md` does not include this file.

Each entry gives the convention, how strong the evidence is (research, public design systems, or common practice), the sources, and what we do. When a convention becomes a rule, its evidence moves into a "Why" section in that component's file and the entry here shrinks to a pointer.

## Menus and dropdowns

### Showing which control opened a menu
- **Convention:** a menu opens next to the control that opened it, aligned to one of its edges, and that control shows it is open. Common practice, backed by public design systems.
  - The trigger stays at the top, left or right of the open menu, depending on space, and the menu is never narrower than the trigger ([Carbon menu buttons](https://carbondesignsystem.com/components/menu-buttons/usage/)).
  - The trigger exposes `aria-expanded="true"` while the menu is open ([WAI-ARIA APG menu button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)). The APG shows the closed cue (a down arrow) but no open-state visual.
  - Material's dropdown trailing icon changes when the menu is expanded ([Material 3 ExposedDropdownMenuDefaults.TrailingIcon](https://kotlinlang.org/api/compose-multiplatform/material3/androidx.compose.material3/-exposed-dropdown-menu-defaults/-trailing-icon.html)).
- **What we do:** the menu sits 8px from its trigger, aligned to the trigger's nearer edge. It opens upward when the trigger is at the bottom of the page, such as in the floating selection bar. While open, the trigger takes its pressed (hover) fill and its chevron points up.

### Showing that an item is already handled
- **Convention:** never show state with color alone; pair it with text or a shape change ([WCAG 2.2, 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)). A subtle grey tint on handled rows is easy to miss, especially for colorblind users.
- **What we do:** a result card's pool button changes from a plain "+ Add to pool" to a filled pill with a check and the count, "In 1 pool". It opens the pool menu with the current pools checked.

## Layout

### Right-side panels
- **Convention:** a right-side detail or results panel closes completely and comes back from a button or a link in the content; an icon rail is a left-navigation pattern for moving between places. Common practice: the Claude and ChatGPT side panels, VS Code's secondary sidebar and Figma's right panel all hide fully. Observed in the products, no study or written guideline found.
- **What we do:** three sizes, large, small and none, because engineering is not building drag-to-resize. Closed leaves no strip; a "Results (22)" button at the top right of the chat and the link in the chat bring it back.

### Space between panes
- **Convention:** the page margin and the space between panes are one value, 24dp at large window sizes in Material's layout guidance ([Material layout basics, via SAP Fiori](https://www.sap.com/design-system/fiori-design-android/v26-4/foundations/adaptive-layout/layout-basics)). Group related items and separate unrelated ones with space ([NN/g: proximity](https://www.nngroup.com/articles/gestalt-proximity/)).
- **What we do:** one 32px value (`--space-gutter`) for page margins, the gap from the chat to the side panel, and panel padding. The side panel is docked: full height and flush right, separated by fill instead of a border.

### Mobile tab bars
- **Convention:** a phone tab bar holds at most five tabs; beyond that, the last tab becomes "More" ([Apple HIG: tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars.md), [Material: bottom navigation](https://material.io/components/bottom-navigation)).
- **What we do:** five tabs (Home, Searches, Candidates, Inbox, account). New sections, such as Reqs and Reporting, go in the account menu on phones.

### Message panels
- **Convention:** in a messaging view, the header comes first, the message history fills the middle and scrolls, and the composer with its send button stays pinned to the bottom however long the history is. Public design systems: MUI X Chat puts the composer after the message list in the same thread shell ([MUI X Chat layout](https://mui.com/x/react-chat/basics/layout/)); ServiceTitan's Anvil pins the prompt "to the bottom of the region regardless of how much transcript precedes it" ([Anvil chat layout](https://anvil.servicetitan.com/docs/kits/ai-kit/components/chat-layout/design)). Inbox and support tools (Front, Intercom, Gmail) follow the same order. Common practice.
- **What we do:** the reach-out pane uses this layout. The header holds navigation only, the candidate block holds "View profile" and the status, past outreach shows as message bubbles in the history, and the message box, job details, contact checkbox and Send are one block pinned to the bottom. Only the history scrolls, and it is anchored to the bottom so the newest message sits just above the message box. Inbox and the profile pane use the same order.

### Titles in a panel you drilled into
- **Convention:** a toolbar's leading edge holds the sidebar or panel toggle and the back control, then the view title. A title can be left out when it would repeat what the content already says: Apple's example is Notes, which doesn't title a single note because its first line gives enough context ([Apple HIG: toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)). Public design system.
- **What we do:** a panel opened from Results, such as the reach-out pane, shows the size toggle and "← Results" with no title, because the candidate's name and avatar sit right below and don't scroll away. Panels opened directly, such as Results or "Reach out to 3", show their title.
- **Breadcrumbs instead?** Breadcrumbs show where a page sits in a hierarchy, not the path taken to it, and are not needed for shallow structures ([NN/g: breadcrumbs](https://www.nngroup.com/articles/breadcrumbs/)). Research. A panel is one level deep and is reached from the results list it returns to, so a back button fits, and a second breadcrumb next to the page's own would make two "you are here" markers. We keep breadcrumbs for pages in the main column.

### Inputs that grow
- **Convention:** a message input that grows with its text keeps one fixed corner radius equal to half its one-line height, so it reads as a pill when empty and becomes a rounded rectangle as it gets taller, instead of stretching into a capsule. Common practice: iMessage and the ChatGPT composer behave this way. Observed in the products, no written guideline found. Apple asks for corner radii that are concentric with their container, so an inset control's radius is the container's radius minus the inset ([Apple HIG: toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)). Public design system.
- **What we do:** the chat input uses 24px corners and keeps the 40px send circle 4px in, concentric with the corner (24 − 4 = 20). The search field never grows, so it stays a pill. See "Chat input" in `components/forms.md`.

### The same content on phone and desktop
- **Convention:** a page carries the same main content at every width, and only the layout changes. Google tells sites with less content on mobile to bring the primary content up to match desktop ([Google Search Central](https://developers.google.com/webmasters/smartphone-sites/)). Shopify lists removing whole sections on mobile as a common mistake ([Shopify](https://shopify.dev/docs/storefronts/themes/best-practices/performance/ensure-content-parity-mobile-desktop)). Public guidance, written mostly for search ranking, which does not affect signed-in screens.
- **What we do:** the same sections, facts and steps at every width (`rules/layout.md` › App), because a worker should not learn less on a phone.

### Accordions
- **Convention:** the whole header opens the section ([CMS design system](https://design.cms.gov/components/accordion/)), and several sections can be open at once ([University of the Arts London](https://www.arts.ac.uk/design-system/components/accordion), [Visa](https://design.visa.com/components/accordion/usage/)). Visa also advises never hiding critical information in one. Public design systems.
- **What we do:** `components/accordion.md`.

### Footers on sign-in pages
- **Convention:** sign-in pages keep the footer to legal and help links (terms, privacy, help, contact) and leave out site navigation and marketing, so nothing competes with the form. The U.S. Web Design System's sign-in template keeps its required privacy and accessibility links in the footer, with the sign-up link next to the form ([USWDS sign-in template](https://designsystem.digital.gov/templates/authentication-pages/sign-in)). Auth0, a common sign-in provider, gets frequent requests to add privacy-policy links to its hosted sign-in page ([Auth0 community](https://community.auth0.com/t/add-a-privacy-policy-link-in-the-login-page-with-universal-login/194160)). Public design system and common practice.
- **What we do:** proposed. The Iron footer band from the email-link pages, with the mark, a row of links (Terms, Privacy, Help center, Contact support) and the copyright. No social icons, product links or app navigation.

### Line length, spacing and tap targets on marketing pages
- **Convention:** body text runs 50–75 characters per line ([Baymard: line length](https://baymard.com/blog/line-length-readability)). Research. Space between groups is clearly larger than space inside a group, so related items read as one unit ([NN/g: proximity](https://www.nngroup.com/articles/gestalt-proximity/)). Research. Pointer targets are at least 24 × 24px, or spaced so a 24px circle around each doesn't touch the next ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). Accessibility requirement.
- **What we do:** the trade page template keeps body text in a 640px card column (about 73 characters at 16px), uses 24px from a section title to its card and 96px (desktop) or 64px (mobile) between sections, and spaces footer link groups further apart than the links inside them. Bullets use real lists with a hanging indent so wrapped lines align with the text, not the bullet.

## Offers and opt-ins

### Offer pages
- **Convention:** an offer page leads with a short headline, one line of support and a single primary button, shows benefits as a few parallel items, and ends with a collapsed list of questions before the fine print. Common practice, from two large public sites.
  - Google One's hero has a headline of about eight words, one supporting line and one "Sign up now" button; its questions are an accordion with expand-all controls ([Google One](https://one.google.com/about)).
  - Apple One's hero has one "Try" button; the questions are an accordion near the end, and footnotes collect in one block above the footer ([Apple One](https://www.apple.com/apple-one/)).
  - Neither puts a decline button in the hero. Apple repeats its main action about twice; Google about a dozen times.
- **What we do:** one primary button in the hero, the main action repeated once in the closing answer section with the other answers, and a collapsed Questions section before it (`rules/layout.md`). Consent for calls and texts is the exception to tucking fine print away: it sits above the button it covers.

### Promo cards in an app
- **Convention:** a promotional banner is one line of offer text with one link or button, and it can be closed. Apple's site-wide offer banner is one line with "Learn more" ([Apple One](https://www.apple.com/apple-one/)).
- **What we do:** a promo card has a logo, a headline, one button and a close button; other answers live on the page it opens (`components/cards.md`).

### Saying what it costs
- **Convention:** say what something costs, even when it varies. In usability studies with business customers, people left sites that showed no price ([NN/g](https://www.nngroup.com/articles/show-price/)), and a price that is hard to find can read as hidden on purpose ([Baymard](https://baymard.com/research-articles/product-page-price-discounts)). Research on shoppers and business buyers, not on construction workers.
- **What we do:** "Does it cost anything?" stays in the common questions (`rules/layout.md` › Questions section).

### Consent for calls and texts
- **Rule:** U.S. rules define written consent for automated marketing calls and texts as a signed agreement that clearly authorizes the seller and gives the phone number it covers ([47 CFR 64.1200(f)(9), as restored in August 2025](https://www.govinfo.gov/content/pkg/FR-2025-08-29/html/2025-16641.htm)). Legal decides which messages it applies to and approves the wording.
- **What we do:** the consent line names who will make contact, how, and at which number (`rules/layout.md` › CTA / sign-up section).

### Confirmation screens
- **Convention:** confirm what the person did, then say what happens next and when ([GOV.UK](https://design-system.service.gov.uk/patterns/confirmation-pages), [NHS](https://service-manual.nhs.uk/design-system/patterns/confirmation-page)). Public design systems.
- **What we do:** `rules/layout.md` › Confirmation screens.

### Optional asks in onboarding
- **Convention:** onboarding should be "fast, fun, and optional"; postpone nonessential setup, and prefer letting people experience the app before asking for purchases ([Apple HIG: Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding)). Public design guidance.
- **What we do:** an optional ask comes after the required steps, once, with Not now, and returns only in context (`rules/layout.md`).

## Assessments

### Answer controls on phones
- **Convention:** keep a visible radio and make it large. Research, small sample: 61 smartphone users aged 59 to 80 on one phone model. Screens with an extra tap fell from 29.7% with 2mm radios to 8.0% with 6mm radios, although the whole row was tappable in every version. Buttons with no radio had 12.2%, not a significant difference from the large radios, but only 5.1% of people preferred them ([Census Bureau, 2017](https://www.census.gov/content/dam/Census/newsroom/press-kits/2017/aapor/touch-options-mobile-surveys.pdf)). Public design systems list answers vertically and make the label tappable ([USWDS radio buttons](https://designsystem.digital.gov/components/radio-buttons/)).
- **What we do:** answer cards with a 32px radio (`components/cards.md`). That is about 5mm on a phone, a little under the study's 6mm, to stay in proportion with 16px text.

### Question screens
- **Convention:** one question per page, a left-aligned Continue button, and at most a plain "Question 3 of 9" caption for progress ([GOV.UK question pages](https://design-system.service.gov.uk/patterns/question-pages)). Public design system. GOV.UK puts the back link at the top; ours stays at the bottom to match onboarding. The Scottish Government also keeps question pages to one left-aligned column ([question page](https://designsystem.gov.scot/patterns/question-page)), which is why ours leaves the right side of a desktop screen empty.
- **Progress bars:** a steady bar did not significantly reduce drop-off across web survey experiments ([Villar, Callegaro and Yang, 2013](https://core.ac.uk/download/42630452.pdf)). Research. The count is the useful part; the bar supports it.
- **What we do:** `rules/layout.md` › Question screens and `components/progress.md` › Counted questions.

### "I do not know" answers and real experience
- **Convention:** a "don't know" answer is often added to knowledge tests to cut down on guessing, but the evidence is against scoring it. In one study of two knowledge tests, how often people guessed predicted their score better than anything else, and the authors advise leaving the option out ([autism knowledge assessments, 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC12575532)). In another, taking points off wrong answers made scores more reliable but put cautious people behind ([Ravesloot et al., 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4639571/)). Research, none of it with construction workers.
- **What we do:** no "I do not know" or "I have not done this" answer, and no points off wrong answers. With four answers, a blind guess is right one time in four, so an honest answer that earns nothing would score below a guess.
- **Why we ask about a real job instead:** in Skillit's own calls, strong answers name machines, projects and years, which multiple choice cannot show. Internal observation, not a study.
- **Rule:** `rules/layout.md` › Question screens.

### Saving and resuming
- **Convention:** a "Save and complete later" link sits under the main button ([GOV.UK One Login](https://sign-in.service.gov.uk/documentation/design-recommendations/save-progress)). Public design system.
- **What we do:** proposed, waiting for a product decision on whether a worker can pause an assessment. If yes: save each answer on Continue, put "Save and come back later" under it, and let the worker resume where they stopped. Switching tabs, taking a call or losing connection would never submit the test.

## Checked against Apple and Google (December 2026)
Material 3's own site did not load, so Google's side comes from its Android help and Flutter docs.

### Toast timing
- **Convention:** Apple advises against interface elements that close on a timer and prefers an explicit action ([Apple HIG: Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)). Since Flutter 3.38, a snackbar with an action stays until dismissed by default, to match Material 3 ([Flutter](https://docs.flutter.dev/release/breaking-changes/snackbar-with-action-behavior-update)). Public design guidance.
- **What we do:** success and info close after 5 seconds; errors, warnings and anything with a link stay (`components/toast.md`).

### Touch target size
- **Convention:** Apple's default control size on iPhone is 44pt, with a 28pt minimum ([Apple HIG: Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)). Google suggests 48dp with at least 8dp between targets ([Android accessibility help](https://support.google.com/accessibility/android/answer/7101858?hl=en)). Public design guidance.
- **What we do:** 40px controls with a 44px hit area on touch screens (`rules/accessibility.md`). 48px hit areas would touch each other at our 8px minimum gap.

### Higher contrast
- **Convention:** an app whose default colors miss the contrast minimum should at least offer a higher-contrast set when Increase Contrast is on ([Apple HIG: Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)). Public design guidance.
- **What we do:** the accessible color set switches on with `prefers-contrast: more` (`rules/accessibility.md`).

### Closing and deleting
- **Convention:** confirm before a swipe closes a sheet with unsaved changes, and show one sheet at a time ([Apple HIG: Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)). Skip the alert for common actions that can be undone; otherwise name the button after the action and include Cancel ([Apple HIG: Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)). Public design guidance.
- **What we do:** `components/modal.md` › Unsaved input and Delete confirmation.

### Data entry
- **Convention:** match the keyboard to the content ([Apple HIG: Virtual keyboards](https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards)) and offer choices instead of typing where possible ([Apple HIG: Entering data](https://developer.apple.com/design/human-interface-guidelines/entering-data)). Public design guidance.
- **What we do:** `components/forms.md` › Keyboard and autofill.
- **Where we differ:** Apple makes Next available only after the required data is entered. Ours stays enabled and says what is missing (`components/states.md`).

## Moved into the design system
- Security emails: see "Why" under "Security and account emails" in `components/email.md`.
- Pages opened from an email link: see the "Why" in that bullet in `components/navigation.md`.
