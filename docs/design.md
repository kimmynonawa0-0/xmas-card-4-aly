# Cute sketchbook design notes

This pass keeps the physical Christmas notebook card as the hero artwork and adds a gentle, hand-crafted desk atmosphere around it.

## Notebook redesign

The notebook itself is now a hand-drawn sketchbook rather than a photo-backed card:

- The cover uses cream sketchbook paper with a stitched binding, hanging ornaments, a taped title label, and cute star/heart/snowflake doodles.
- The inside-left page centers the layered paper tree and adds hand-drawn doodles around it.
- The inside-right page uses ruled paper, a hand-drawn letter panel, a taped Freedom Wall label, and a page tab.
- Each page has its own stitched edge and subtle paper grain.

## Freedom Wall

- The Freedom Wall is its own notebook page.
- The letter page has a hand-drawn “Freedom Wall →” tab.
- Turning that page reveals a one-way vertical feed.
- Each message shows the writer’s name, date, message, and a small colored initial.
- The feed uses a single column, similar to a public channel, rather than a two-sided chat.
- A composer at the bottom lets visitors add their name and message.

## Design direction

- Warm desk background with a soft paper/board texture.
- Four cute stickers placed outside the card area:
  - star
  - ornament
  - candy cane
  - heart
- Washi tape strips in the outer corners, away from the card pages.
- Hand-drawn sketchbook controls for:
  - Edit text / Done
  - Reset
  - Open the wall
  - Pin it
  - Close Freedom Wall
- Freedom Wall notes look like small paper notes with washi tape and a slight rotation.
- The modal uses a sketchbook paper panel with a tape strip and a tiny star sticker.

## Motion direction

- The original notebook hinge motion is preserved.
- The cover now has a very subtle paper-bend during the turn.
- The spread has a gentle tilt and softer shadow while opening.
- Desk stickers have playful hover/press micro-interactions.
- Reduced-motion preferences still disable the extra animation.

## Reference inspiration

These repositories were used as visual inspiration only, not as copied code:

- `mortspace/Deskfolio` — desk scene, stickers, hand-drawn underlines
- `SarthakRawat-1/sketchbook-ui` — hand-drawn UI components and paper textures
- `MengTo/sketchbook` — paper bending and sketchbook motion

The private photos in `reference/` remain the source of truth for the card artwork. They are never committed.
