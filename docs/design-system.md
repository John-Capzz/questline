# Design system

Status: **Direction proposed** (3 Dec 2026). The full identity (logo, favicon, tokens, components) is delivered in Phase 3.

## The reference we studied: Lume Stitches

Lume Stitches is a free Framer template. We read the marketplace listing and the HTML and CSS of the live preview at https://lumestitches.framer.website/ on 3 Dec 2026. We did not watch the motion; it is inferred from the markup.

| Aspect | What we found |
| --- | --- |
| Fonts | Inter, Inter Display, and Archivo for display headings (Google Fonts) |
| Neutrals | `#FBFBFB` page, `#FFFFFF` cards, `#1D1D1D` ink, `#6D6D6D` muted text, `#E3E3E3` and `#EEEEEE` lines, very soft shadows (`rgba(0,0,0,.04–.1)`) |
| Accents | coral `#FC413D`, sunshine `#FCC843`, lavender `#EDE8FF` / `rgba(166,135,255,.18)`, mauve `#D5B0D8`, sage `#8C927D` |
| Type scale | Display headings at 64–128px, built word by word ("Agents / that / work / as / one."); body at 16–24px |
| Shape | Corner radii of 16, 32, 40 and 48px; pill buttons (999px) |
| Breakpoints | 810, 1200 and 1440px |
| Storytelling | 7 sticky-scroll elements. Named characters each introduce themselves in one line ("Hey, I'm Sage. Turning ideas into plans."). A product-in-motion mock ("Live session") shows real progress states |
| Characters | Knitted 3D characters, one colour each. Their images belong to the template author, so **we use none of them** |

## How Questline translates it, with original work

- **Core idea: the thread.** A *questline* is the thread that runs through your project. Each quest is a stitch, and the finished project is the fabric. This gives us an original reason for the stitched, handmade feel, rather than borrowing the template's knitting.
- **Logo direction.** A single continuous route with three milestone knots, ending in a marker. It reads as a path at 16px, without depending on a letter. We will explore 3–4 routes and pick one; we will not use a Q, a graduation cap, a book or a chain.
- **Favicon.** The route-and-marker symbol only, at heavier weight, on a rounded tile. It is tested at 16, 32 and 48px on light and dark tabs.
- **Guide character.** An original companion: a small handmade figure with a thread spool. We will design and name it in Phase 3.
    - It is made as SVG illustration with stitched textures (dashed "stitch" strokes and yarn fills).
    - **Limitation:** photoreal 3D knitted renders need an image-generation tool or a 3D artist. Neither is available in this workspace (decision D7).
- **Palette.** A warm off-white base with ink text. Accents are given meaning:
    - "Thread red" (coral family) for the path and primary actions.
    - Sunshine for "in progress".
    - Sage for "verified by the chain".
    - Lavender for "Guide says".

  These are our own hex values near the reference families. Contrast will be checked against WCAG AA.
- **Type.** Archivo for display headings and Inter for UI, both open-source. Monospace for code: JetBrains Mono (open-source).
- **Motion.**
    - Sticky-scroll story on the landing page: goal → explore → build → verified app.
    - A thread that draws itself as the user progresses.
    - Restrained micro-interactions.
    - Respects `prefers-reduced-motion`.

## The app gets equal care

- **Dashboard.** "Continue where you left off" first, then the project's thread with its 3 stitches. No statistics wall.
- **Quest workspace.** The centrepiece of the product:
    - a journey rail;
    - the task;
    - the realm explorer and editor, in tabs on mobile and side by side from 1200px;
    - the guide drawer.

  Chain results appear only in sage-bordered "Verified by the chain" panels. Guide text appears in lavender "Guide" bubbles.

## Tokens (to be finalised in Phase 3)

CSS custom properties cover:

- colour roles;
- the spacing scale (4px base);
- radii (8, 16, 32, pill);
- shadows;
- type scale;
- motion durations.

Light theme first; dark theme if time allows.
