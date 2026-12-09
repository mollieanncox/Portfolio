---
name: Mollie Cox Portfolio
description: A cream ledger of work and outcomes, annotated in orange and purple.
colors:
  signal-orange: "#E13D0F"
  signal-orange-deep: "#A8290A"
  signal-orange-press: "#8C2108"
  signal-orange-soft: "#F5806A"
  crayon-purple: "#9B40C4"
  crayon-purple-read: "#8F39B8"
  crayon-purple-light: "#C896E0"
  cream: "#F4EFE5"
  cream-warm: "#EBE3D2"
  ink: "#02101D"
  ink-soft: "#1F2A37"
  ink-muted: "#62625A"
  navy: "#062E5C"
  taupe: "#7A6A4F"
  slate: "#5C6770"
typography:
  display:
    fontFamily: "new-spirit, Georgia, serif"
    fontSize: "clamp(3rem, 8vw, 7rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "new-spirit, Georgia, serif"
    fontSize: "clamp(2.25rem, 5vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.015em"
  statement:
    fontFamily: "new-spirit, Georgia, serif"
    fontSize: "clamp(2rem, 6vw, 5.5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "new-spirit, Georgia, serif"
    fontSize: "clamp(1.75rem, 3vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Satoshi-Variable, Satoshi, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'ss01', 'ss02'"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: "0.18em"
rounded:
  sm: "2px"
  md: "12px"
  lg: "16px"
  frame: "18px"
  showcase: "20px"
  pill: "999px"
spacing:
  gutter: "24px"
  gutter-wide: "40px"
  gap-sm: "12px"
  gap-md: "32px"
  gap-lg: "64px"
  section: "96px"
  section-wide: "128px"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange-deep}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.signal-orange-press}"
  button-contact:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
  button-contact-hover:
    backgroundColor: "{colors.signal-orange-deep}"
  button-ghost:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-ghost-hover:
    textColor: "{colors.signal-orange}"
  button-ghost-on-ink:
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-pill-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "44px"
  button-pill-ink-hover:
    backgroundColor: "{colors.signal-orange-deep}"
  button-pill-ghost:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "44px"
  button-pill-ghost-hover:
    textColor: "{colors.signal-orange-deep}"
  eyebrow:
    textColor: "{colors.signal-orange-deep}"
    typography: "{typography.label}"
  eyebrow-voice:
    textColor: "{colors.crayon-purple-read}"
    typography: "{typography.label}"
  lesson-card:
    backgroundColor: "{colors.cream}"
    rounded: "{rounded.lg}"
    padding: "40px"
  shot-frame:
    backgroundColor: "{colors.cream}"
    rounded: "{rounded.frame}"
  showcase-card:
    textColor: "{colors.cream}"
    rounded: "{rounded.showcase}"
    width: "clamp(320px, 78vw, 460px)"
    height: "min(27rem, 100dvh - header - 1.5rem)"
---

# Design System: Mollie Cox Portfolio

## Overview

**Creative North Star: "The Annotated Ledger"**

The site is a ledger kept by the person who did the work. The page is cream paper ruled with faint vertical column lines. Entries are set down as record: a serif headline that states the claim, a figure that proves it, and a small monospace label that says what the figure counts. Nothing on the page is decoration standing in for evidence.

Two colors annotate the record. Signal Orange is the first pen: the label above an entry, the full stop that closes a headline, the phrase a headline turns on, the primary action. Crayon Purple is the second pen: the author's own hand on the homepage and in personal-tone sections, and the alternate mark wherever a sequence needs a second color. When the ledger turns to a case study it turns the page over, to an ink-dark ground with a fine square grid and a single colored wash, and the work is laid on top as an object.

The feel is precise and editorial. Components read as typeset parts of a document, with monospace capitals, hairline rules and exact alignment. The system rejects two looks by name: the generic SaaS template, and the corporate resume site.

**Key Characteristics:**
- Cream paper ruled with vertical column lines, closed above and below by double-rule bands.
- A serif that states, a sans that explains, and a monospace that labels.
- Figures set large in the display serif, each with a monospace caption.
- Signal Orange as the first pen, Crayon Purple as the second.
- Flat pages. Only work artifacts cast a shadow.
- Ink-dark case study grounds with a square grid, a colored wash and paper grain.

## Colors

A warm paper-and-ink base carrying two annotation colors, one leading and one answering.

### Primary
- **Signal Orange** (#E13D0F): The first pen at display size. It sets the full stop after a headline, the phrase a headline turns on, pull quotes at 24px and up, diagram fills and the nav underline. Against Cream it reaches 3.76:1, enough for large type and marks, not for small text. Tailwind name: `orange`.
- **Signal Orange Deep** (#A8290A): The first pen at reading size. Every eyebrow, label and inline word in orange under 24px is set in it on paper (6.1:1 on Cream), and it is the ground of primary buttons, badges and text selection, where Cream text sits on it at the same ratio. Tailwind name: `orange-deep`.
- **Signal Orange Soft** (#F5806A): The same pen on Ink. Eyebrows and small orange labels on dark grounds take it (7.5:1). Tailwind name: `orange-soft`.
- **Signal Orange Press** (#8C2108): The hover ground of primary buttons. Tailwind name: `orange-press`.

### Secondary
- **Crayon Purple** (#9B40C4): The second pen. On the homepage it is the author's voice: the italic word in the hero and the voice eyebrow. Inside case studies and inner pages it also paces a sequence: the middle label in a row of three, alternate cards in a set, the second station in a diagram. Purple text under 24px steps down to #8F39B8 on paper and up to #C896E0 on Ink.

### Tertiary
- **Navy** (#062E5C), **Taupe** (#7A6A4F) and **Slate** (#5C6770): Diagram colors. They fill and stroke the hand-drawn diagrams and icons inside case studies, and color the number that keys a diagram station to its caption. They do not color running text, buttons or page grounds. Where Taupe sets a key number or label under 24px it steps to its reading value, #6B5C43. Diagram boxes may be filled white so they lift off the paper.

### Neutral
- **Cream** (#F4EFE5): The paper. Default page ground, and the text color on every dark surface.
- **Cream Warm** (#EBE3D2): A slightly deeper paper for comparison panels and quiet insets.
- **Ink** (#02101D): Near-black navy. Headlines, the Contact button, the footer and every case study hero ground.
- **Ink Soft** (#1F2A37): Body copy and resting nav links.
- **Ink Muted** (#62625A): Monospace captions under figures and other metadata. It holds 4.5:1 on Cream and Cream Warm.

Hairlines are Ink at low opacity, not a separate gray: 10% under the header, 10% between rows and around cards, 15% inside the stat grid.

Each showcase card and case study hero carries its own wash over the dark ground, a single radial fade from one corner at no more than 36% strength: purple (#9B40C4) for the design system, amber (#E13D0F) for Course Code, gold (#D4A54B) for the repositioning, cyan (#78C8DC) for the Linear migration, and navy on the Product Experience showcase card. Navy is the one wash set stronger, at 95% in its corner, because it sits so close to Ink that a 36% wash would not show. The remaining case heroes sit on plain Ink. These are per-case themes, not system tokens, and a wash is never the subject of a hero: it sits behind a headline and a diagram.

### Named Rules
**The Two Pens Rule.** Orange leads, purple answers. Signal Orange marks labels, full stops, actions and the one phrase a closing statement turns on. Crayon Purple marks the author's voice on the homepage and the alternate in a sequence everywhere else. One pen per word or label: a headline may carry a purple word and an orange full stop, and a purple eyebrow may sit over a headline with an orange phrase, but a single word or label is never set in both.

**The Reading Pen Rule.** Brand orange and purple are display colors. Below 24px each steps to its reading value: deeper on paper, lighter on Ink. The step is set by two custom properties, `--orange-text` and `--purple-text`, which flip inside any dark ground, so a label never has to know where it sits. No text is set with reduced opacity to make it quieter; quiet text is Ink Muted on paper and Cream at 70% on Ink.

**The Full Stop Rule.** Every page title ends in a Signal Orange full stop, set at 85% of the headline size. A section headline takes the same stop, at the same 85%, when it states an outcome or sits on Ink; a section headline that only names what follows ends in a plain Ink period. A bare figure never takes one. A figure set as a headline in its own right, such as the retained revenue on the repositioning case, may.

**The Turning Phrase Rule.** A closing statement may set the phrase it turns on in Signal Orange, up to a whole second line. This is the one place orange colors running display type. It is used once per page, in the closing statement; where a page ends in the contact band, the band's invitation is that phrase. A turn earlier on the page is set in New Spirit italic in the color of the line it belongs to, Ink on paper and Cream on Ink. Stat figures and the pull quote are roles of their own and are not counted.

## Typography

**Display Font:** New Spirit (with Georgia, serif), from Adobe Fonts
**Body Font:** Satoshi (with the system sans stack), from Fontshare
**Label/Mono Font:** JetBrains Mono (with ui-monospace), from Google Fonts

**Character:** A characterful editorial serif carries every claim and every figure. A clean geometric sans explains. A monospace in spaced capitals labels, like column headings in a ledger.

### Hierarchy
- **Display** (500, clamp(3rem, 8vw, 7rem), 0.95): The homepage statement only. Held to about 18 characters per line.
- **Headline** (500, clamp(2.25rem, 5vw, 4.5rem), 1.0): Case study titles and section headlines, held to 20 to 28 characters per line. Stat figures use the same face at up to clamp(4rem, 9vw, 8.5rem) with a 0.85 line height.
- **Statement** (500, clamp(2rem, 6vw, 5.5rem), 1.0): The line a section or a page closes on, as in the contact band and the last block of a case. Larger than a Headline on wide screens and smaller on a phone, where it runs to several lines. Below 768px its line height opens to 1.06, so descenders clear the line beneath. One class, `statement`, sets it everywhere.
- **Title** (500, clamp(1.75rem, 3vw, 2.75rem), 1.1): Headings inside long-form case studies, and card titles at 1.5rem.
- **Body** (400, 1.125rem, 1.625): Running copy in Ink Soft, held to about 70 characters per line (the `reading` measure, 48ch of Satoshi). Lead paragraphs step up to 1.25rem or 1.5rem.
- **Label** (400, 0.75rem, 0.18em, uppercase): Eyebrows, stat captions, button text, metadata. Button text tightens to 0.15em. No label is set smaller than 0.75rem.
- **Pull quote** (500 italic, 1.5rem): A short line in New Spirit italic, Signal Orange, set beneath the middle column of a three-column block or beneath the ledger row it belongs to.

Body copy is upright. Satoshi italic appears only for a single emphasized word, a title, or a short caption. Emphasis inside a headline is New Spirit italic.

### Named Rules
**The Three Voices Rule.** The serif states, the sans explains, the mono labels. A claim or a figure is always New Spirit. An explanation is always Satoshi. A label that names, counts or dates is JetBrains Mono in capitals. The value beside a label, such as a role or a duration in a hero's fact row, is Satoshi.

**The Medium Weight Rule.** New Spirit is set at 500 everywhere. It reads too heavy at bold, so no heading is ever bold.

## Layout

Content sits in one centered container, 80rem wide, with 24px gutters that widen to 40px from 768px up. Sections are separated by generous vertical space: 96px on phones and 128px on larger screens, with the occasional 80px or 112px section for tighter passages.

Inside the container the grid is twelve columns from 768px up, and a single column below it. Common splits are 7 and 5 for a headline beside an artifact, and 1, 7 and 4 for the numbered list rows. Twelve-column grids take a 48px gap from 768px and 64px from 1024px. Most responsive behavior hangs on 768px. Layouts that would squeeze a text column below about 21 characters wait for 1024px instead: three-up card grids, the case brief, the homepage hero's pairing of statement and stat grid.

Text measure is set in characters, not pixels. Running copy holds to about 70 characters: the `reading` measure is 48ch, because the ch unit is the width of a zero and Satoshi sets roughly one and a half letters in that space. Paragraphs that set no measure of their own take it by default. Headlines hold to 20 to 28. This keeps the serif from running long and leaves open paper beside it.

The paper itself is ruled. Light sections carry vertical column lines every 96px, with a fainter line every 24px, and are closed 32px from the top and bottom by a 12px double-rule band. Dark sections carry a 48px square grid in white at 3% opacity.

Page entrances rise. Hero elements fade up 34px over 0.7 seconds in a short stagger, and a few elements drift slightly against the scroll. A drifting piece that stacks under text on narrow screens holds still there, so it cannot close the gap above it; the About portrait drifts only from 768px.

Four small answers sit on top of this, each one stroke of the reading pen. The full stop of a page title lands 0.6s after the headline, dropping a third of an em into place. A copied address is underlined in Signal Orange, drawn left to right over 300ms, until the button resets. On the 404 page the address the visitor asked for is entered as a ledger row and struck through in Signal Orange. The Course Code fox tilts 3 degrees when a pointer finds it. Nothing else on the site celebrates: figures, ledger rows and the Branch cases stay still.

Motion is optional. For a visitor who asks for reduced motion, nothing changes position: heroes appear in place, the drift stops with each piece at rest, scrolling jumps, and cards and arrows hold still on hover. Color, border and shadow changes stay, so hover and focus still answer.

## Elevation & Depth

The page is flat, like paper. Sections are separated by ground color and hairline rules, never by shadow. Depth is reserved for work artifacts: the showcase cards and the screenshot frames sit on the page as objects and cast a soft, layered shadow tinted with Ink. The showcase track is the one ground that is not flat: it sits on a warm radial fade with paper grain, so the cards read as laid out on a table.

### Shadow Vocabulary
- **Showcase rest** (`box-shadow: 0 1px 2px rgba(2,16,29,0.04), 0 8px 24px rgba(2,16,29,0.08), 0 20px 60px rgba(2,16,29,0.05)`): Showcase cards at rest.
- **Showcase lift** (`box-shadow: 0 1px 2px rgba(2,16,29,0.06), 0 16px 40px rgba(2,16,29,0.14), 0 32px 80px rgba(2,16,29,0.10)`): Showcase cards on hover, paired with a 4px rise.
- **Screenshot frame** (`box-shadow: 0 1px 0 rgba(2,16,29,0.04), 0 12px 32px -8px rgba(2,16,29,0.18), 0 24px 56px -16px rgba(2,16,29,0.12)`): Product screenshots inside case studies.

### Named Rules
**The Paper and Objects Rule.** Paper is flat. Only objects placed on the paper cast a shadow. A card that holds text is paper and takes a hairline border. A card that holds work is an object and takes a shadow.

## Shapes

Three corner families, each tied to a kind of thing. Actions are full pills (999px). Artifacts and panels are softly rounded: 12px for small inset cards, 16px for lesson cards, 18px for screenshot frames and bands, 20px for showcase cards. Ledger elements stay square: the stat grid, ledger rows, disclosures and list rows have no corner at all.

Borders are hairlines in Ink at 10%. One thing breaks that on purpose: the stat grid, ledgers and disclosures open with a solid 2px Ink rule.

Icons are drawn like linocuts: chunky, slightly imperfect, mixing a Signal Orange fill with a 3px Ink stroke. They stand alone at 52px with no box behind them.

## Components

### Buttons
- **Shape:** Full pill (999px). Text is the Label style at 0.15em tracking, usually ending in an arrow. Every pill is the shared `.btn-pill` with one variant class (primary, ink, ghost, ghost on Ink) and is at least 44px tall; no page sets its own pill.
- **Primary:** Signal Orange Deep ground, Cream text, 12px by 24px padding. Hover deepens to Signal Orange Press.
- **Contact:** Ink ground, Cream text, 8px by 20px padding. It sits in the header on every page and jumps to that page's contact block, where the address is written out; it never opens a mail app itself. Its ↓ says the jump stays on the page. Hover turns it Signal Orange Deep.
- **Ghost:** No ground, a 1px border at 30% of the text color. Ink on cream, Cream on ink. Hover turns both border and text orange.
- **Text link:** Label style in Ink with a hairline underline. Hover turns it the orange reading pen: Signal Orange Deep on paper, Signal Orange Soft on Ink. Every link or button that turns orange on hover follows the same step.
- **Contact pills:** The pair that closes every page. An Ink pill, "Write an email", beside a ghost pill, "Copy address". Both are 44px tall. Hover turns the Ink pill Signal Orange Deep and the ghost pill's border and text Signal Orange Deep.
- **Focus:** Every control takes a 2px Signal Orange ring, set 3px off its edge, when reached by keyboard.

All color changes take 200ms.

### Eyebrows
- **Style:** Label style in the orange reading pen (Signal Orange Deep on paper, Signal Orange Soft on Ink), set above almost every headline. It names the company and dates of an entry, or the section. The parts of a label are joined by a comma or a colon, as in "Branch, 2024 to 2026" or "Before: Summary dashboard".
- **Voice variant:** The same style in Crayon Purple, above personal-tone sections and closing statements, and on the middle label of a three-column block.

### Stats
- **Style:** A figure in New Spirit with a monospace caption beneath in Ink Muted. Captions reserve two lines so neighboring figures stay aligned.
- **Stat grid:** On the homepage, four figures sit in a two by two grid that opens with a 2px Ink rule and is divided by hairlines. The grid carries outcomes, each with the case it comes from; facts about role and scope belong to the ledger rows beside it. Each cell is a link to that case: the whole cell is the target. The caption says what the figure counts; the case name sits on its own line beneath it, at the foot of the cell so the names in a row line up, and carries the text-link underline, turning Signal Orange Deep on hover. A case name is short enough to hold one line on a phone. The focus ring sits inside the cell so it never crosses a hairline.
- **On ink:** Figures turn Cream and captions drop to Cream at 60% or 70%.

### Cards / Containers
- **Lesson card:** Cream ground, 16px corner, hairline border, 32px padding that widens to 40px. The workhorse container inside case studies.
- **Screenshot frame:** 18px corner, hairline border, the screenshot shadow, and a centered monospace caption beneath.
- **Testimonial:** Someone else's words in upright body text, Ink Soft, never italic. Either a hairline opens the quote or a hairline divides it from its attribution: the name in New Spirit, the role in the orange reading pen. No colored side stripe.
- **Pillar grid:** Three parallel columns, each a linocut icon, a label, a serif heading and a short body, closed by a hairline. From 768px the columns share their rows, so the closing hairlines sit on one line across the grid whatever the length of each body. The middle column may carry a pull quote beneath it. Used when three things really are parallel: question, method, recommendation.

### Navigation
- **Header:** Fixed, opaque Cream with a 10% Ink hairline beneath, so it never greys over a dark section. Its height is one value, `--header-h` (85px on phones, 73px from 768px), and the page begins exactly beneath it, so no Cream shows between the header and a dark hero. On touch screens every header link has a tap area at least 44px tall. When the viewport is under 500px tall, as on a phone held sideways, the header scrolls away with the page and heroes start 32px from the top. The name sits left in New Spirit with its orange full stop. A "Skip to content" pill is the first Tab stop and shows only when focused.
- **Links:** Satoshi in Ink Soft. Hover darkens to Ink and draws a 1px Signal Orange underline from left to right over 300ms. The current page keeps the underline.
- **Mobile:** Below 768px a compact Contact pill stays in the header beside a 44px three-line toggle. The menu's own Contact link closes the menu before it jumps. The toggle opens a full-screen Cream overlay, announced as a dialog, that scrolls when its links are taller than the screen and underlines the current page in Signal Orange.
- **Links that leave the site:** Carry a ↗ and the spoken hint "opens in a new tab".
- **Footer:** Ink ground with the 48px square grid in white at 3%, the same as every dark section. Three columns, monospace column labels in Cream at 70%. The name is set in New Spirit at 2.125rem with its orange full stop, over a one-line description at 1rem in Cream at 70%.

### Showcase Card
The signature component. A dark card with a 20px corner, its own ground, a radial color wash, a paper-grain overlay and a piece of artwork. The outcome leads: one large figure sits at the top left with its monospace caption, the artwork sits beside it at the top right, and the eyebrow, a serif title, a two-line hook and "Read →" run along the foot. The artwork fades into the card color just above the text. The artwork carries no words: a diagram reused from a case hero drops its labels on the card. A result that is stated and not counted is set as a word at a quieter size. The measured results come first in the set. Hover lifts the card 4px, deepens its shadow and shifts the artwork slightly.

- **From 1024px:** The four cards sit in a two by two grid inside the container, at least 21rem tall, so every figure is on screen at once. There is nothing to scroll and no controls.
- **Below 1024px:** The cards sit in one horizontal row that bleeds to the viewport edge, snaps, and can be swiped or dragged. Each is clamp(320px, 78vw, 460px) wide and at least 27rem tall; all take the height of the tallest. A monospace "1 / 4" counter names the position. From 768px round Ink arrow buttons step the row; on phones a "Swipe to advance" label sits beside the counter.
- **Short screens:** When the viewport is under 500px tall the card is capped to the screen height and the hook is dropped first.

### Case Study Hero
Ink ground, 48px square grid, one radial wash keyed to the case, grain on top. A back link, an eyebrow, a Cream headline with its orange full stop, a summary, and a diagram anchored right. Below a hairline, a row of labeled facts such as role, duration, team and outcome.

Every label in a hero diagram is one size: JetBrains Mono at 13.5 units of a 480-unit drawing, which is 10px once the drawing is 356px wide. Below that width the drawing gives way to Flow Steps carrying the same words, so a hero label is never smaller than 10px. A drawing with only two labels, such as the migration curve, stays and its labels grow instead. The switch follows the width of the diagram's own column, not the viewport.

Labels inside a diagram on paper follow the text rules: quiet labels are Ink Muted at full opacity, colored labels use the reading pens, and a washed band behind a label stays light enough for the label to hold 4.5:1. An uncertain step is shown by a dashed outline and muted labels, not by fading its text.

### Case Brief
Three ledger columns directly under a case study hero: Problem, What I did, Result. A monospace label in Ink Muted over one or two sentences of body copy at 1.125rem, divided by Ink hairlines. The columns run side by side from 1024px; below that they stack into rows, each opened by a hairline. Every sentence comes from the case study beneath it.

Where a case turns on a decision, a fourth entry, "The call", runs the full width beneath the three columns under its own hairline, held to about 64 characters per line. It states the decision in words taken from the page, and a case without a stated decision leaves it out.

Under the columns sits the section index: a hairline, the label "On this page" in Ink Muted, then four to seven monospace links to the page's sections, each 44px tall, underlined in Ink at 25% and turning Signal Orange Deep on hover. The labels are the page's own eyebrows, shortened, and the last is always "Next case". The index wraps onto more lines on phones.

Once the index has scrolled out of view, the same links return as a pinned rail: one 44px row on Cream directly under the header, closed by a hairline, in the Label style. The section being read is set in Ink with the 1px Signal Orange underline the header uses for the current page; the others are Ink Muted. "Top ↑" sits at the right end. When the row is wider than the screen it scrolls sideways, fades at the far edge, and keeps the current section in view. The rail is hidden, and out of the tab order, while the index under the brief is on screen, and it sits at the top of the screen where the header is not fixed. Jump targets on case pages clear the rail as well as the header.

Each case has one title, kept in `src/data/cases.ts`. The page heading, the homepage card, "Next case" and the browser tab all read it from there, so the four cannot drift; Course Code's tab carries the product's own name. The address `/work` has no page of its own and sends the visitor to the work list on the homepage.

A case may open on its evidence when the evidence is the story. Linear Migration puts its scorecard between the hero and the brief; Branch Repositioning puts the $1M save there. The brief and index then follow it.

### Case Close and Contact Band
Every case study ends with the next case as a serif link, a way back to all work, and the contact pills. Every other page ends with the contact band: the ruled-paper ground, a voice eyebrow, a serif invitation and the same pills. The band is the page's only ending; no summary band sits above it. A page may set its own eyebrow, invitation and one extra ghost pill, as Teaching does; the address and the pair of pills do not change. The two pills share a 12rem minimum width, so they match when they stack. The address is shown as selectable text beside them. The not-found page carries the same address block under its links. The case close is also the page's `#next` target for the section index. Each of these blocks is the page's `#contact` target, and anchor jumps stop 20px below the header so the block clears it.

### Flow Steps
The phone form of a process diagram. The same steps run top to bottom as an ordered list: a 32px outlined numeral, a serif step name, a short note, joined by an Ink hairline rail. The drawn diagram replaces it once its labels can be read (640px for the small before and after pictures, 1024px for the wide flows). A diagram label is never left to shrink below about 10px. In a case study hero the list sits on Ink: Cream names, notes in Cream at 70%, a Cream hairline rail or a Signal Orange one where the drawing's spine is orange, and the drawing's thread labels as monospace lines above and below the steps. A numeral is only for a sequence: where the list is a set with no order, such as the six functions inside Product Experience, each item takes a 10px Signal Orange dot on the rail instead.

### Bar Compare
Two labeled bars on one scale, built in HTML so the labels hold at every width. A monospace label and a serif value sit above each bar; a dashed Ink tick marks the target on both tracks and is named once beneath. Signal Orange for the result, Ink for the baseline, 2px corners.

### Image Viewer
One full-screen Ink dialog for every "view at full size" thumbnail. The image opens at up to its natural size; when it is wider than the screen an "Actual size" pill switches to a pannable view. Close pill, Escape, or a click outside the image returns to the thumbnail that opened it. The caption sits beneath in body copy at 0.875rem, sentence case. Every thumbnail that opens it carries a "View full ↗" badge in its bottom right corner: Label style, 2px corner, Ink on light images and Cream on dark ones. The badge shows at rest, so it reads on touch screens as well as under a pointer.

Screenshots are kept as full-size PNG sources in `src/assets/` and resized when the site is built. On the page each one goes through Astro's `<Image>` with a short list of WebP widths and a `sizes` value that matches the slot it sits in, so a phone fetches a phone-sized file. The viewer is the only place that loads the whole screenshot, through `zoomSrc()` in `src/lib/images.ts`. A new screenshot goes in `src/assets/`, never `public/`: a file in `public/` is served untouched at its full weight.

### Video Frame
A 16:9 Ink frame with a 16px corner. It holds a still from the video under a Cream play disc with an Ink triangle; the disc turns Signal Orange Deep on hover. The player loads in place only when the still is pressed, so nothing is fetched from the video host before then. Beneath, the caption sits left and a "Watch on YouTube ↗" text link sits right. Without scripts, or when the player is blocked, the still is a plain link to the video.

### Ledger Rows
An inventory set as ruled rows instead of a grid of cards. A 2px Ink rule opens the ledger and an Ink hairline closes each row. From 768px a row is two or three columns on one baseline: a monospace label in Ink Muted in an 11rem margin (a group, a period, a number), a serif name at 1.25rem, and a note in body copy held to 64 characters. In a three-column row the note sits under the name until 1024px, then takes its own column. Below 768px the parts stack. Variants: a row with a status pill at the right for the Linear scorecard (HIT is a Signal Orange Deep pill, PARTIAL an Ink outline, so the two differ by shape as well as color), a row whose label column holds a named entry, and a row that groups several entries under one label, as the Auxin artifacts and the Course Code stack do. Used for the career history and the four convictions on About, the cost rules on the AI page, and the lessons and decisions on Linear and Branch. Rows are not controls and do not respond to hover.

### Disclosure
Supporting detail that a reader may skip sits behind a native disclosure: a 2px Ink rule, a serif title at 1.5rem, and a drawn plus at the right that closes to a minus when open. The whole summary row is the control, at least 44px tall, and it takes the standard focus ring. A title may carry one monospace label saying what is inside; it sits at the far end of a wide row and drops under the title on a narrow one. The body is either a ledger or, for anything longer, a padded block under a hairline. Several disclosures in a row share their rules as a stack: one 2px rule on top, hairlines between. Used for the six cost rules on the AI page, and on the Auxin, Course Code, Inner Circle and Branch case studies under an "In detail" eyebrow, where method steps, tool stacks and artefact lists sit one press away. The problem, the proof, the results and the closing point always stay outside it. A link to a folded row, or to anything inside one, opens it on arrival.

### Episode Players
Something that plays is shown as its player. The three Bounce episodes on the homepage are their Spotify players, stacked 16px apart with a 12px corner, each 152px tall. A frame holds its height on an Ink ground before it loads, so the page never shifts, and each loads only as it nears the screen. Each frame is titled with its episode's name. The links to the show sit beside the players, so the episodes are reachable when a player does not load.

### Ledger Facts
A definition list set as ledger rows: a monospace label in a fixed left column, the value in body copy at 1.125rem, an Ink hairline above each row. Used under the homepage statement for role, scope and founder facts.

### List Row
Used for the operating model work. A full-width row opened by a hairline that turns Signal Orange on hover. A monospace number, an eyebrow and serif title with a one-line summary, and a figure with its caption at the right.

## Do's and Don'ts

### Do:
- **Do** end every page title with a Signal Orange full stop at 85% size, and section headlines that state an outcome.
- **Do** put a monospace label above an entry and a monospace caption under every figure.
- **Do** set every claim and every figure in New Spirit at weight 500.
- **Do** keep running copy to about 70 characters per line and headlines to 20 to 28. Headings wrap balanced; body copy wraps without a stranded last word.
- **Do** set orange and purple text under 24px in the reading pens, and keep every label at 12px or larger.
- **Do** keep pages flat, and give shadows only to showcase cards and screenshot frames.
- **Do** make every action a full pill in monospace capitals.
- **Do** separate sections with ground color and Ink hairlines at 10%. Where two paper sections meet, one full-width hairline divides them: never two, and never none.
- **Do** use Crayon Purple as the second pen: the author's voice on the homepage, the alternate label or mark in a sequence elsewhere.
- **Do** open every case study with the three-column brief and its section index, and close it with the next case and the contact pills.
- **Do** set an inventory of three or more like items as ledger rows, and say a thing on one page only: the AI page carries the operating model, the Course Code case carries the experiment.
- **Do** ring keyboard focus in Signal Orange, 2px wide and 3px off the element.
- **Do** gate every movement behind the visitor's motion preference.
- **Do** hide decorative marks, such as the linocut icons, from screen readers, and give every diagram and every "view at full size" button a name that says what it shows. Two buttons on one page never share a name.

### Don't:
- **Don't** let the site resemble a generic SaaS template: no hero whose subject is a gradient, no feature cards with stock icons, no stock icon set. A wash behind a headline and a diagram is not a gradient hero, and a three-column block is fine when the three things are parallel and each carries a linocut icon.
- **Don't** let the site resemble a corporate resume site: no formal CV laid out as a web page with no point of view.
- **Don't** set a single word or label in both Signal Orange and Crayon Purple.
- **Don't** set more than one phrase per page in orange display type.
- **Don't** put a full stop after a bare figure.
- **Don't** set small text in Signal Orange (#E13D0F) or put Cream text on it. It fails 4.5:1 both ways.
- **Don't** lower the opacity of text to quiet it.
- **Don't** set New Spirit in bold.
- **Don't** set passages of body copy in italic. Satoshi italic is for a single word, a title or a short caption.
- **Don't** add a shadow to a card that holds only text.
- **Don't** join words or phrases with a centered dot, in a label, a caption, a list, a diagram or a page title. Use a comma, a colon or a full stop, and a vertical bar in the browser tab title. A list item is marked with a small drawn square.
- **Don't** set a full sentence in uppercase monospace. Mono capitals name, count or date; a caption that reads as a sentence is body copy.
- **Don't** mark a category with a colored edge on a card. Name it in a label.
- **Don't** use Navy, Taupe or Slate outside diagrams, icons and the numbers that key them.
- **Don't** box the linocut icons or shrink them below 52px.
