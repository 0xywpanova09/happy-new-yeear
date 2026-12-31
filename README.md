# A Little Surprise — New Year 2027 Scrapbook Website

A single-page, scroll-driven React + Vite microsite: a Happy New Year 2027 hero that flows down through an envelope note, the playful "10 Things", interactive Sorry scenes, an apology letter, the 2026 memory book, a photo collage, a song page and a final message. No Next/Previous buttons — the whole story is one continuous scroll.

## Run locally

1. Install Node.js (current LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

To create a production build, run `npm run build`.

## Personalise everything (no coding experience needed)

All editable text lives in **one file**: `src/data/content.js`. Open it in any text editor.

### 1. Names and headings

At the top of `src/data/content.js`, edit the `site` object:

- `year` — the big year number on the hero.
- `recipientName` / `senderName` — add your names anywhere in the messages.
- `heroSubtitle`, `heroMessage`, `envelopeNote` — the opening words.
- `finalHeading`, `finalMessage`, `finalClosing` — the last words on the page.

### 2. Where to put personal photos

Save photos into `public/images/`. Suggested filenames:
`january.jpg` … `december.jpg` for the memory book, and
`collage-1.jpg` … `collage-4.jpg` for the collage.

### 3. Which filenames to use / how to show them

In `src/data/content.js`:

- **Memory book:** each line in `memories` is `[month, text, photo path]`.
  Set the third value to `'/images/january.jpg'` (and so on) to show a photo;
  leave it `''` for the placeholder.
- **Collage:** each entry in `collagePhotos` has an `image` field — set it to
  `'/images/collage-1.jpg'` etc., plus a `caption` for each.

Missing photos show a cute designed placeholder, so the site never breaks.

### 4. Edit the 10 Things list

In `src/data/content.js`, the `hateList` array: each line is
`['Heading', 'The sweet explanation']`. Keep ten entries (or add/remove — the
number badge is decorative).

### 5. Edit the apology scenes

In `src/data/content.js`, the `apologyScenes` array. Each scene:

- `prompt` — what the animal says.
- `animal` — any emoji.
- `choices` — the two button labels.
- `dodge: true` — makes the second button playfully hop on hover (it always
  stays clickable). Remove the line to disable.

### 6. Edit the apology letter

In `src/data/content.js`, the `apologyLetter` object: `heading`, `paragraphs`
(one string per paragraph) and `signoff` (use `\n` for a line break).

### 7. Edit each month's memory

Same `memories` array as above — change the text after the month name.

### 8. Set the YouTube song URL

In `src/data/content.js`, set `songUrl` to the full link, e.g.
`'https://www.youtube.com/watch?v=xxxxxxxxxxx'`. Visitors can also paste a
different link on the page. Nothing autoplays; use music you have permission
to share.

## Photos note

Use your own photos only. No stock "couple" photos are bundled, and no
personal memories are invented — everything starts as editable placeholders.

## Accessibility

Scroll-reveal animations use IntersectionObserver, the page is freely
scrollable, all controls are keyboard-operable, and `prefers-reduced-motion`
is respected.
