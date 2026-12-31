# Project memory

## Product intent & audience

- "Happy New Yeear" — a romantic New Year surprise scrapbook site the user is gifting to their girlfriend **Naina**; single-recipient, no accounts/backend.
- Single-page vertical-scroll experience: hero with big "HAPPY NEW YEAR" + "Naina" name (heartbeat animation), live countdown to 2027, polaroid photo memories, "10 Things" list, letter section, 2026 Wrap-Up month cards, photo collage, memory book, promises section, song link.
- Stack: Vite + React; all content (name, promises, song link, photos) centralized in `src/data/content.js` for easy editing.

## Brand personality & voice

- Warm, romantic, sentimental; polaroid/scrapbook aesthetic with cozy imagery (puppies, flowers, coffee, fireworks).
- Celebratory copy; user communicates in casual English/Hinglish.

## Visual design & UX direction

- Polaroid-style photo frames with captions as the core motif; real license-free stock photos, no emoji placeholders.
- Large display typography for hero/year/name; oversized images, buttons, and headings throughout (user repeatedly asked for bigger text/images).
- No navbar — purely linear vertical scroll.
- Mobile-first responsive: big tap targets, media queries scaling cards/photos phone → desktop.
- Floating music button (bottom corner) toggles soft background music; no autoplay — requires one user tap (browser policy).
- Countdown UI with days/hours/minutes/seconds; switches message automatically at year change.
- Prefer: large photos/headings, simple scroll, gentle animations (heartbeat). Avoid: navbars, small touch targets, small images.

## Decisions, constraints & rationale

- Hero personalized as "Happy New Year Naina" with live 2027 countdown per user request.
- Background music: "Perfect" by Ed Sheeran via YouTube's official embedded player at low volume; needs internet; no autoplay by design.
- "Our little promises for 2027" section added (six promise cards) as an extra surprise; editable via data file.
- Enlarged 2026 Wrap-Up section (month names, month-card photos, memory text, wider scrapbook frame).
- Dummy/placeholder images wired through `src/data/content.js` so user can swap in personal photos without touching components.
- Build verified passing after latest changes.

## Open questions & assumptions

- Placeholder photos are temporary; user will likely replace with personal photos via `src/data/content.js`.
- Countdown targets 2027 (confirmed intent); final personalized letter/message content may still be swapped by user.
- Music relies on YouTube embed + internet connectivity; no offline/local audio file yet.
- No authentication or secure storage involved; no `.bolt/prompt` exists.