// Nicky's "All Rock" playlist, in library order. Used as the priority list
// for the Songs tab. No lyrics or tabs here: just titles and band names.

const RAW = `Father of Mine — Everclear
Getaway Car — Audioslave
Exploder — Audioslave
Show Me How to Live — Audioslave
Like a Stone — Audioslave
Gasoline — Audioslave
Mudshovel — Staind
Shadow on the Sun — Audioslave
If Darkness Had a Son — Metallica
Screaming Suicide — Metallica
72 Seasons — Metallica
One (Remastered) — Metallica
Duality — Slipknot
The Unforgiven II — Metallica
Atlas, Rise! — Metallica
Hardwired — Metallica
The Four Horsemen - Remastered — Metallica
Ride The Lightning - Remastered — Metallica
King Nothing (Remastered) — Metallica
St. Anger — Metallica
Faithful — Pearl Jam
I Am Mine — Pearl Jam
Lux Æterna — Metallica
Fuel — Metallica
Voodoo — Godsmack
Master Of Puppets (Remastered) — Metallica
Porch — Pearl Jam
All My Life — Foo Fighters
You Know You're Right — Nirvana
Bullet With Butterfly Wings — The Smashing Pumpkins
Spoonman — Soundgarden
Know Your Enemy — Rage Against The Machine
Monkey Wrench — Foo Fighters
Self Esteem — The Offspring
Learn to Fly — Foo Fighters
Rape Me — Nirvana
Gone Away - 1997 — The Offspring
Moth Into Flame — Metallica
...And Justice for All (Remastered) — Metallica
Blackened (Remastered) — Metallica
For Whom The Bell Tolls - Remastered — Metallica
Nothing Else Matters (Remastered) — Metallica
The Unforgiven III — Metallica
The Day That Never Comes — Metallica
Hail, Hail — Pearl Jam
Black — Pearl Jam
Aerials — System Of A Down
Enter Sandman (Remastered) — Metallica
Not for You — Pearl Jam
Spin the Black Circle — Pearl Jam
Chop Suey! — System Of A Down
Tear Away — Drowning Pool
Hypnotize — Audioslave
My Own Prison - Radio Edit — Creed
Nutshell — Alice In Chains
I Stay Away — Alice In Chains
Them Bones (2022 Remaster) — Alice In Chains
Man in the Box — Alice In Chains
Black Hole Sun — Soundgarden
Fade — Staind
It's Been Awhile — Staind
Bring Em Back Alive — Audioslave
Hunger Strike — Temple Of The Dog
Alive — Pearl Jam
Oceans — Pearl Jam
Garden — Pearl Jam
Deep — Pearl Jam
Release — Pearl Jam
Sad But True (Remastered) — Metallica
Holier Than Thou (Remastered) — Metallica
Wherever I May Roam (Remastered) — Metallica
Don't Tread on Me (Remastered) — Metallica
Through The Never — Metallica
Of Wolf and Man (Remastered) — Metallica
The God That Failed (Remastered) — Metallica
My Friend of Misery (Remastered) — Metallica
Scared Of Fear — Pearl Jam
Dark Matter — Pearl Jam
Won't Tell — Pearl Jam
Upper Hand — Pearl Jam
Waiting For Stevie — Pearl Jam
Got To Give — Pearl Jam
Setting Sun — Pearl Jam
Wreckage — Pearl Jam
Would? (2022 Remaster) — Alice In Chains
Last Exit — Pearl Jam
Tremor Christ — Pearl Jam
Nothingman — Pearl Jam
Whipping — Pearl Jam
Pry, To — Pearl Jam
Corduroy — Pearl Jam
Bugs — Pearl Jam
Satan's Bed — Pearl Jam
Better Man — Pearl Jam
Aya Davanita — Pearl Jam
Stupidmop — Pearl Jam
Indifference - Remastered — Pearl Jam
Break Stuff — Limp Bizkit
Before I Forget — Slipknot
Got the Life — Korn
Sweet Dreams (Are Made Of This) — Marilyn Manson
Superunknown — Soundgarden
On A Plain — Nirvana
The Red — Chevelle
Send the Pain Below — Chevelle
Cyanide — Metallica
Seek & Destroy (Remastered) — Metallica
I Hate Everything About You — Three Days Grace
Infallible — Pearl Jam
Even Flow — Pearl Jam
Bulls On Parade — Rage Against The Machine
I Stand Alone — Godsmack
Minerva — Deftones
About A Girl — Nirvana
Killing In the Name — Rage Against The Machine
Immortality — Pearl Jam
Rollin' (Air Raid Vehicle) — Limp Bizkit
Heart-Shaped Box — Nirvana
Come As You Are — Nirvana
Smells Like Teen Spirit — Nirvana
Nookie — Limp Bizkit
Yellow Ledbetter — Pearl Jam
Crown of Thorns - 10th Anniversary Show - MGM Grand - Las Vegas, NV 10/22/2000 — Pearl Jam
Just Breathe — Pearl Jam
Unthought Known — Pearl Jam
Quick Escape — Pearl Jam
Why Go — Pearl Jam
Fall Into Sleep — Mudvayne
World so Cold — Three Days Grace
Falling Away from Me — Korn
Outshined - Remastered 2016 — Soundgarden
Land of Confusion — Disturbed
Giving In — Adema
Blue Monday — Orgy
Semi-Charmed Life — Third Eye Blind
The Laugh Track — Ice Nine Kills
A Work of Art — Ice Nine Kills
The American Nightmare — Ice Nine Kills
Stabbing In The Dark — Ice Nine Kills
A Grave Mistake — Ice Nine Kills
Thank God It's Friday — Ice Nine Kills
Your Number's Up — Ice Nine Kills
Seven Nation Army — The White Stripes
Crown Of Thorns — Mother Love Bone
Plush — Stone Temple Pilots
Forty Six & 2 — TOOL
Check My Brain — Alice In Chains
Gone Away — Five Finger Death Punch
Angry Chair (2022 Remaster) — Alice In Chains
Click Click Boom - 2021 Version — Saliva
Sad — Pearl Jam
I Got Id — Pearl Jam
The Diary of Jane - Single Version — Breaking Benjamin
Scream — Chris Cornell
Second Chance — Shinedown
Sober — TOOL
House of the Rising Sun — Five Finger Death Punch
Fuckin' Up - Live — Pearl Jam
7 Words — Deftones
State of Love and Trust — Pearl Jam
Keep Away — Godsmack
Nothing Else Matters - Remastered 2021 — Metallica
Wherever I May Roam — Metallica
Through the Never (Remastered) — Metallica
Corduroy - Alternate Take — Pearl Jam
IT Is The End — Ice Nine Kills
Down In A Hole (2022 Remaster) — Alice In Chains
In the End — Linkin Park
In Bloom — Nirvana
Breed — Nirvana
Until The End — Breaking Benjamin
Fell On Black Days — Soundgarden
Creep - 2017 Remaster — Stone Temple Pilots
So Cold - Remix — Breaking Benjamin
Lithium — Nirvana
Take A Look Around — Limp Bizkit
All Apologies — Nirvana
Where Did You Sleep Last Night - Live — Nirvana
Re-Arranged — Limp Bizkit
My Way — Limp Bizkit
Last Resort — Papa Roach
A Little Bit Off — Five Finger Death Punch
Bad Company — Five Finger Death Punch
About A Girl - Live — Nirvana
Come As You Are - Live — Nirvana
Jesus Doesn't Want Me For A Sunbeam - Live — Nirvana
The Man Who Sold The World - Live — Nirvana
Pennyroyal Tea - Live — Nirvana
Dumb - Live — Nirvana
Polly - Live — Nirvana
On A Plain - Live — Nirvana
Something In The Way - Live — Nirvana
Plateau - Live — Nirvana
Oh Me - Live — Nirvana
Lake Of Fire - Live — Nirvana
All Apologies - Live — Nirvana
Jeremy — Pearl Jam
Freak On a Leash — Korn
Blind — Korn
Bombtrack — Rage Against The Machine
Sleep Now In the Fire — Rage Against The Machine
Change (In the House of Flies) — Deftones
Got Me Wrong - Live — Alice In Chains
No Excuses — Alice In Chains
Once — Pearl Jam
Renegades Of Funk — Rage Against The Machine
How I Could Just Kill a Man — Rage Against The Machine
Guerrilla Radio — Rage Against The Machine
Rotten Apple — Alice In Chains
Spit It Out — Slipknot
Wait and Bleed — Slipknot
(sic) — Slipknot
Rooster (2022 Remaster) — Alice In Chains
My Own Summer (Shove It) — Deftones
Be Quiet and Drive (Far Away) — Deftones
Microphone Fiend — Rage Against The Machine
American Idiot — Green Day
Jesus of Suburbia — Green Day
Are We the Waiting / St. Jimmy — Green Day
Give Me Novacaine / She's a Rebel — Green Day
Extraordinary Girl / Letterbomb — Green Day
Wake Me up When September Ends — Green Day
Homecoming — Green Day
Too Much Too Soon — Green Day
Shoplifter — Green Day
Governator — Green Day
Holiday — Green Day
Are We the Waiting — Green Day
St. Jimmy — Green Day
Give Me Novacaine — Green Day
She's a Rebel — Green Day
Extraordinary Girl — Green Day
Letterbomb — Green Day
Whatsername — Green Day
Brain Stew — Green Day
Burnout — Green Day
Having a Blast — Green Day
Chump — Green Day
Longview — Green Day
Welcome to Paradise — Green Day
Pulling Teeth — Green Day
Basket Case — Green Day
She — Green Day
Sassafras Roots — Green Day
Coming Clean — Green Day
Emenius Sleepus — Green Day
In the End — Green Day
F.O.D. — Green Day
All by Myself — Green Day
Know Your Enemy — Green Day
One Eyed Bastard — Green Day
21 Guns — Green Day
Minority — Green Day
Bobby Sox — Green Day
Hitchin' a Ride — Green Day
Good Riddance (Time of Your Life) — Green Day
Dig — Mudvayne
People of the Sun — Rage Against The Machine
Vietnow — Rage Against The Machine
Bullet In The Head — Rage Against The Machine
Take The Power Back — Rage Against The Machine
Testify — Rage Against The Machine
Happy? — Mudvayne
Interstate Love Song - 2019 Remaster — Stone Temple Pilots
Fight Fire With Fire (Remastered) — Metallica
Fade To Black (Remastered) — Metallica
The Call Of Ktulu (Remastered) — Metallica
Creeping Death (Remastered) — Metallica
The Unforgiven (Remastered) — Metallica
When I Come Around — Green Day
Holiday / Boulevard of Broken Dreams — Green Day
Can't Stop — Red Hot Chili Peppers
Californication — Red Hot Chili Peppers
Thunderstruck — AC/DC
Highway to Hell — AC/DC
Back In Black — AC/DC
You Shook Me All Night Long — AC/DC
T.N.T. — AC/DC
Shoot to Thrill — AC/DC
It's a Long Way to the Top (If You Wanna Rock 'N' Roll) — AC/DC
Let There Be Rock — AC/DC
Dream On — Aerosmith
Walk This Way — Aerosmith
Dude (Looks Like A Lady) — Aerosmith
Crazy Train — Ozzy Osbourne
No More Tears — Ozzy Osbourne
Paranoid - 2012 - Remaster — Black Sabbath
Stairway to Heaven - Remaster — Led Zeppelin
Kashmir - Remaster — Led Zeppelin
Under the Bridge — Red Hot Chili Peppers
Sweet Home Alabama — Lynyrd Skynyrd
The Beautiful People — Marilyn Manson
The Fight Song — Marilyn Manson
Island In The Sun — Weezer
Mr. Blue Sky — Weezer
Free Bird — Lynyrd Skynyrd
Lonely Day — System Of A Down
Toxicity — System Of A Down
B.Y.O.B. — System Of A Down
Sugar — System Of A Down
I-E-A-I-A-I-O — System Of A Down
Hypnotize — System Of A Down
ATWA — System Of A Down
Buddy Holly — Weezer
Everlong — Foo Fighters
My Hero — Foo Fighters
Wonderwall - Remastered — Oasis
Don't Look Back In Anger - Remastered — Oasis
Champagne Supernova - Remastered — Oasis
Song 2 - 2012 Remaster — Blur
Hey You — Disturbed
Down with the Sickness — Disturbed
Stricken — Disturbed`;

export function normalizeName(value) {
  return String(value || '')
    .replace(/Æ/g, 'AE')
    .replace(/æ/g, 'ae')
    .replace(/Ø/g, 'O')
    .replace(/ø/g, 'o')
    .replace(/&/g, ' and ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function baseTitle(title) {
  let raw = String(title || '');
  // Strip only trailing version notes. A word like "Live" inside a real title stays.
  raw = raw.replace(/\s*\([^()]*(?:remaster|live|radio edit|single version|version|remastered|2012|2016|2017|2019|2021|2022|1997)[^()]*\)\s*$/i, ' ');
  raw = raw.replace(/\s*[-–—]\s+.*$/, ' ');
  return normalizeName(raw);
}

export function artistKey(artist) {
  return normalizeName(artist).replace(/^the /, '');
}

export function songKey(artist, title) {
  return `${artistKey(artist)}|${baseTitle(title)}`;
}

export const PLAYLIST = RAW.split('\n').map((line) => line.trim()).filter(Boolean).map((line, index) => {
  const cut = line.lastIndexOf(' — ');
  const title = cut >= 0 ? line.slice(0, cut).trim() : line;
  const artist = cut >= 0 ? line.slice(cut + 3).trim() : '';
  return { title, artist, index, key: songKey(artist, title) };
});
