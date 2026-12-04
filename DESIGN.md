---
name: Pure Lush Cleaning Co. (house-cleaning LP)
description: Light linen and white sheets, evergreen ink, brass accents, one sans.
colors:
  evergreen-ink: "#252e29"
  evergreen-ink-2: "#3a463f"
  sage-muted: "#5b6a61"
  sage-tone: "#66766c"
  linen: "#f5f1e9"
  linen-2: "#ece6d9"
  paper: "#ffffff"
  brass: "#aa9365"
  brass-ink: "#7d6a44"
  brass-soft: "#efe7d6"
  line: "#e2dbcc"
  line-2: "#d3cab7"
  leaf: "#dfe6df"
  error: "#a33a2b"
  on-dark-body: "#d5dbd6"
  on-dark-tone: "#a9b5ad"
typography:
  display:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.1vw, 66px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.8vw, 50px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.032em"
  title:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.4vw, 19px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14.5px"
    fontWeight: 600
    letterSpacing: "-0.005em"
rounded:
  sm: "12px"
  md: "18px"
  lg: "24px"
  xl: "32px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 40px)"
  section: "clamp(72px, 9vw, 128px)"
  wrap: "1220px"
components:
  button-primary:
    backgroundColor: "{colors.evergreen-ink}"
    textColor: "{colors.linen}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-brass:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.evergreen-ink}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.evergreen-ink}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "52px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.evergreen-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 15px"
    height: "50px"
  choice-tile:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.evergreen-ink}"
    rounded: "{rounded.sm}"
    padding: "9px 12px"
    height: "54px"
  choice-tile-selected:
    backgroundColor: "{colors.evergreen-ink}"
    textColor: "{colors.linen}"
  segment-pill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.evergreen-ink}"
    rounded: "{rounded.pill}"
    height: "42px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.evergreen-ink}"
    rounded: "{rounded.lg}"
    padding: "28px"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.evergreen-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
---

# Design System: Pure Lush Cleaning Co. (house-cleaning LP)

Scope: this documents the `/house-cleaning` landing page world (`house-cleaning/lp.css`, `house-cleaning/index.html`, `thanks.html`); the home page (Hanken Grotesk, `_astro/`) and `/lp` (Figtree) are older surfaces with their own styles and are not governed here.

## Overview

**Creative North Star: "The Freshly Made Bed"**

A light, calm, linen-and-white world: the page reads like a well-kept home. Linen is the ground, white sheets carry content, deep evergreen does the talking (ink, selected states, one highlight band, the footer), and brass appears only in small, precious amounts: stars, progress, hairline icons, the final CTA block. One sans, DM Sans, does every job; hierarchy comes from size, weight 600 and tight negative tracking, not from a second family.

Density is relaxed and generous: large section rhythm, wide gutters, rounded sheets with soft long shadows. Dark is rationed: the user rejected dark and serif sections, so evergreen surfaces are limited to one highlight band per page and the footer.

**Key Characteristics:**
- Linen ground (`linen`) with white `paper` sheets and cards.
- Evergreen ink for text, primary buttons and every selected state.
- Brass as accent only; darkened `brass-ink` whenever brass carries text or icons on light.
- One sans (DM Sans 400-700), two-tone headlines (ink + sage tone).
- Generous radii (12 / 18 / 24 / 32px) and pill controls.
- Real-room photography in rounded frames with short white captions.

## Colors

A warm-neutral light palette with one deep green and one restrained metallic.

### Primary
- **Evergreen Ink** (`evergreen-ink`): all headings and body text, primary buttons, checked tiles and segments, the open FAQ toggle, the first step number, the recurring-plan band and the footer. `evergreen-ink-2` is secondary body copy and ledes.

### Secondary
- **Brass** (`brass`): rating stars, the quote progress bar, the brass button, footer column labels and icons on dark. Never as text on light.
- **Brass Ink** (`brass-ink`): brass when it must be read on light: icons in tiles, chips and the header phone, the state code label, the focus outline and caret.
- **Brass Soft** (`brass-soft`): the final-CTA block, step-number discs, test-status notes.

### Neutral
- **Linen** (`linen`): page ground, header and mobile bar (at 92-95% with blur), service and state cards inside white sheets.
- **Linen 2** (`linen-2`): image placeholders and the progress-bar track.
- **Paper** (`paper`): sheets, cards, inputs, tiles, chips.
- **Line / Line 2** (`line`, `line-2`): hairline dividers and resting borders; `line-2` for stronger input and ghost-button strokes.
- **Sage Muted / Sage Tone** (`sage-muted`, `sage-tone`): meta text; `sage-tone` is the second color of two-tone headlines.
- **Leaf** (`leaf`): review avatar discs.
- **On-dark Body / On-dark Tone** (`on-dark-body`, `on-dark-tone`): body and muted text on evergreen surfaces.
- **Error** (`error`): field errors and error status text.

### Named Rules
**The Rationed Dark Rule.** Evergreen appears only as the photo hero's gradient overlay (user-requested full-bleed photo hero), one highlight band, and the footer. Every other section is linen or a white sheet.

**The Brass Ink Rule.** Brass (`#aa9365`) never carries text or a functional icon on a light ground; use `brass-ink` there. Plain brass is for stars, bars and accents on dark.

## Typography

**Display Font:** DM Sans (with ui-sans-serif, system-ui fallback), self-hosted variable 400-700.

**Character:** One friendly geometric sans, set tight and bold for headlines and relaxed for reading; the warmth comes from color and tracking, not from type contrast.

### Hierarchy
- **Display** (600, clamp(40px, 5.1vw, 66px), 1.02, -0.035em): the hero H1 only; mobile clamp(32px, 9vw, 44px).
- **Headline** (600, clamp(32px, 3.8vw, 50px), 1.08, -0.032em): section H2s.
- **Title** (600, 21-22px, -0.02em): card, step and difference H3s; 28px in the featured service card.
- **Lead** (400, clamp(17px, 1.4vw, 19px), 1.6): section intros in `evergreen-ink-2`, max ~34em.
- **Body** (400, 17px / 16.5px mobile, 1.6).
- **Label** (600, 14.5px): form labels, tile and pill text. Meta text is 13.5-14.5px in `sage-muted`.

### Named Rules
**The Two-Tone Headline Rule.** Headlines may split into an ink statement and a `sage-tone` continuation (a `.tone` span) in the same size and weight. The tone half is only used at headline sizes (32px and up), where its contrast on linen meets the large-text bar.

**The No Orphans Rule.** Headings use `text-wrap: balance`, running text uses `text-wrap: pretty`, and the last two words of headings and key lines are joined with a non-breaking space.

**The Tabular Numbers Rule.** Phone numbers, ZIPs, scores, step numbers and counts use `font-variant-numeric: tabular-nums`.

## Layout

Single centered column (`wrap` 1220px max, fluid `gutter`), section padding `section`. Two-column splits use `minmax(0, 1fr)` pairs with gaps up to 96px and collapse to one column at 960px. White sheets (`paper`, 32px radius) sit on the linen ground to group alternate sections. Services use an asymmetric bento (1.1fr 1fr 1fr with one tall featured card); reviews a 6-column grid with a centered last row. The hero photo bleeds off the right edge of the viewport behind the overlapping quote card. Breakpoints: 1080px (bento and reviews to two columns), 960px (all splits stack, hero photo hidden), 720px (mobile type, sticky bottom bar, reviews become a snap carousel), 359px (tiles single column).

## Elevation & Depth

Mostly flat tonal layering (linen, paper, linen-inside-paper) with soft, long, ink-tinted shadows reserved for things that float or invite a tap. Resting borders are drawn as inset 1px `line` box-shadows rather than CSS borders.

### Shadow Vocabulary
- **Rest** (`0 1px 2px rgba(37,46,41,.06), 0 4px 14px rgba(37,46,41,.06)`): step cards, review cards, rating badges, photo captions.
- **Float** (`0 2px 6px rgba(37,46,41,.06), 0 24px 60px -18px rgba(37,46,41,.28)`): the quote card, the thank-you card, rating badges on hover.
- **Button** (`0 8px 20px -10px rgba(37,46,41,.55)`, hover `0 14px 28px -12px rgba(37,46,41,.6)`): filled buttons.

### Named Rules
**The Soft Long Shadow Rule.** Shadows are ink-tinted, low-opacity and long with negative spread; never hard, offset or black.

## Shapes

Generously rounded everywhere: 12px for inputs, tiles and status notes; 18px for badges and plan rows; 24px for cards and photo frames; 32px for sheets, the band, the final block and the top of the footer (24px on mobile). Every button, segment, chip and caption on dark is a full pill. Icon and number holders are circles (or a 16px-radius square for difference icons). Icons are 1.7px-stroke line icons with round caps, inlined from an SVG sprite.

## Components

### Buttons
- **Shape:** full pill, 52px tall (44px in the header, 50px in the mobile bar), 600 weight, 16px.
- **Primary:** evergreen fill, linen text, button shadow.
- **Brass:** brass fill with near-ink text (`#1f2622`); hover lightens to `#b9a274`. Used for the highlight band and final CTAs.
- **Ghost:** transparent with an inset 1.5px `line-2` ring; hover ring turns ink. On dark, a 35% linen ring.
- **Hover / Focus:** lift 1px and deepen shadow; trailing arrow icons slide 3px. Focus is a 2px `brass-ink` outline, 3px offset.

### Chips
- **Style:** pill, white with an inset `line` ring, 15px 500 text, optional `brass-ink` pin icon (county lists). On evergreen, 10% linen fill with a 20% linen ring.

### Cards / Containers
- **Corner Style:** 24px (cards), 32px (sheets and bands).
- **Background:** paper on linen; linen cards inside a paper sheet; one evergreen featured card.
- **Shadow Strategy:** Rest shadow for standalone cards on linen; none for cards inside sheets.
- **Internal Padding:** 22-28px.

### Inputs / Fields
- **Style:** white, 1.5px `line-2` border, 12px radius, 50px tall, 16px text; hover border `#b9ae96`.
- **Focus:** ink border plus a 4px 25% brass halo.
- **Error:** `error` border, 3px 12% error halo, inline 13.5px error message with icon.

### Choice Tiles and Segment Pills (signature)
The quote form is answered by taps. Tiles (12px radius, 54px min height, brass-ink icon, title plus small sub-line) and segment pills (full pill, 42px) rest white with a `line` border; checked state fills evergreen with linen text and turns the icon brass.

### Navigation
- Sticky linen header at 92% with 12px backdrop blur, 72px tall (62px mobile); a `line` bottom border appears once scrolled. Logo, tabular phone link, compact primary button. On mobile the phone collapses to a 44px circle and a sticky bottom bar carries Call and Free Quote.

## Do's and Don'ts

### Do:
- **Do** keep the ground linen and group content on white sheets with 24-32px radii.
- **Do** use evergreen for every selected or active state (checked tile, checked pill, open FAQ toggle).
- **Do** switch brass to `brass-ink` whenever it sits on light as text or a functional icon.
- **Do** keep one sans (DM Sans) and build hierarchy with 600 weight and negative tracking.
- **Do** frame photography in rounded containers with short white captions.
- **Do** honor reduced motion: the hero has one authored entrance (photo clip reveal, card rise) and everything else is state transitions on `cubic-bezier(.16,1,.3,1)`.

### Don't:
- **Don't** add dark or serif sections; evergreen is limited to one highlight band and the footer.
- **Don't** add a second typeface or a display serif.
- **Don't** set brass `#aa9365` text on linen or white.
- **Don't** use hard, offset or black shadows.
- **Don't** use square buttons; every button and segment is a pill.
