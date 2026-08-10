# Valley Ho' Design System

Valley Ho' is an experience design firm for independent businesses, working across brand, customer experience, operations, and technology as one connected system rather than isolated disciplines. The name nods to "tally-ho" — a call to get moving — paired with "Valley," rooting the firm in Wisconsin's Driftless region: rolling hills, farms, small towns, independent businesses.

Brand attitude: optimism without naivety, ambition without grandiosity, resourcefulness instead of excess. Internal provocation: **"You've got something good. Let's get it moving."**

## Sources
This system was built from project-provided documents (no external Figma or codebase attached):
- `uploads/valley-ho-overview.md` — company mission, name origin, positioning
- `uploads/services-and-experience.md` — service categories (brand, CX, operations, technology, physical experience)
- `uploads/brand-direction-decision.md` — chosen visual direction ("field guide / sage") and rationale
- `uploads/valley-ho-sage-direction-reference.html` — original direction reference board

The brand-asset pages built earlier in this project (Logo, Color, Type, Illustration, Pattern, Applications `.dc.html` files) are the design source this system formalizes into reusable tokens and assets.

## Content fundamentals
- Plain, matter-of-fact voice — say the plain version of the thing, not the dressed-up version. No "transformation" language; more "rolling up sleeves and helping a good business move forward."
- Headlines lean warm and a little literary (set in italic serif); body copy stays quiet and functional (set in sans).
- Sentence case throughout, no forced exclamation, no emoji — the brand is described explicitly as "smart without being intellectual, warm without being rustic."
- First person plural ("we protect what's already working") when the firm speaks; second person ("you've got something good") when addressing the client.

## Visual foundations
- **Territory:** "field guide" — topo maps, survey graphics, quiet credibility. Avoids hand-painted-sign rustic clichés and louder co-op/matchbook directions.
- **Type:** Fraunces (italic, weight 500) for wordmark/headlines; an upright weight-500 cut is available for stats, pull quotes, or contexts where italic reads too soft. Inter (400 body / 500 labels/UI) for everything functional.
- **Color:** Sage (`#E4E1D3`) and Sage light (`#F4F2E9`) carry backgrounds; Ink (`#1F3327`) is primary text and the mark; Moss (`#7FA33E`) is the secondary accent for labels/links; Clay (`#A0300E`) is a sparing tertiary accent. Each has a 100–700 tint/shade ramp in `tokens/colors.css`.
- **Mark:** a survey-benchmark glyph — crosshair inside a circle — works standalone without the wordmark.
- **Illustration:** built from the same contour-line vocabulary as the mark — a nested ring cluster where the outer rings are irregular/faceted and the inner rings simplify toward a plain circle. Also used for a simple 5-icon service set, a wavy map-style illustration of the Driftless region, and small editorial spot illustrations. All strokes, no fills, uniform thin weight.
- **Pattern:** the same contour rings, used as a low-opacity background texture on cards and as a repeating packaging tile. Always sparing — never competing with text.
- **Backgrounds:** flat sage fields, no gradients, no photography yet specified.
- **Corners/borders:** 4px card radius, 1px hairline borders at `rgba(31,51,39,0.12)`.
- **Motion/states:** not yet specified by the brand brief — treat as a gap to fill with the user before shipping interactive product.

## Iconography
No formal icon library exists yet. The only icons are the hand-built stroke icons on the Illustration page (brand/experience/operations/technology/physical — one per service category) drawn in the same contour-line stroke style as the mark. No emoji, no icon font. If a broader UI icon set is needed later, match stroke weight (~1.3px) and keep it unfilled/outline style consistent with the mark.

## Components
No source (Figma/codebase) defined a component inventory, so this is the standard set, sized to the brand's needs and styled with the tokens above — flat fills, 4px radius, hairline borders, no drop shadows except the two overlay elements below (Menu/Select listboxes, Toast) which need a light shadow to read above content.

- `components/actions/` — Button (primary/secondary/ghost), IconButton
- `components/forms/` — Input, Select, Checkbox, Radio, Switch
- `components/feedback/` — Badge, Tag, Tooltip, Toast
- `components/navigation/` — Tabs, Menu
- `components/surfaces/` — Card, Dialog

Intentional addition: **Menu** (dropdown of actions) isn't in the standard primitive list but was added because the brand's multi-page navigation needs an overflow/action-menu pattern.

## What's not yet decided
Full spacing system and any real product UI kit (there's no app/product surface yet to recreate screens from — only these primitives, sized from the brand tokens).

## Index
- `styles.css` — global stylesheet entry point (imports everything below)
- `tokens/colors.css` — color custom properties (core + ramps + semantic aliases)
- `tokens/typography.css` — font imports + type custom properties
- `assets/` — `mark.svg` (logo mark, `currentColor`), `contour-motif.svg` (shared illustration ring cluster), `topo-tile.svg` (packaging pattern tile)
- `guidelines/` — specimen cards for the Design System tab (Colors, Type, Brand, Illustration, Pattern groups)
- `components/` — reusable React UI primitives (see above), each with `.jsx` + `.d.ts` + `.prompt.md` + a demo `.card.html`
- `SKILL.md` — portable skill file for using this system in Claude Code
- Original brand-asset pages (kept as-is): `Valley Ho Brand System.dc.html`, `Valley Ho Logo.dc.html`, `Valley Ho Color.dc.html`, `Valley Ho Type.dc.html`, `Valley Ho Illustration.dc.html`, `Valley Ho Pattern.dc.html`, `Valley Ho Applications.dc.html`
