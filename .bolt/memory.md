# Project memory

## Product intent & audience

- "Happy New Yeear" — romantic New Year surprise scrapbook site gifted by the user to their girlfriend **Naina**; single-recipient, no accounts/backend.
- Single-page vertical-scroll: hero ("HAPPY NEW YEAR" + "Naina"), live 2027 countdown, polaroid memories, "10 Things" list, letter, 2026 Wrap-Up month cards, collage, memory book, promises section, song.
- Stack: Vite + React; content centralized in `src/data/content.js`.

## Brand personality & voice

- Warm, romantic, sentimental; polaroid/scrapbook aesthetic with cozy imagery.
- User communicates in casual English/Hinglish.

## Visual design & UX direction

- Polaroid frames with captions are the core motif, but **no containers/boxes**: content sits directly on the page in scrapbook style.
- Oversized images everywhere (hero, letter, collage, memory book, countdown) that stay large on mobile; hero text fills the screen.
- Floating flower petals (✿ ❀ ♡) with sway/swirl animation across the page.
- Staggered entrance animations: hero lines appear one-by-one; list items, month cards, and sections reveal sequentially on scroll.
- Gentle animations (heartbeat on name, petal float). Avoid: container boxes, small images/text, navbars.

## Decisions, constraints & rationale

- **Photos are configured via `.env`** (`VITE_PHOTO_*` variables): hero (2), letter, song, 10 Things, 12 month photos, collage (4). Values are paths under `public/` (e.g. `photo/1.png`) or full https URLs; blank entries fall back to placeholders. Changes require a dev-server reload. User manages photo swaps exclusively through `.env`.
- Music: user-supplied YouTube embed link (Ed Sheeran song). Player hardened to auto-play muted on load, with repeated play retries and proper postMessage parsing; loops after ending; floating music button toggles mute; first tap anywhere unmutes.
- Countdown targets 2027 with auto-switching message at year change.
- No navbar; purely linear vertical scroll, mobile-first with large tap targets.
- `.env` contains only public photo paths (no secrets), since Vite inlines it into the client bundle.

## Open questions & assumptions

- Placeholder photos temporary; user will swap in personal photos via `.env`.
- Final letter content may still be replaced by user.
- Music depends on YouTube embed + connectivity; no local audio file yet.
- Autoplay is best-effort: muted start + tap-to-unmute accepted; a "tap for sound" welcome screen was offered to the user but not yet confirmed.
- No authentication or secure storage involved; no `.bolt/prompt` exists.