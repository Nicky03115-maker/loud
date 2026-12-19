// Catalog definitions for the 100 songs added in the ninety-first library
// expansion (song batch 89). Spread across five lanes: Grunge
// (20 songs, 10 bands); new wave and 1980s synth rock (20 songs, 10 bands);
// folk punk and acoustic punk (20 songs, 10 bands); jam band and
// improvisational rock (20 songs, 10 bands); and Vietnamese rock
// (20 songs, 10 bands). All 50 bands are new to the library.
// Every song was checked against the full library by artist and title before
// it was added. Song pages are normal library entries. Chords only. No lyrics
// or words. All songs use standard-tuning shapes so they work on an acoustic
// guitar. Every chord is already in the chord library with an Easy fingering.
// Every chart has 11 sections.

import { EXPANSION83_PATTERNS } from './song-expansion83-defs.js';

// Grunge. Heavy riffs, open chords and raw, steady changes.
const GRU_PATTERNS = {
  GRU_EM: EXPANSION83_PATTERNS.JP_EM,
  GRU_AM: EXPANSION83_PATTERNS.JP_AM,
  GRU_G: EXPANSION83_PATTERNS.JP_G,
  GRU_D: EXPANSION83_PATTERNS.NWV_D,
  GRU_DM: EXPANSION83_PATTERNS.JP_ALT2,
  GRU_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  GRU_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  GRU_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  GRU_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// New wave and 1980s synth rock. Bright open chords with a steady pulse.
const SYN_PATTERNS = {
  SYN_EM: EXPANSION83_PATTERNS.JP_EM,
  SYN_AM: EXPANSION83_PATTERNS.JP_AM,
  SYN_G: EXPANSION83_PATTERNS.JP_G,
  SYN_D: EXPANSION83_PATTERNS.NWV_D,
  SYN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  SYN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  SYN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  SYN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

// Folk punk and acoustic punk. Fast open strums and plain, strong changes.
const FKP_PATTERNS = {
  FKP_EM: EXPANSION83_PATTERNS.JP_EM,
  FKP_AM: EXPANSION83_PATTERNS.JP_AM,
  FKP_G: EXPANSION83_PATTERNS.JP_G,
  FKP_D: EXPANSION83_PATTERNS.NWV_D,
  FKP_DM: EXPANSION83_PATTERNS.JP_ALT2
};

// Jam band and improvisational rock. Open chords with room to loop and solo.
const JAM_PATTERNS = {
  JAM_EM: EXPANSION83_PATTERNS.JP_EM,
  JAM_AM: EXPANSION83_PATTERNS.JP_AM,
  JAM_G: EXPANSION83_PATTERNS.JP_G,
  JAM_D: EXPANSION83_PATTERNS.NWV_D,
  JAM_DM: EXPANSION83_PATTERNS.JP_ALT2
};

// Vietnamese rock. Big open chords, ringing riffs and full power chords.
const VN_PATTERNS = {
  VN_EM: EXPANSION83_PATTERNS.JP_EM,
  VN_AM: EXPANSION83_PATTERNS.JP_AM,
  VN_G: EXPANSION83_PATTERNS.JP_G,
  VN_D: EXPANSION83_PATTERNS.NWV_D,
  VN_DM: EXPANSION83_PATTERNS.JP_ALT2,
  VN_POWER_EM: EXPANSION83_PATTERNS.JP_POWER_EM,
  VN_POWER_DM: EXPANSION83_PATTERNS.JP_POWER_D,
  VN_POWER_D: EXPANSION83_PATTERNS.JP_POWER_D,
  VN_POWER_AM: EXPANSION83_PATTERNS.JP_POWER_AM
};

export const EXPANSION91_PATTERNS = {
  ...GRU_PATTERNS,
  ...SYN_PATTERNS,
  ...FKP_PATTERNS,
  ...JAM_PATTERNS,
  ...VN_PATTERNS
};

// [id, title, artist, key, bpm, level, chart pattern, repeat pattern, tuning note, easy chords]
const ROWS = [
  // Grunge
  ['1000-smiling-knuckles-skin-yard', '1000 Smiling Knuckles', 'Skin Yard', 'E minor', 148, 4, 'GRU_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['burn-a-hole-skin-yard', 'Burn a Hole', 'Skin Yard', 'D major', 152, 4, 'GRU_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['machine-action-gruntruck', 'Machine Action', 'Gruntruck', 'E minor', 156, 4, 'GRU_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['above-me-gruntruck', 'Above Me', 'Gruntruck', 'D minor', 138, 3, 'GRU_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['between-the-eyes-love-battery', 'Between the Eyes', 'Love Battery', 'G major', 132, 3, 'GRU_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['out-of-focus-love-battery', 'Out of Focus', 'Love Battery', 'D major', 128, 3, 'GRU_D', 'REP88', 'STD_MIX', 'D A G'],
  ['when-3-is-2-hammerbox', 'When 3 Is 2', 'Hammerbox', 'A minor', 142, 3, 'GRU_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['bred-hammerbox', 'Bred', 'Hammerbox', 'E minor', 150, 4, 'GRU_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['one-out-of-four-seaweed', 'One Out of Four', 'Seaweed', 'D major', 146, 3, 'GRU_D', 'REP88', 'STD_MIX', 'D A G'],
  ['recall-seaweed', 'Recall', 'Seaweed', 'G major', 138, 3, 'GRU_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['my-only-fan-malfunkshun', 'My Only Fan', 'Malfunkshun', 'E minor', 126, 3, 'GRU_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['jezebel-woman-malfunkshun', 'Jezebel Woman', 'Malfunkshun', 'A minor', 132, 3, 'GRU_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['jessie-paw', 'Jessie', 'Paw', 'E minor', 144, 3, 'GRU_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['sleeping-bag-paw', 'Sleeping Bag', 'Paw', 'D major', 148, 4, 'GRU_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['stuck-on-you-failure', 'Stuck on You', 'Failure', 'D minor', 140, 4, 'GRU_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['the-nurse-who-loved-me-failure', 'The Nurse Who Loved Me', 'Failure', 'A minor', 96, 2, 'GRU_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['buttercup-brad', 'Buttercup', 'Brad', 'G major', 118, 2, 'GRU_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['20th-century-brad', '20th Century', 'Brad', 'D major', 124, 3, 'GRU_D', 'REP88', 'STD_MIX', 'D A G'],
  ['blue-flame-ford-truly', 'Blue Flame Ford', 'Truly', 'E minor', 130, 3, 'GRU_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['leslie-s-coughing-up-blood-truly', "Leslie's Coughing Up Blood", 'Truly', 'A minor', 122, 3, 'GRU_AM', 'REP88', 'STD_MIX', 'Am F C G'],

  // New wave and 1980s synth rock
  ['dead-man-s-party-oingo-boingo', "Dead Man's Party", 'Oingo Boingo', 'E minor', 152, 4, 'SYN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['weird-science-oingo-boingo', 'Weird Science', 'Oingo Boingo', 'D major', 160, 4, 'SYN_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['the-safety-dance-men-without-hats', 'The Safety Dance', 'Men Without Hats', 'G major', 126, 2, 'SYN_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['pop-goes-the-world-men-without-hats', 'Pop Goes the World', 'Men Without Hats', 'D major', 132, 2, 'SYN_D', 'REP88', 'STD_MIX', 'D A G'],
  ['always-something-there-to-remind-me-naked-eyes', 'Always Something There to Remind Me', 'Naked Eyes', 'A minor', 116, 2, 'SYN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['promises-promises-naked-eyes', 'Promises, Promises', 'Naked Eyes', 'G major', 120, 2, 'SYN_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['she-blinded-me-with-science-thomas-dolby', 'She Blinded Me with Science', 'Thomas Dolby', 'E minor', 136, 3, 'SYN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['hyperactive-thomas-dolby', 'Hyperactive!', 'Thomas Dolby', 'D major', 142, 3, 'SYN_D', 'REP88', 'STD_MIX', 'D A G'],
  ['everybody-have-fun-tonight-wang-chung', 'Everybody Have Fun Tonight', 'Wang Chung', 'G major', 140, 3, 'SYN_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['dance-hall-days-wang-chung', 'Dance Hall Days', 'Wang Chung', 'A minor', 124, 2, 'SYN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['words-missing-persons', 'Words', 'Missing Persons', 'E minor', 148, 3, 'SYN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['destination-unknown-missing-persons', 'Destination Unknown', 'Missing Persons', 'D minor', 154, 3, 'SYN_DM', 'REP88', 'STD_MIX', 'Dm F C G'],
  ['obsession-animotion', 'Obsession', 'Animotion', 'A minor', 138, 3, 'SYN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['i-engineer-animotion', 'I Engineer', 'Animotion', 'E minor', 144, 3, 'SYN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['one-thing-leads-to-another-the-fixx', 'One Thing Leads to Another', 'The Fixx', 'D major', 130, 3, 'SYN_D', 'REP88', 'STD_MIX', 'D A G'],
  ['saved-by-zero-the-fixx', 'Saved by Zero', 'The Fixx', 'G major', 124, 2, 'SYN_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['big-in-japan-alphaville', 'Big in Japan', 'Alphaville', 'A minor', 122, 2, 'SYN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['sounds-like-a-melody-alphaville', 'Sounds Like a Melody', 'Alphaville', 'E minor', 118, 2, 'SYN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['take-my-breath-away-berlin', 'Take My Breath Away', 'Berlin', 'D minor', 96, 2, 'SYN_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['no-more-words-berlin', 'No More Words', 'Berlin', 'G major', 134, 3, 'SYN_G', 'REP88', 'STD_MIX', 'G D Em C'],

  // Folk punk and acoustic punk
  ['the-slowest-drink-at-the-saddest-bar-on-the-snowiest-day-in-the-greatest-city-the-lawrence-arms', 'The Slowest Drink at the Saddest Bar on the Snowiest Day in the Greatest City', 'The Lawrence Arms', 'G major', 162, 4, 'FKP_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['are-you-there-margaret-it-s-me-god-the-lawrence-arms', "Are You There Margaret? It's Me, God", 'The Lawrence Arms', 'D major', 168, 4, 'FKP_D', 'REP88', 'STD_MIX', 'D A G'],
  ['oh-susquehanna-defiance-ohio', 'Oh, Susquehanna!', 'Defiance, Ohio', 'G major', 152, 3, 'FKP_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['condition-11-11-defiance-ohio', 'Condition 11:11', 'Defiance, Ohio', 'E minor', 146, 3, 'FKP_EM', 'REP88', 'STD_OPEN', 'Em C G D'],
  ['witches-blackbird-raum', 'Witches', 'Blackbird Raum', 'A minor', 138, 3, 'FKP_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['honey-in-the-hair-blackbird-raum', 'Honey in the Hair', 'Blackbird Raum', 'D minor', 132, 3, 'FKP_DM', 'REP88', 'STD_OPEN', 'Dm F C G'],
  ['free-pizza-for-life-ghost-mice', 'Free Pizza for Life', 'Ghost Mice', 'G major', 156, 3, 'FKP_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['critical-hit-ghost-mice', 'Critical Hit', 'Ghost Mice', 'D major', 150, 3, 'FKP_D', 'REP88', 'STD_MIX', 'D A G'],
  ['we-are-all-compost-in-training-pat-the-bunny', 'We Are All Compost in Training', 'Pat the Bunny', 'E minor', 142, 3, 'FKP_EM', 'REP88', 'STD_OPEN', 'Em C G D'],
  ['i-m-not-a-good-person-pat-the-bunny', "I'm Not a Good Person", 'Pat the Bunny', 'D major', 136, 3, 'FKP_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['the-boat-chuck-ragan', 'The Boat', 'Chuck Ragan', 'G major', 112, 2, 'FKP_G', 'REP80', 'STD_OPEN', 'G D Em C'],
  ['for-broken-ears-chuck-ragan', 'For Broken Ears', 'Chuck Ragan', 'E minor', 118, 2, 'FKP_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['avoiding-catatonic-surrender-tim-barry', 'Avoiding Catatonic Surrender', 'Tim Barry', 'D major', 128, 3, 'FKP_D', 'REP88', 'STD_MIX', 'D A G'],
  ['dog-bumped-tim-barry', 'Dog Bumped', 'Tim Barry', 'G major', 134, 3, 'FKP_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['this-is-what-i-want-this-bike-is-a-pipe-bomb', 'This Is What I Want', 'This Bike Is a Pipe Bomb', 'G major', 158, 3, 'FKP_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['jack-johnson-this-bike-is-a-pipe-bomb', 'Jack Johnson', 'This Bike Is a Pipe Bomb', 'D major', 164, 4, 'FKP_D', 'REP88', 'STD_MIX', 'D A G'],
  ['armchair-anarchism-not-half-bad', 'Armchair Anarchism', 'Not Half Bad', 'E minor', 154, 3, 'FKP_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['punk-rock-is-a-full-time-job-not-half-bad', 'Punk Rock Is a Full Time Job', 'Not Half Bad', 'A minor', 160, 4, 'FKP_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['this-year-the-mountain-goats', 'This Year', 'The Mountain Goats', 'G major', 144, 3, 'FKP_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['no-children-the-mountain-goats', 'No Children', 'The Mountain Goats', 'D major', 148, 3, 'FKP_D', 'REP88', 'STD_OPEN', 'D A G'],

  // Jam band and improvisational rock
  ['run-around-blues-traveler', 'Run-Around', 'Blues Traveler', 'E minor', 116, 3, 'JAM_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['hook-blues-traveler', 'Hook', 'Blues Traveler', 'G major', 120, 3, 'JAM_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['heart-of-steel-galactic', 'Heart of Steel', 'Galactic', 'A minor', 96, 3, 'JAM_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['carnivale-time-galactic', 'Carnivale Time', 'Galactic', 'G major', 104, 3, 'JAM_G', 'REP80', 'STD_MIX', 'G D Em C'],
  ['river-s-rising-leftover-salmon', "River's Rising", 'Leftover Salmon', 'D major', 126, 3, 'JAM_D', 'REP88', 'STD_OPEN', 'D A G'],
  ['cash-on-the-barrelhead-leftover-salmon', 'Cash on the Barrelhead', 'Leftover Salmon', 'G major', 138, 4, 'JAM_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['idle-time-yonder-mountain-string-band', 'Idle Time', 'Yonder Mountain String Band', 'G major', 132, 3, 'JAM_G', 'REP88', 'STD_OPEN', 'G D Em C'],
  ['40-miles-from-denver-yonder-mountain-string-band', '40 Miles from Denver', 'Yonder Mountain String Band', 'D major', 128, 3, 'JAM_D', 'REP88', 'STD_MIX', 'D A G'],
  ['taught-to-be-proud-tea-leaf-green', 'Taught to Be Proud', 'Tea Leaf Green', 'E minor', 124, 3, 'JAM_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['if-it-wasn-t-for-the-money-tea-leaf-green', "If It Wasn't for the Money", 'Tea Leaf Green', 'A minor', 118, 3, 'JAM_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['three-weeks-perpetual-groove', 'Three Weeks', 'Perpetual Groove', 'D minor', 92, 2, 'JAM_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['teakwood-betz-perpetual-groove', 'Teakwood Betz', 'Perpetual Groove', 'E minor', 98, 2, 'JAM_EM', 'REP80', 'STD_MIX', 'Em C G D'],
  ['moon-socket-sound-tribe-sector-9', 'Moon Socket', 'Sound Tribe Sector 9', 'A minor', 102, 2, 'JAM_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['kamuy-sound-tribe-sector-9', 'Kamuy', 'Sound Tribe Sector 9', 'D minor', 108, 3, 'JAM_DM', 'REP80', 'STD_MIX', 'Dm F C G'],
  ['world-is-spinning-the-disco-biscuits', 'World Is Spinning', 'The Disco Biscuits', 'G major', 122, 3, 'JAM_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['home-again-the-disco-biscuits', 'Home Again', 'The Disco Biscuits', 'E minor', 126, 3, 'JAM_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['hungersite-goose', 'Hungersite', 'Goose', 'D major', 112, 3, 'JAM_D', 'REP88', 'STD_MIX', 'D A G'],
  ['arcadia-goose', 'Arcadia', 'Goose', 'G major', 128, 4, 'JAM_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['fresh-air-quicksilver-messenger-service', 'Fresh Air', 'Quicksilver Messenger Service', 'A minor', 104, 2, 'JAM_AM', 'REP80', 'STD_MIX', 'Am F C G'],
  ['pride-of-man-quicksilver-messenger-service', 'Pride of Man', 'Quicksilver Messenger Service', 'E minor', 110, 3, 'JAM_EM', 'REP88', 'STD_MIX', 'Em C G D'],

  // Vietnamese rock
  ['tim-lai-microwave', 'Tìm Lại', 'Microwave', 'E minor', 156, 4, 'VN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['chi-la-giac-mo-microwave', 'Chỉ Là Giấc Mơ', 'Microwave', 'A minor', 142, 3, 'VN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['cuop-vo-ngu-cung', 'Cướp Vợ', 'Ngũ Cung', 'D minor', 148, 4, 'VN_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['nu-hon-tren-dinh-phanxipang-ngu-cung', 'Nụ Hôn Trên Đỉnh Phanxipăng', 'Ngũ Cung', 'E minor', 132, 3, 'VN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['canh-thu-cuoi-cung-thuy-trieu-do', 'Cánh Thư Cuối Cùng', 'Thủy Triều Đỏ', 'E minor', 138, 3, 'VN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['nang-moi-thuy-trieu-do', 'Nắng Mới', 'Thủy Triều Đỏ', 'D major', 144, 4, 'VN_POWER_D', 'REP88', 'STD_POWER', 'D A G'],
  ['dam-cuoi-chuot-gat-tan-day', 'Đám Cưới Chuột', 'Gạt Tàn Đầy', 'A minor', 152, 4, 'VN_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['pho-gat-tan-day', 'Phở', 'Gạt Tàn Đầy', 'G major', 146, 3, 'VN_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['vo-oi-anh-da-sai-roi-quai-vat-ty-hon', 'Vợ Ơi Anh Đã Sai Rồi', 'Quái Vật Tý Hon', 'G major', 138, 3, 'VN_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['duong-ve-quai-vat-ty-hon', 'Đường Về', 'Quái Vật Tý Hon', 'E minor', 128, 3, 'VN_EM', 'REP88', 'STD_MIX', 'Em C G D'],
  ['tai-sinh-unlimited', 'Tái Sinh', 'UnlimiteD', 'D minor', 160, 4, 'VN_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['mo-gio-unlimited', 'Mộ Gió', 'UnlimiteD', 'A minor', 150, 4, 'VN_POWER_AM', 'REP88', 'STD_POWER', 'Am F C G'],
  ['the-secret-black-infinity', 'The Secret', 'Black Infinity', 'D minor', 168, 4, 'VN_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['g-o-d-black-infinity', 'G.O.D', 'Black Infinity', 'E minor', 172, 4, 'VN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['may-khi-the-flob', 'Mấy Khi', 'The Flob', 'G major', 126, 3, 'VN_G', 'REP88', 'STD_MIX', 'G D Em C'],
  ['song-sai-the-flob', 'Sống Sai', 'The Flob', 'A minor', 134, 3, 'VN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['nam-quoc-su-ca-annam', 'Nam Quốc Sử Ca', 'AnNam', 'D minor', 162, 4, 'VN_POWER_DM', 'REP88', 'STD_POWER', 'Dm F C G'],
  ['tieng-trong-me-linh-annam', 'Tiếng Trống Mê Linh', 'AnNam', 'E minor', 156, 4, 'VN_POWER_EM', 'REP88', 'STD_POWER', 'Em C G D'],
  ['khoang-cach-the-cassette', 'Khoảng Cách', 'The Cassette', 'A minor', 140, 3, 'VN_AM', 'REP88', 'STD_MIX', 'Am F C G'],
  ['soan-the-cassette', 'Soạn', 'The Cassette', 'E minor', 146, 3, 'VN_EM', 'REP88', 'STD_MIX', 'Em C G D']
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

export const EXPANSION91_DEFS = ROWS.map(([id, title, artist, key, bpm, level, pattern, repeat, note, easy]) => {
  const p = EXPANSION91_PATTERNS[pattern];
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

export const EXPANSION91_KEYS = Object.fromEntries(
  ROWS.map((row) => [row[0], row[3]])
);
