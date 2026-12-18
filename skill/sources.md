# Sources for modern-ux-ui

Checked 2026-12-12. Each line says what the source gave the skill. The full notes, with every cited finding and its link, are in `research/2026-12-12/`. Numbers in SKILL.md are restated facts; wording is our own. Video was not watched directly: talks were used through transcripts, captions or written recaps.

## Motion and animation
- Emil Kowalski, animation essays and skills (emilkowal.ski; github.com/emilkowalski/skills, MIT, 2026): frequency gate, press scale, durations, easing curves, toast and drawer craft.
- Motion docs and blog (motion.dev, 2025–2026; Motion 15 on 2026-11-18): spring model (visualDuration + bounce), layout animation, `animateView`, performance tier list (2025).
- Apple WWDC23 "Animate with springs" and HIG Motion (developer.apple.com): duration + bounce spring model and conversion to stiffness/damping.
- Material 3 motion docs (material-components-android Motion.md; Material 3 Expressive, May 2025): spring tokens, container transform, shared axis, fade through.
- Carbon motion (carbondesignsystem.com; Apache-2.0): productive vs expressive, duration ladder 70–700ms, stagger guidance.
- Atlassian motion foundations (atlassian.design): semantic motion tokens by situation.
- Fluent UI duration tokens (github.com/microsoft/fluentui): 50–500ms ladder.
- Primer primitives motion tokens (github.com/primer/primitives, MIT): agent-readable token usage notes.
- Base UI animation handbook (base-ui.com): `data-starting-style` / `data-ending-style`, interruptible transitions.
- React 19.3 release (react.dev, 2026-09-09) and `<ViewTransition>` reference: stable view transitions in React.
- WebKit "A guide to scroll-driven animations with just CSS" (webkit.org): scroll-driven usage and Safari support.
- Chrome "Modern web guidance: motion" and "physics-based easing" (developer.chrome.com): `linear()` springs, motion guidance.
- GSAP 3.15 blog and licence (gsap.com; Webflow "Standard No Charge" licence, 2025): all plugins free; licence limits.
- Codrops (tympanus.net/codrops, 2026): GSAP scroll and Flip demos.
- NN/g "Animation duration" (nngroup.com): duration ranges by size and purpose.
- Figma Motion announcement (figma.com/blog, Config 2026): motion entering mainstream design tools.

## Modern CSS and platform
- web.dev "New to the web platform" monthly posts (Jan–Oct 2026) and Interop 2026: Baseline dates for anchor positioning, scroll-driven animations, cross-document view transitions and more.
- Web Features Explorer (web-platform-dx.github.io): widely / newly / limited availability lists.
- WebKit blog (Safari 26.0 features; grid-lanes posts, 2026): Safari support, masonry status.
- Chrome developer docs (animate to height auto; dismissible dialogs; customizable select; tooltip guidance).
- MDN and browser-compat-data (CC0): feature support checks.

## Visual systems
- Radix Colors scale docs (radix-ui.com): 12-step scale and step jobs.
- Tailwind CSS v4 theme docs and blog (tailwindcss.com): OKLCH palette defaults and theme variables.
- Apple HIG Typography; GOV.UK type scale; Carbon and Atlassian spacing and elevation docs: body sizes, scales, spacing, elevation.
- Vercel Geist colors (vercel.com/geist): semantic color roles.
- Material "tone-based surface color" (m3.material.io): dark-mode elevation by surface tone.
- NN/g "Liquid Glass" critique (2025-10-10) and MacRumors on the iOS 26.1 Tinted toggle (2025-10-20): translucency cautions.
- DTCG format 2025.10 (design-tokens/community-group): token file format.
- AI-look write-ups: mania.design "Spot the slop", 925studios "AI slop design tells", superdesign "Why AI design looks generic", aismells.pages.dev, dev.to posts on indigo-500 and AI UI color clustering, github.com/funboy322/avoid-ai-design: the anti-pattern list.
- Font fatigue (fontalternatives.com, 2026) and shadcn changelog (2025-12): what now reads as default.

## Accessibility
- WCAG 2.2 and its Understanding pages (w3.org): contrast, focus appearance, focus not obscured, target size, accessible authentication.
- WCAG 3 explainer draft (w3.org, 2026-09-10) and Adrian Roselli on WCAG 3 contrast (2026-04): WCAG 3 still a draft; APCA status.
- Bridge-PCA (github.com/Myndex/bridge-pca): APCA levels as an extra check.
- WebAIM Million 2025 and 2026: most common failures (low contrast first).
- Sara Soueidan on focus indicators: two-tone focus rings.
- EAA enforcement (Level Access, Deque, 2026), EN 301 549 update (EU, 2026-09-07), ADA Title II deadline extension (ADA Southeast): legal context.
- Smashing Magazine "Making immersive LLM chat experiences more accessible" (2026-11): live regions for AI output.
- Deque study on automated testing coverage (57% of issues).

## Interaction and UX patterns
- Vercel Web Interface Guidelines (vercel.com/design/guidelines; github.com/vercel-labs/web-interface-guidelines, MIT): targets, loader timing, no `transition: all`, interruptible animation, forms.
- Rauno Freiberg "Interaction design" (rauno.me/craft): interaction feel.
- NN/g on response-time limits, skeleton screens, modal vs non-modal, bottom sheets, empty states, preattentive dashboards.
- GOV.UK Design System error messages: form error patterns.
- Primer accessibility guidance on toasts: why toasts must not be the only record.
- web.dev on Core Web Vitals, INP, viewport units, same-document view transitions Baseline.
- Baymard Institute checkout research: field counts.

## AI and agent interfaces
- Apple HIG Generative AI; Microsoft HAX guidelines and "Guidelines for Human-AI Interaction".
- Smashing Magazine "Design patterns for AI interfaces" (2025-07) and "Designing agentic AI: practical UX patterns" (2026-02).
- Shape of AI pattern library (shapeof.ai).
- NN/g on generative UI, GenUI buttons and checkboxes, AI agents, site chatbots, AI search.
- Luke Wroblewski on agent interfaces, context management and the receding role of chat (lukew.com, 2025–2026).
- Vercel AI SDK 5 and AI Elements docs: streaming and UI building blocks.

## Craft and the field
- Linear "Calmer interface" UI refresh (linear.app/changelog, 2026-03-12) and Linear Now essays (2025–2026).
- Figma Config 2026 recap, Figma MCP server guide.
- Brad Frost "Agentic design systems in 2026" (2025-12-16): design systems as AI context.

## GitHub repositories surveyed (read only; licence; what we borrowed)
Licence and last push checked 2026-12-12. Ideas and numbers were borrowed; no text or code was copied.
- vercel-labs/web-interface-guidelines (MIT): concrete craft checklist; motion rules.
- vercel-labs/agent-skills (README says MIT, no LICENSE file): pinned, dated rule snapshots for safe updates.
- pbakaus/impeccable (Apache-2.0): surface modes, DESIGN.md writing, motion thesis before code.
- anthropics/skills, frontend art-direction skill folder (Apache-2.0): named AI-look clusters, "spend boldness in one place", one orchestrated motion moment.
- emilkowalski/skills (MIT): frequency gate, easing decision tree, motion review standards.
- Nutlope/hallmark (MIT): Floor vs Reflex gates, render-and-review loop, nothing invented.
- heydamir/unslop (CC-BY-4.0, attribution required): fixed audit order; direction = one signature detail.
- google-labs-code/design.md (Apache-2.0): DESIGN.md format; we add a motion section.
- nextlevelbuilder/ui-ux-pro-max-skill (MIT): pre-delivery checklist format.
- Leonxlnx/taste-skill (MIT): real, credited imagery; render check before done.
- Laith0003/ux-skill (MIT): WCAG gate on every token pair; RTL-mirrored motion.
- AThevon/genjutsu (MIT): interaction thesis approved before build; catalogue of model defaults.
- educlopez/ui-craft (MIT): explicit "done" acceptance bar.
- VoltAgent/awesome-design-md (MIT): AGENTS.md vs DESIGN.md split (structure only; no brand copying).
- raunofreiberg/interfaces (no licence; stale 2023): facts only.
- Design systems: shadcn-ui/ui, radix-ui/primitives, radix-ui/colors, mui/base-ui, chakra-ui/ark (MIT); adobe/react-spectrum, carbon-design-system/carbon, material-components/material-web, style-dictionary (Apache-2.0); microsoft/fluentui, primer/primitives, alphagov/govuk-frontend, tailwindlabs/tailwindcss, argyleink/open-props (MIT); design-tokens/community-group (W3C licence).
- Motion: motiondivision/motion (MIT); greensock/GSAP (proprietary no-charge licence); greensock/gsap-skills (MIT, vendor-biased toward GSAP; not followed on that point); emilkowalski/sonner (MIT); emilkowalski/vaul (MIT, unmaintained); formkit/auto-animate (MIT); pmndrs/react-spring (MIT); juliangarnier/anime (MIT); darkroomengineering/lenis (MIT; needs reduced-motion opt-out); jakearchibald/linear-easing-generator (Apache-2.0); Jakubantalik/transitions.dev (custom licence; link, don't copy); LottieFiles/dotlottie-web (MIT); bramus view-transition and scroll-driven utilities.
- Avoid as defaults (stale): animate.css, theatre-js, airbnb/lottie-web (slowing), Shopify Polaris archives.
- Lists: alexpate/awesome-design-systems (Unlicense), brunopulis/awesome-a11y (CC0), frankxai/awesome-motion-design-agent-skills (CC0), VoltAgent/awesome-agent-skills (MIT), bergside/awesome-design-skills (MIT).

Cautions: a third-party "dialog-closedby" polyfill package looked suspicious, so the skill warns against new-feature polyfills. CC-BY-SA lists (awesome-css) must not be pasted in.

## Daily monitoring list
Feed addresses are unverified guesses at standard paths; confirm on the first scan and drop any that fail.
- High volume: web.dev blog and Baseline; Chrome for Developers blog; WebKit blog; MDN Firefox release notes; Figma blog and release notes; NN/g articles; Smashing Magazine; Frontend Masters blog; Codrops; Sidebar.io; UX Collective (filter hard).
- Motion: motion.dev changelog and blog; gsap.com blog; emilkowal.ski and animations.dev changelog; Material blog (M3 Expressive); Apple Developer News and HIG.
- Craft (rare, high signal): Vercel design guidelines repo commits; Vercel blog; rauno.me; Josh W. Comeau; Paco Coursey; Brian Lovin; Linear Now and changelog; Tailwind blog; shadcn/ui changelog; Brad Frost; Dan Mall; Stripe blog; Piccalilli; Modern CSS Solutions; CSS-Tricks.
- Accessibility: W3C WAI news, WebAIM blog, Adrian Roselli, Sara Soueidan, Deque blog.
- AI UX: lukew.com, shapeof.ai, NN/g AI articles, Smashing AI pieces, Vercel AI SDK releases.
- Repos to re-check weekly: impeccable, emilkowalski/skills, hallmark, design.md, vercel web-interface-guidelines, motiondivision/motion, web-features.
- Talks: Config (figma.com, captions), AI Engineer talks (ai.engineer), Kevin Powell on YouTube (captions).

## Known gaps for the next update
- Material 3 motion token pages (m3.material.io needs JavaScript) not read directly.
- Safari version for cross-document view transitions and the exact anchor-positioning Baseline date had conflicting reports.
- Skill bodies of Motion's and GSAP's own agent skills, impeccable's full detector list, and Hallmark's reference files not yet read.
- Feed URLs and posting cadence not verified.

## Added 2026-12-13/14 (v2.1)
- Full source lists, dated and with vendor sources marked, are in each note's SOURCES section under `research/2026-12-13/` (audit, motion gaps, news and platform, games and inputs, print/packaging/signage, film/video/slides) and `research/2026-12-13b/` (iconography, game menus/input/motion, maps and viewports, sound/haptics/texture, design language and style), and in each `references/*.md` file.
- Feed status for the daily pass: web.dev and Chrome blog feeds stopped updating in early October 2026, so use the web-features explorer and MDN's Firefox release pages for platform news. The Frontend Masters feed now lives at blog.master.dev/feed/. These feeds fail from here: emilkowal.ski, paco.me, Piccalilli, Deque, all GitHub feeds. moderncss.dev is inactive. Working: WebKit, NN/g, Smashing, Codrops, Linear, Tailwind, shadcn, CSS-Tricks.
- Settled: cross-document view transitions (Safari 18.2, Baseline 2026-12-08 with Firefox 162); anchor positioning core in all engines since 2026-01-13, Baseline 2026-12-08.
- Open: game-UI talks not yet read (Horizon, Hades, Elden Ring, Cyberpunk 2077, Celia Hodent, Noesis); Material 3 icon grid and Material sound pages (need JavaScript); Fluent, Spotify, Nike, Pentagram, GMUNK, Perception, Jayse Hansen for design language; menu repeat, radial threshold and hold-length numbers have no published source.
