// ============================================================
// EDIT EVERYTHING HERE
// ------------------------------------------------------------
// This single file holds all the personal text on the website.
// Change names, lists, scenes, the letter, memories and the
// song link without touching any other file.
// ============================================================

// ------------------------------------------------
// Default placeholder photos (free Pexels stock).
// You can now override EVERY photo from the .env file — see the
// "APNI PHOTOS" section at the bottom of .env. Anything you set
// there wins over the defaults below.
// ------------------------------------------------
const P = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`;

const env = (name) => (import.meta.env[name] || '').trim();

export const photos = {
  heroLeft: env('VITE_PHOTO_HERO_LEFT') || P(33381891),   // puppy on grass
  heroRight: env('VITE_PHOTO_HERO_RIGHT') || P(15220376), // sunset window
  letter: env('VITE_PHOTO_LETTER') || P(29065939),        // pink flowers in vase
  song: env('VITE_PHOTO_SONG') || P(36681314),            // morning french press
  tenThings: env('VITE_PHOTO_TEN') || P(34244819)         // vintage floral room
};

// Month photos, each one comes from .env (VITE_PHOTO_JANUARY etc.)
export const monthPhotos = [
  env('VITE_PHOTO_JANUARY') || P(13179963),
  env('VITE_PHOTO_FEBRUARY') || P(14898783),
  env('VITE_PHOTO_MARCH') || P(32381801),
  env('VITE_PHOTO_APRIL') || P(33046933),
  env('VITE_PHOTO_MAY') || P(40835781),
  env('VITE_PHOTO_JUNE') || P(15220376),
  env('VITE_PHOTO_JULY') || P(12475794),
  env('VITE_PHOTO_AUGUST') || P(10040278),
  env('VITE_PHOTO_SEPTEMBER') || P(7836618),
  env('VITE_PHOTO_OCTOBER') || P(20479724),
  env('VITE_PHOTO_NOVEMBER') || P(10303329),
  env('VITE_PHOTO_DECEMBER') || P(33851784)
];

// Collage photos, each one comes from .env (VITE_PHOTO_COLLAGE_1 etc.)
const collageTilts = [-6, 4, -3, 7];
const collageCaptions = ['a favourite day', 'just us', 'one more', 'little moments'];
export const collagePhotos = [
  env('VITE_PHOTO_COLLAGE_1') || P(6246667),
  env('VITE_PHOTO_COLLAGE_2') || P(19202249),
  env('VITE_PHOTO_COLLAGE_3') || P(36568964),
  env('VITE_PHOTO_COLLAGE_4') || P(30282302)
].map((image, i) => ({ image, caption: collageCaptions[i], tilt: collageTilts[i] }));

export const site = {
  year: '2027',
  recipientName: 'Naina',
  senderName: '[Your name]',
  heroSubtitle: 'a tiny surprise made just for you',
  heroMessage:
    'A little collection of memories, apologies and smiles — all made for you.',
  openSurpriseHint: 'Tap to open your little surprise',
  openSurpriseMessage:
    'This little corner of the internet exists only to make you smile. ♡',
  scrollCue: "there's more below",
  envelopeNote:
    'I made a little something for you. Keep scrolling — every part has a tiny piece of love and a memory inside. ♡',
  memoriesTitle: '2026 WRAP UP',
  memoriesClosing: "Here's to all the little things that made this year ours. ♡",
  musicUrl: 'https://www.youtube.com/watch?v=2Vv-BfVoq4g',
  musicNote: 'Perfect by Ed Sheeran',
  songCaption: 'A song to make this little scrapbook feel complete.',
  songUrl: 'https://www.youtube.com/watch?v=2Vv-BfVoq4g&list=RD2Vv-BfVoq4g&start_radio=1',
  collageMessage:
    'More memories, more laughter, and more little moments together.',
  promisesTitle: 'Our little promises for 2027',
  promisesIntro: 'Small things I want to do better this year — for us. ♡',
  countdownHeading: 'until 2027 begins',
  countdownDone: "It's officially 2027 — Happy New Year, Naina! ♡",
  finalHeading: 'You make life sweeter.',
  finalMessage:
    'Thank you for being you. I hope this new year brings you happiness, peace, beautiful surprises and countless reasons to smile.',
  finalClosing: 'Happy New Year, my favourite human ♡'
};

// Little promises for the new year — shown as scrapbook promise cards.
export const promises = [
  { emoji: '💌', title: 'More letters', text: 'Little notes for no reason at all, just to make you smile.' },
  { emoji: '🎧', title: 'Our playlists', text: 'A new song for you every week — some soft, some silly.' },
  { emoji: '🌙', title: 'Better listening', text: 'More patience, more understanding, fewer silly fights.' },
  { emoji: '🍦', title: 'More little dates', text: 'Ice cream walks, momos nights and unplanned adventures.' },
  { emoji: '📸', title: 'More photos', text: 'So the 2027 scrapbook is even fuller than this one.' },
  { emoji: '🤍', title: 'Always you', text: 'Whatever this year brings, I choose you — every single day.' }
];

// The playful "10 things I hate about you" list.
// Each entry is [heading, explanation].
export const hateList = [
  ['Your smile', 'It makes even an ordinary day feel a little brighter.'],
  ['Your laugh', 'It is ridiculously contagious, and that is unfair.'],
  ['The way you talk', 'I could listen for hours and never get bored.'],
  ['Your silly jokes', 'I pretend they are not funny. Sometimes I fail.'],
  ['Your caring nature', 'You notice the little things that matter.'],
  ['Your cute expressions', 'Especially the ones you do without noticing.'],
  ['Your random messages', 'They always arrive when I need a little smile.'],
  ['Your stubborn moments', 'You somehow make it impossible to stay annoyed.'],
  ['Ordinary days with you', 'You make even boring days feel special.'],
  ['Simply being you', 'Honestly, that is the biggest thing I cannot help loving.']
];

// Interactive apology scenes. Every scene shows a prompt with a cute
// animal sticker and two response buttons.
// dodge: true lets the second button playfully hop when hovered —
// it always stays clickable, so forgiveness stays the recipient's choice.
export const apologyScenes = [
  { prompt: 'Can you forgive me?', animal: '🐰', choices: ['Aww, forgiven 💗', 'Hmm, let me think 🙄'], dodge: true },
  { prompt: "Please, I won't do it again", animal: '😿', choices: ['Okay, accepted 💕', 'NO NO NO 😤'] },
  { prompt: 'Flowers for you 🌷', animal: '🐱', choices: ['Aww, thank you. Forgiven', 'No'] },
  { prompt: 'Momos?', animal: '🐱🥟', choices: ['Okay!! Fine', 'NO'] },
  { prompt: 'Are you still mad?', animal: '🐹', choices: ['A little bit… but okay 💗', 'Maybe 🙃'] },
  { prompt: 'Wanna make peace?', animal: '🐻', choices: ['Peace! 🤝 Forgiven', 'Not yet 😌'] },
  { prompt: 'I am sorry 🥺', animal: '🐷', choices: ['Aww, okay', 'Not accepted'] },
  { prompt: 'Are you sure?', animal: '🐵', choices: ['Okay, forgiven', 'Yes… okay, forgiven too 😌'] }
];

// The personal apology letter.
export const apologyLetter = {
  heading: 'A little note from my heart',
  paragraphs: [
    "I'm really sorry if I hurt you or made you feel upset. You matter to me, and I never want you to feel that your feelings don't matter.",
    "I know that saying sorry is only the beginning, so I want to listen, understand and do better.",
    'Thank you for the lovely moments, the laughter and all the little memories. I hope this new year brings you peace, happiness and many reasons to smile.'
  ],
  signoff: 'With care,\nYour favourite person ♡'
};

// January → December memories. Keep texts short and sweet.
// Each entry is [month, memory text]. The photo for each month now
// comes from the .env file (VITE_PHOTO_JANUARY … VITE_PHOTO_DECEMBER).
export const memories = [
  ['January', 'We entered the year with no idea how many little memories we would make.'],
  ['February', 'Small surprises, silly smiles and conversations made the days special.'],
  ['March', 'We made our own little world, full of inside jokes and late-night talks.'],
  ['April', 'Even on difficult days, we found our way back to understanding.'],
  ['May', 'More photographs, more silly arguments and more reasons to smile.'],
  ['June', 'Ordinary days felt extraordinary just because we shared them.'],
  ['July', 'A month of little moments that deserve a place in our scrapbook.'],
  ['August', 'Some memories are simple, but they stay with us for a long time.'],
  ['September', 'Somewhere along the way, you became a comfort person.'],
  ['October', 'Your voice, your smile and your random texts became favourite things.'],
  ['November', 'We looked back at how far we had come and all we had learned.'],
  ['December', 'Twelve months, countless memories, and another chapter to treasure.']
].map(([month, text], i) => [month, text, monthPhotos[i]]);
