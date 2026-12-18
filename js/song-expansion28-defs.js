// Catalog definitions for the 100 songs added in the twenty-eighth library
// expansion (song batch 26). Spread across five lanes, ten bands and two songs each:
// grunge and 90s alt rock, thrash groove and heavy metal, metalcore post-hardcore
// and emo, classic and southern rock, and pop punk and modern rock.
// Four bands are new to the library: Toadies, Soulfly, Twenty One Pilots and
// Imagine Dragons. Every song was checked against the full library by title and
// artist before it was added. Songs are normal library entries. Chords only.
// No lyrics or words. All songs use standard-tuning shapes so they work on an
// acoustic guitar. Original tunings are stated in the matching chart note.
// Every chart has 11 sections.

import { EXPANSION17_PATTERNS } from './song-expansion17-defs.js';

// Same 11-section progression shapes as the seventeenth expansion: every chart
// uses all eleven sections in song order.
export const EXPANSION28_PATTERNS = EXPANSION17_PATTERNS;

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  ["leash-pearl-jam", "Leash", "Pearl Jam", "E minor", 140, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["in-my-tree-pearl-jam", "In My Tree", "Pearl Jam", "G major", 112, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["trippin-on-a-hole-in-a-paper-heart-stone-temple-pilots", "Trippin' on a Hole in a Paper Heart", "Stone Temple Pilots", "E minor", 128, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["unglued-stone-temple-pilots", "Unglued", "Stone Temple Pilots", "D minor", 130, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"],
  ["cherub-rock-the-smashing-pumpkins", "Cherub Rock", "The Smashing Pumpkins", "E minor", 126, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["rhinoceros-the-smashing-pumpkins", "Rhinoceros", "The Smashing Pumpkins", "G major", 105, 2, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["little-things-bush", "Little Things", "Bush", "E minor", 130, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["the-chemicals-between-us-bush", "The Chemicals Between Us", "Bush", "D minor", 112, 3, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["its-alright-candlebox", "It's Alright", "Candlebox", "G major", 125, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["he-calls-home-candlebox", "He Calls Home", "Candlebox", "D major", 88, 2, "D2", "REP80", "STD_MIX", "D A G Em"],
  ["pure-massacre-silverchair", "Pure Massacre", "Silverchair", "E minor", 140, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["emotion-sickness-silverchair", "Emotion Sickness", "Silverchair", "D minor", 100, 3, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["all-over-you-live", "All Over You", "Live", "G major", 150, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["selling-the-drama-live", "Selling the Drama", "Live", "D major", 120, 2, "D2", "REP80", "STD_MIX", "D A G Em"],
  ["the-world-i-know-collective-soul", "The World I Know", "Collective Soul", "G major", 92, 2, "G1", "REP80", "STD_OPEN", "G D Em C"],
  ["heavy-collective-soul", "Heavy", "Collective Soul", "E minor", 120, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["welcome-to-the-fold-filter", "Welcome to the Fold", "Filter", "D minor", 130, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"],
  ["where-do-we-go-from-here-filter", "Where Do We Go from Here", "Filter", "E minor", 125, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["possum-kingdom-toadies", "Possum Kingdom", "Toadies", "E minor", 112, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["away-toadies", "Away", "Toadies", "G major", 130, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["return-to-serenity-testament", "Return to Serenity", "Testament", "D minor", 90, 3, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["the-legacy-testament", "The Legacy", "Testament", "E minor", 160, 4, "EmP3", "REP88", "EB_POWER", "Em G D A"],
  ["war-is-my-shepherd-exodus", "War Is My Shepherd", "Exodus", "D minor", 180, 4, "DmP3", "REP88", "EB_POWER", "Am F C G"],
  ["shovel-headed-kill-machine-exodus", "Shovel Headed Kill Machine", "Exodus", "E minor", 170, 4, "EmP3", "REP88", "EB_POWER", "Em G D A"],
  ["a-room-with-a-view-death-angel", "A Room with a View", "Death Angel", "E minor", 160, 4, "EmP2", "REP88", "STD_POWER", "Em G D A"],
  ["the-moth-death-angel", "The Moth", "Death Angel", "D minor", 170, 4, "DmP2", "REP88", "STD_POWER", "Am F C G"],
  ["hello-from-the-gutter-overkill", "Hello from the Gutter", "Overkill", "E minor", 175, 4, "EmP3", "REP88", "EB_POWER", "Em G D A"],
  ["horrorscope-overkill", "Horrorscope", "Overkill", "D minor", 170, 4, "DmP3", "REP88", "EB_POWER", "Am F C G"],
  ["belly-of-the-beast-anthrax", "Belly of the Beast", "Anthrax", "E minor", 175, 4, "EmP2", "REP88", "STD_POWER", "Em G D A"],
  ["bring-the-noise-anthrax", "Bring the Noise", "Anthrax", "D minor", 160, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"],
  ["inner-self-sepultura", "Inner Self", "Sepultura", "E minor", 160, 4, "EmP2", "REP88", "ORIG_LOW_POWER", "Em G D A"],
  ["desperate-cry-sepultura", "Desperate Cry", "Sepultura", "D minor", 140, 4, "DmP2", "REP88", "ORIG_LOW_POWER", "Am F C G"],
  ["eye-for-an-eye-soulfly", "Eye for an Eye", "Soulfly", "E minor", 140, 3, "EmP2", "REP80", "ORIG_LOW_POWER", "Em G D A"],
  ["back-to-the-primitive-soulfly", "Back to the Primitive", "Soulfly", "D minor", 150, 3, "DmP2", "REP80", "ORIG_LOW_POWER", "Am F C G"],
  ["aesthetics-of-hate-machine-head", "Aesthetics of Hate", "Machine Head", "D minor", 180, 4, "DmP3", "REP88", "DROP_C_SHARP_POWER", "Am F C G"],
  ["from-this-day-machine-head", "From This Day", "Machine Head", "E minor", 140, 4, "EmP2", "REP88", "DROP_D_POWER", "Em G D A"],
  ["electric-head-pt-1-the-agony-white-zombie", "Electric Head Pt. 1 (The Agony)", "White Zombie", "D minor", 130, 3, "DmP2", "REP80", "DROP_D_POWER", "Am F C G"],
  ["blood-milk-and-sky-white-zombie", "Blood, Milk and Sky", "White Zombie", "E minor", 110, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["scum-of-the-earth-rob-zombie", "Scum of the Earth", "Rob Zombie", "D minor", 125, 3, "DmP2", "REP80", "DROP_D_POWER", "Am F C G"],
  ["dead-city-radio-and-the-new-gods-of-supertown-rob-zombie", "Dead City Radio and the New Gods of Supertown", "Rob Zombie", "E minor", 130, 3, "EmP2", "REP80", "DROP_D_POWER", "Em G D A"],
  ["in-due-time-killswitch-engage", "In Due Time", "Killswitch Engage", "E minor", 140, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["this-fire-killswitch-engage", "This Fire", "Killswitch Engage", "D minor", 150, 4, "DmP2", "REP88", "DROP_C_POWER", "Am F C G"],
  ["confined-as-i-lay-dying", "Confined", "As I Lay Dying", "E minor", 180, 4, "EmP2", "REP88", "DROP_C_SHARP_POWER", "Em G D A"],
  ["an-ocean-between-us-as-i-lay-dying", "An Ocean Between Us", "As I Lay Dying", "D minor", 170, 4, "DmP3", "REP88", "DROP_C_SHARP_POWER", "Am F C G"],
  ["knives-bullet-for-my-valentine", "Knives", "Bullet for My Valentine", "D minor", 165, 4, "DmP2", "REP88", "DROP_C_POWER", "Am F C G"],
  ["over-it-bullet-for-my-valentine", "Over It", "Bullet for My Valentine", "E minor", 160, 3, "EmP2", "REP80", "DROP_C_POWER", "Em G D A"],
  ["a-gunshot-to-the-head-of-trepidation-trivium", "A Gunshot to the Head of Trepidation", "Trivium", "E minor", 180, 4, "EmP3", "REP88", "DROP_C_POWER", "Em G D A"],
  ["until-the-world-goes-cold-trivium", "Until the World Goes Cold", "Trivium", "D minor", 140, 3, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["sleepwalker-parkway-drive", "Sleepwalker", "Parkway Drive", "D minor", 150, 4, "DmP2", "REP88", "DROP_B_POWER", "Am F C G"],
  ["dark-days-parkway-drive", "Dark Days", "Parkway Drive", "E minor", 160, 4, "EmP2", "REP88", "DROP_B_POWER", "Em G D A"],
  ["doomed-bring-me-the-horizon", "Doomed", "Bring Me The Horizon", "D minor", 120, 3, "DmP2", "REP80", "DROP_C_POWER", "Am F C G"],
  ["teardrops-bring-me-the-horizon", "Teardrops", "Bring Me The Horizon", "E minor", 140, 3, "EmP2", "REP80", "DROP_C_POWER", "Em G D A"],
  ["emergency-contact-pierce-the-veil", "Emergency Contact", "Pierce the Veil", "D minor", 160, 4, "DmP2", "REP88", "DROP_C_SHARP_POWER", "Am F C G"],
  ["texas-is-forever-pierce-the-veil", "Texas Is Forever", "Pierce the Veil", "E minor", 170, 4, "EmP2", "REP88", "DROP_C_SHARP_POWER", "Em G D A"],
  ["i-dont-love-you-my-chemical-romance", "I Don't Love You", "My Chemical Romance", "G major", 88, 2, "G1", "REP80", "STD_OPEN", "G D Em C"],
  ["thank-you-for-the-venom-my-chemical-romance", "Thank You for the Venom", "My Chemical Romance", "E minor", 160, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["the-phoenix-fall-out-boy", "The Phoenix", "Fall Out Boy", "E minor", 140, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["uma-thurman-fall-out-boy", "Uma Thurman", "Fall Out Boy", "D minor", 140, 3, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["emergency-paramore", "Emergency", "Paramore", "E minor", 160, 3, "EmP2", "REP80", "STD_POWER", "Em G D A"],
  ["decode-paramore", "Decode", "Paramore", "E minor", 100, 2, "Em2", "REP80", "STD_MIX", "Em C G D"],
  ["saturday-night-special-lynyrd-skynyrd", "Saturday Night Special", "Lynyrd Skynyrd", "G major", 110, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["gimme-back-my-bullets-lynyrd-skynyrd", "Gimme Back My Bullets", "Lynyrd Skynyrd", "D major", 125, 3, "D2", "REP80", "STD_MIX", "D A G Em"],
  ["jessica-the-allman-brothers-band", "Jessica", "The Allman Brothers Band", "A major", 140, 4, "A2", "REP80", "STD_MIX", "A D E A"],
  ["statesboro-blues-the-allman-brothers-band", "Statesboro Blues", "The Allman Brothers Band", "E major", 130, 3, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["have-you-ever-seen-the-rain-creedence-clearwater-revival", "Have You Ever Seen the Rain?", "Creedence Clearwater Revival", "C major", 116, 2, "C1", "REP80", "STD_OPEN", "C G Am F"],
  ["born-on-the-bayou-creedence-clearwater-revival", "Born on the Bayou", "Creedence Clearwater Revival", "E minor", 120, 2, "Em1", "REP80", "STD_MIX", "Em G D A"],
  ["break-on-through-to-the-other-side-the-doors", "Break On Through (To the Other Side)", "The Doors", "E minor", 130, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["roadhouse-blues-the-doors", "Roadhouse Blues", "The Doors", "E major", 130, 2, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["who-are-you-the-who", "Who Are You", "The Who", "E minor", 140, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["i-can-see-for-miles-the-who", "I Can See for Miles", "The Who", "A major", 130, 3, "A2", "REP80", "STD_MIX", "A D E A"],
  ["gimme-shelter-the-rolling-stones", "Gimme Shelter", "The Rolling Stones", "G major", 116, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["sympathy-for-the-devil-the-rolling-stones", "Sympathy for the Devil", "The Rolling Stones", "E minor", 115, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["come-together-the-beatles", "Come Together", "The Beatles", "D minor", 82, 2, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["while-my-guitar-gently-weeps-the-beatles", "While My Guitar Gently Weeps", "The Beatles", "E minor", 116, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["lola-the-kinks", "Lola", "The Kinks", "E major", 120, 2, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["sunny-afternoon-the-kinks", "Sunny Afternoon", "The Kinks", "A minor", 120, 2, "Am1", "REP80", "STD_MIX", "Am F C G"],
  ["strange-brew-cream", "Strange Brew", "Cream", "G major", 100, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["i-feel-free-cream", "I Feel Free", "Cream", "G major", 130, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["all-along-the-watchtower-jimi-hendrix", "All Along the Watchtower", "Jimi Hendrix", "D minor", 118, 3, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["hey-joe-jimi-hendrix", "Hey Joe", "Jimi Hendrix", "E major", 82, 2, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["no-reason-sum-41", "No Reason", "Sum 41", "D major", 160, 3, "D2", "REP80", "STD_MIX", "D A G Em"],
  ["screaming-bloody-murder-sum-41", "Screaming Bloody Murder", "Sum 41", "E minor", 170, 4, "EmP2", "REP88", "STD_POWER", "Em G D A"],
  ["id-do-anything-simple-plan", "I'd Do Anything", "Simple Plan", "D major", 180, 3, "D1", "REP80", "STD_MIX", "D A G Em"],
  ["untitled-how-could-this-happen-to-me-simple-plan", "Untitled (How Could This Happen to Me?)", "Simple Plan", "G major", 82, 2, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["i-just-wanna-live-good-charlotte", "I Just Wanna Live", "Good Charlotte", "E minor", 130, 3, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["like-its-her-birthday-good-charlotte", "Like It's Her Birthday", "Good Charlotte", "D major", 150, 3, "D2", "REP80", "STD_MIX", "D A G Em"],
  ["sticks-and-stones-new-found-glory", "Sticks and Stones", "New Found Glory", "D major", 170, 3, "D1", "REP80", "STD_MIX", "D A G Em"],
  ["understatement-new-found-glory", "Understatement", "New Found Glory", "E major", 150, 3, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["gives-you-hell-the-all-american-rejects", "Gives You Hell", "The All-American Rejects", "G major", 130, 3, "G2", "REP80", "STD_MIX", "G D Em C"],
  ["swing-swing-the-all-american-rejects", "Swing, Swing", "The All-American Rejects", "D major", 150, 3, "D2", "REP80", "STD_MIX", "D A G Em"],
  ["nine-in-the-afternoon-panic-at-the-disco", "Nine in the Afternoon", "Panic! At The Disco", "C major", 130, 2, "C1", "REP80", "STD_OPEN", "C G Am F"],
  ["death-of-a-bachelor-panic-at-the-disco", "Death of a Bachelor", "Panic! At The Disco", "D minor", 140, 3, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["stressed-out-twenty-one-pilots", "Stressed Out", "Twenty One Pilots", "E minor", 85, 2, "Em2", "REP80", "STD_MIX", "Em G D A"],
  ["ride-twenty-one-pilots", "Ride", "Twenty One Pilots", "D minor", 90, 2, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["radioactive-imagine-dragons", "Radioactive", "Imagine Dragons", "D minor", 137, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"],
  ["demons-imagine-dragons", "Demons", "Imagine Dragons", "D minor", 90, 2, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["when-you-were-young-the-killers", "When You Were Young", "The Killers", "D major", 130, 3, "D2", "REP80", "STD_MIX", "D A G Em"],
  ["all-these-things-that-ive-done-the-killers", "All These Things That I've Done", "The Killers", "E major", 120, 3, "E1", "REP80", "STD_MIX", "E A B7 E"],
  ["the-dark-of-the-matinee-franz-ferdinand", "The Dark of the Matinée", "Franz Ferdinand", "D minor", 130, 3, "Dm2", "REP80", "STD_MIX", "Am F C G"],
  ["ulysses-franz-ferdinand", "Ulysses", "Franz Ferdinand", "D minor", 155, 3, "DmP2", "REP80", "STD_POWER", "Am F C G"]
];

const HARD_POWER = {
  1: 'A slow, simple riff with power chords and space.',
  2: 'A steady rock riff with tight power chords.',
  3: 'A fast, driving riff with strict timing.',
  4: 'Very fast power chords with sharp changes and stamina.'
};
const HARD_OPEN = {
  1: 'A slow, gentle song with open chords and space.',
  2: 'A steady acoustic strum with clean chord changes.',
  3: 'A quicker strum with barre chords and tight changes.',
  4: 'A fast, demanding strum with big chord leaps.'
};
const LEARN_OPEN = {
  1: 'Start with the first two chords. Strum slowly and let each chord ring.',
  2: 'Loop the verse chords slowly. Keep the strum even.',
  3: 'Loop the main changes at half speed before adding the chorus.',
  4: 'Start very slowly and keep the chord changes clean.'
};
const LEARN_POWER = {
  1: 'Loop the first two power chords slowly. Keep each strum short.',
  2: 'Loop the verse power chords slowly. Keep the chugs short.',
  3: 'Start at half speed. Loop the verse riff before the chorus.',
  4: 'Start very slowly. Loop the first two power chords before adding more.'
};

export const EXPANSION28_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION28_PATTERNS[pattern];
  if (!p) throw new Error(`Unknown pattern in ${id}: ${pattern}`);
  const mainProg = `${p.v} | ${p.p} | ${p.c} | ${p.v}`;
  const power = p.i.trim().split(/\s+/).every((token) => token.endsWith('5'));
  return [
    id, title, artist, 'standard', level, mainProg, easy, bpm,
    (power ? HARD_POWER : HARD_OPEN)[level],
    (power ? LEARN_POWER : LEARN_OPEN)[level],
    { key, pattern, repeat, note }
  ];
});

export const EXPANSION28_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
