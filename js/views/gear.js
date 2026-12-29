// My gear: a simple left-handed setup picture, plug-in steps, sound setup, guitar facts, care and an optional note.

import { DEFAULT_GEAR, store } from '../store.js';
import { detailTopbar, esc } from '../ui.js';
import { icon } from '../icons.js';
import { showToast } from '../toast.js';

function setupDiagram() {
  return `
    <svg class="mygear-svg" viewBox="0 0 360 444" role="img" aria-labelledby="gear-svg-title gear-svg-desc" xmlns="http://www.w3.org/2000/svg">
      <title id="gear-svg-title">Nicky's left-handed guitar setup</title>
      <desc id="gear-svg-desc">A blue left-handed Ashthorpe C86 cutaway acoustic-electric guitar with its EQ-7545 pickup panel, a cable to a Lekato mini amp with the volume low, and an iPhone for Tonebridge and YouTube backing tracks. The thick low E string is on the right side of this picture and the thin high e string is on the left.</desc>
      <defs>
        <linearGradient id="gear-guitar-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#56a1ff"/>
          <stop offset="0.5" stop-color="#246bd8"/>
          <stop offset="1" stop-color="#0d3d92"/>
        </linearGradient>
        <linearGradient id="gear-neck-blue" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#153765"/>
          <stop offset="1" stop-color="#0b2448"/>
        </linearGradient>
        <linearGradient id="gear-phone-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#213a68"/>
          <stop offset="1" stop-color="#0b1427"/>
        </linearGradient>
        <radialGradient id="gear-amp-speaker" cx="0.5" cy="0.45" r="0.65">
          <stop offset="0" stop-color="#2b3a52"/>
          <stop offset="0.75" stop-color="#111a28"/>
          <stop offset="1" stop-color="#080d15"/>
        </radialGradient>
      </defs>

      <!-- Phone -->
      <g class="gear-svg-phone">
        <rect x="238" y="40" width="58" height="108" rx="13" fill="#0d1420" stroke="#c7d5ea" stroke-width="2"/>
        <rect x="244" y="48" width="46" height="84" rx="8" fill="url(#gear-phone-screen)"/>
        <circle cx="267" cy="56" r="2" fill="#0b111c"/>
        <path d="M258 82v-20l14-3v19" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
        <circle cx="256" cy="82" r="3.4" fill="#ffb066"/>
        <circle cx="270" cy="78" r="3.4" fill="#ffb066"/>
        <rect x="250" y="92" width="34" height="3.2" rx="1.6" fill="#8fd0ff" opacity="0.8"/>
        <rect x="250" y="99" width="24" height="3.2" rx="1.6" fill="#ffffff" opacity="0.45"/>
        <rect x="250" y="108" width="17" height="3.2" rx="1.6" fill="#ffffff" opacity="0.3"/>
        <rect x="262" y="146" width="10" height="3" rx="1.5" fill="#c7d5ea"/>
        <text x="267" y="27" text-anchor="middle" fill="currentColor" font-family="Barlow, sans-serif" font-size="12.5" font-weight="700">iPhone (USB-C)</text>
        <text x="267" y="167" text-anchor="middle" fill="currentColor" font-family="Barlow, sans-serif" font-size="11" opacity="0.85">Tonebridge + YouTube</text>
      </g>

      <!-- Guitar: body with left-handed cutaway on the left, neck above -->
      <g class="gear-svg-guitar">
        <rect x="99" y="16" width="38" height="48" rx="9" fill="url(#gear-guitar-blue)" stroke="#09285c" stroke-width="2"/>
        <circle cx="94" cy="26" r="4" fill="#dbe8fb" stroke="#16447f" stroke-width="1.5"/>
        <circle cx="94" cy="38" r="4" fill="#dbe8fb" stroke="#16447f" stroke-width="1.5"/>
        <circle cx="94" cy="50" r="4" fill="#dbe8fb" stroke="#16447f" stroke-width="1.5"/>
        <circle cx="142" cy="26" r="4" fill="#dbe8fb" stroke="#16447f" stroke-width="1.5"/>
        <circle cx="142" cy="38" r="4" fill="#dbe8fb" stroke="#16447f" stroke-width="1.5"/>
        <circle cx="142" cy="50" r="4" fill="#dbe8fb" stroke="#16447f" stroke-width="1.5"/>
        <rect x="107" y="62" width="22" height="146" fill="url(#gear-neck-blue)" stroke="#09285c" stroke-width="1.5"/>
        <g stroke="rgba(255,255,255,0.22)" stroke-width="1">
          <line x1="107" y1="82" x2="129" y2="82"/>
          <line x1="107" y1="101" x2="129" y2="101"/>
          <line x1="107" y1="120" x2="129" y2="120"/>
          <line x1="107" y1="139" x2="129" y2="139"/>
          <line x1="107" y1="158" x2="129" y2="158"/>
          <line x1="107" y1="177" x2="129" y2="177"/>
        </g>
        <line x1="106" y1="205" x2="130" y2="205" stroke="#f0f5ff" stroke-width="3" stroke-linecap="round"/>
        <path d="M118 190 L138 190 C154 190 168 197 178 214 C195 249 198 289 189 323 C178 357 153 380 118 382 C83 380 58 357 48 323 C37 289 39 250 47 214 C49 206 50 203 52 200 C54 225 71 243 94 243 C113 243 126 228 127 203 L127 190 Z" fill="url(#gear-guitar-blue)" stroke="#09285c" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="118" cy="282" r="36" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
        <circle cx="118" cy="282" r="29" fill="#0a1730" stroke="#8fc1ff" stroke-width="2.5"/>
        <circle cx="118" cy="282" r="19" fill="#071022" opacity="0.85"/>

        <!-- Strings: thin high e on the left, thick low E on the right for left-handed playing. -->
        <g stroke-linecap="round">
          <line x1="109.4" y1="36" x2="109.4" y2="336" stroke="#eef6ff" stroke-width="0.8"/>
          <line x1="112.8" y1="36" x2="112.8" y2="336" stroke="#eef6ff" stroke-width="1.05"/>
          <line x1="116.2" y1="36" x2="116.2" y2="336" stroke="#eef6ff" stroke-width="1.35"/>
          <line x1="119.6" y1="36" x2="119.6" y2="336" stroke="#f5e8ca" stroke-width="1.7"/>
          <line x1="123" y1="36" x2="123" y2="336" stroke="#f5e8ca" stroke-width="2.1"/>
          <line x1="126.4" y1="36" x2="126.4" y2="336" stroke="#f5e8ca" stroke-width="2.6"/>
        </g>

        <rect x="88" y="334" width="60" height="14" rx="5" fill="#091d3e" stroke="#6ea8ff" stroke-width="1.5"/>
        <g fill="#dbe8fb">
          <circle cx="97" cy="341" r="1.7"/>
          <circle cx="105" cy="341" r="1.7"/>
          <circle cx="113" cy="341" r="1.7"/>
          <circle cx="123" cy="341" r="1.7"/>
          <circle cx="131" cy="341" r="1.7"/>
          <circle cx="139" cy="341" r="1.7"/>
        </g>

        <!-- EQ-7545 pickup panel: simple shapes only, no invented labels or numbers. -->
        <rect x="154" y="232" width="34" height="52" rx="6" fill="#0b1626" stroke="#ffb066" stroke-width="1.8"/>
        <circle cx="163" cy="243" r="4.6" fill="#253a58" stroke="#b8d7ff" stroke-width="1.3"/>
        <line x1="163" y1="240" x2="163" y2="243" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round"/>
        <g>
          <line x1="158" y1="257" x2="181" y2="257" stroke="#7f98b8" stroke-width="2" stroke-linecap="round"/>
          <line x1="158" y1="266" x2="181" y2="266" stroke="#7f98b8" stroke-width="2" stroke-linecap="round"/>
          <line x1="158" y1="275" x2="181" y2="275" stroke="#7f98b8" stroke-width="2" stroke-linecap="round"/>
          <rect x="166" y="254" width="5" height="6" rx="2" fill="#ffd447"/>
          <rect x="173" y="263" width="5" height="6" rx="2" fill="#ffd447"/>
          <rect x="162" y="272" width="5" height="6" rx="2" fill="#ffd447"/>
        </g>
        <circle cx="181" cy="242" r="2.4" fill="#55e08b"/>
        <line x1="188" y1="254" x2="198" y2="250" stroke="currentColor" stroke-width="1" opacity="0.55"/>
        <text x="200" y="241" fill="currentColor" font-family="Barlow, sans-serif" font-size="12" font-weight="700">EQ-7545</text>
        <text x="200" y="254" fill="currentColor" font-family="Barlow, sans-serif" font-size="10.5" opacity="0.85">pickup panel</text>

        <text x="105" y="408" text-anchor="middle" fill="currentColor" font-family="Barlow, sans-serif" font-size="12.5" font-weight="700">Ashthorpe C86</text>
        <text x="105" y="421" text-anchor="middle" fill="currentColor" font-family="Barlow, sans-serif" font-size="10.5" opacity="0.85">blue · left-handed</text>
      </g>

      <!-- Instrument cable from guitar to amp -->
      <g class="gear-svg-cable">
        <path d="M160 356 C176 392 190 412 218 412 C248 412 254 386 236 348" fill="none" stroke="#7a2508" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M160 356 C176 392 190 412 218 412 C248 412 254 386 236 348" fill="none" stroke="#ff7a2f" stroke-width="3.6" stroke-linecap="round"/>
        <rect x="153" y="349" width="15" height="10" rx="3" transform="rotate(30 160 354)" fill="#161b26" stroke="#ffb066" stroke-width="1.2"/>
        <rect x="230" y="333" width="15" height="10" rx="3" transform="rotate(28 238 339)" fill="#161b26" stroke="#ffb066" stroke-width="1.2"/>
      </g>

      <!-- Amp -->
      <g class="gear-svg-amp">
        <path d="M258 292 C258 280 284 280 284 292" fill="none" stroke="#7367d8" stroke-width="3" stroke-linecap="round"/>
        <rect x="222" y="292" width="112" height="82" rx="14" fill="#172233" stroke="#6e82b5" stroke-width="2"/>
        <circle cx="258" cy="335" r="27" fill="url(#gear-amp-speaker)" stroke="#8fa6cf" stroke-width="2"/>
        <circle cx="258" cy="335" r="18" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
        <circle cx="258" cy="335" r="9" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
        <rect x="212" y="334" width="11" height="16" rx="3" fill="#161b26" stroke="#ffb066" stroke-width="1.2"/>
        <circle cx="307" cy="325" r="11" fill="#263850" stroke="#ffb066" stroke-width="2"/>
        <line x1="307" y1="325" x2="301" y2="318" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>
        <circle cx="317" cy="353" r="3" fill="#55e08b"/>
        <text x="307" y="368" text-anchor="middle" fill="currentColor" font-family="Barlow, sans-serif" font-size="9.5" opacity="0.88">volume</text>
        <text x="278" y="398" text-anchor="middle" fill="currentColor" font-family="Barlow, sans-serif" font-size="12.5" font-weight="700">Lekato mini amp</text>
        <text x="278" y="411" text-anchor="middle" fill="currentColor" font-family="Barlow, sans-serif" font-size="10.5" opacity="0.85">volume low</text>
      </g>

      <!-- Numbered callouts -->
      <text x="207" y="432" fill="currentColor" font-family="Barlow, sans-serif" font-size="11.5" font-weight="700">Cable</text>
      <g font-family="Barlow, sans-serif" font-size="14" font-weight="800" text-anchor="middle">
        <g>
          <line x1="61" y1="203" x2="76" y2="225" stroke="currentColor" stroke-width="1" opacity="0.55"/>
          <circle cx="56" cy="193" r="12.5" fill="#ff6a1a" stroke="#ffffff" stroke-width="2"/>
          <text x="56" y="198" fill="#1b0a02">1</text>
        </g>
        <g>
          <line x1="198" y1="224" x2="197" y2="240" stroke="currentColor" stroke-width="1" opacity="0.55"/>
          <circle cx="199" cy="212" r="12.5" fill="#ff6a1a" stroke="#ffffff" stroke-width="2"/>
          <text x="199" y="217" fill="#1b0a02">2</text>
        </g>
        <g>
          <circle cx="190" cy="427" r="12.5" fill="#ff6a1a" stroke="#ffffff" stroke-width="2"/>
          <text x="190" y="432" fill="#1b0a02">3</text>
        </g>
        <g>
          <line x1="218" y1="292" x2="224" y2="304" stroke="currentColor" stroke-width="1" opacity="0.55"/>
          <circle cx="214" cy="282" r="12.5" fill="#ff6a1a" stroke="#ffffff" stroke-width="2"/>
          <text x="214" y="287" fill="#1b0a02">4</text>
        </g>
        <g>
          <line x1="311" y1="50" x2="299" y2="55" stroke="currentColor" stroke-width="1" opacity="0.55"/>
          <circle cx="322" cy="46" r="12.5" fill="#ff6a1a" stroke="#ffffff" stroke-width="2"/>
          <text x="322" y="51" fill="#1b0a02">5</text>
        </g>
      </g>
    </svg>`;
}

function setupLegend() {
  const parts = [
    {
      name: 'Blue Ashthorpe C86 cutaway acoustic-electric guitar',
      note: 'Left-handed. The neck points to your right when you play. The strings and cutaway are flipped from a right-handed guitar. In this picture the thick low E string is on the right.'
    },
    {
      name: 'EQ-7545 pickup panel',
      note: 'Volume, tone sliders and a battery check light. It does not have a tuner. Use the LOUD tuner.'
    },
    {
      name: 'Instrument cable',
      note: 'Plugs into the guitar and into the amp. Keep it untangled and out of the way.'
    },
    {
      name: 'Lekato mini amplifier',
      note: 'Keep the amp volume low. Never put your ear close to it.'
    },
    {
      name: 'iPhone (USB-C)',
      note: 'Runs the Tonebridge app and YouTube backing tracks. Keep the phone cable tidy too.'
    }
  ];
  return `
    <ol class="mygear-legend" aria-label="Parts in the picture">
      ${parts.map((part, index) => `
        <li class="mygear-part">
          <span class="mygear-num" aria-hidden="true">${index + 1}</span>
          <span class="mygear-part-copy"><strong>${esc(part.name)}</strong><small>${esc(part.note)}</small></span>
        </li>`).join('')}
    </ol>`;
}

function stringOrderMarkup() {
  const strings = [
    { num: '1', name: 'e', kind: 'thin' },
    { num: '2', name: 'B', kind: '' },
    { num: '3', name: 'G', kind: '' },
    { num: '4', name: 'D', kind: '' },
    { num: '5', name: 'A', kind: '' },
    { num: '6', name: 'E', kind: 'thick' }
  ];
  return `
    <div class="mygear-strings" data-gear-strings>
      <p class="mygear-mini-label">String order in this left-handed picture</p>
      <div class="mygear-string-row" role="list" aria-label="Strings from left to right: 1 e thin, 2 B, 3 G, 4 D, 5 A, 6 E thick">
        ${strings.map((string) => `
          <span class="mygear-string-pill${string.kind ? ` is-${string.kind}` : ''}" role="listitem">
            <strong>${string.num} ${string.name}</strong>
            ${string.kind ? `<small>${string.kind}</small>` : ''}
          </span>`).join('')}
      </div>
      <p class="mygear-string-note">Left side = thin high e. Right side = thick low E. That is the opposite way round from a right-handed guitar.</p>
      <div class="mygear-hands">
        <span class="mygear-hand"><strong>Left hand</strong> strums near the sound hole.</span>
        <span class="mygear-hand"><strong>Right hand</strong> frets on the neck.</span>
      </div>
    </div>`;
}

function plugInMarkup() {
  const steps = [
    'Turn the amp off. If it has no off switch, turn the volume all the way down.',
    'Plug the instrument cable into the socket on the guitar. Plug the other end into the input socket on the amp. Push both ends in firmly.',
    'Turn the guitar volume down a little before you switch on.',
    'Turn the amp on. Turn the amp volume up a little at a time until it is loud enough.',
    'Play a chord. If it sounds good, you are ready. If not, check the cable and try again.'
  ];
  return `
    <ol class="mygear-steps">
      ${steps.map((step, index) => `
        <li class="mygear-step">
          <span class="mygear-step-num" aria-hidden="true">${index + 1}</span>
          <span>${esc(step)}</span>
        </li>`).join('')}
    </ol>
    <div class="mygear-helpbox" role="note">
      <strong>Buzz or squeal? (feedback)</strong>
      <p>Move the guitar away from the amp. Turn the amp volume down. Turn the guitar volume down. Keep the cable plugged in firmly. Never put your ear close to the amp.</p>
    </div>`;
}

function toneRecipesMarkup() {
  const recipes = [
    {
      id: 'woman-tone',
      name: 'Woman tone',
      when: 'When you want a thick, round Cream lead sound.',
      guitar: ['Volume all the way up.', 'Cut the treble on the side panel.'],
      amp: [
        ['Gain', '7'],
        ['Bass', '6'],
        ['Mid', '8'],
        ['Treble', '3'],
        ['Fuzz pedal before the amp.', '']
      ]
    },
    {
      id: 'punk-crunch',
      name: 'Punk crunch',
      when: 'When you need a fast, tight punk sound.',
      guitar: ['Volume up.', 'Treble a little higher.'],
      amp: [
        ['Gain', '5'],
        ['Bass', '5'],
        ['Mid', '6'],
        ['Treble', '7']
      ]
    },
    {
      id: 'metal-scoop',
      name: 'Metal scoop',
      when: 'When you want a heavy, wide metal sound.',
      guitar: ['Volume up.', 'Bass up a touch.'],
      amp: [
        ['Gain', '8'],
        ['Bass', '7'],
        ['Mid', '3'],
        ['Treble', '7']
      ]
    },
    {
      id: 'clean-acoustic',
      name: 'Clean acoustic',
      when: 'When you strum and sing and want a clean sound.',
      guitar: ['Flat settings.', 'Volume up.'],
      amp: [
        ['No amp model.', ''],
        ['Just a little reverb.', '']
      ]
    },
    {
      id: 'edge-of-breakup',
      name: 'Edge of breakup',
      when: 'When you play blues and rock and want a warm, almost dirty sound.',
      guitar: ['Volume up.', 'Roll the volume back slightly to clean it up.'],
      amp: [
        ['Gain', '4'],
        ['Bass', '6'],
        ['Mid', '6'],
        ['Treble', '6']
      ]
    }
  ];
  return `
    <section class="sheet mygear-tone-card" aria-labelledby="mygear-tone-title" data-gear-tone-recipes>
      <div class="section-head">
        <div>
          <p class="eyebrow">Your sound</p>
          <h2 id="mygear-tone-title">Tone recipes</h2>
        </div>
        <span class="tag tag-ghost">5 cards</span>
      </div>
      <p class="mygear-tone-intro" data-gear-tone-intro>An acoustic-electric will never match an electric exactly because it has no pickup switch, and the amp app does most of the work.</p>
      <div class="mygear-tone-grid">
        ${recipes.map((recipe) => `
          <article class="mygear-tone-recipe" data-tone-recipe="${recipe.id}">
            <h3>${esc(recipe.name)}</h3>
            <p class="mygear-tone-when">${esc(recipe.when)}</p>
            <div class="mygear-tone-lists">
              <div class="mygear-tone-block">
                <h4>On your guitar</h4>
                <ul>
                  ${recipe.guitar.map((item) => `<li>${esc(item)}</li>`).join('')}
                </ul>
              </div>
              <div class="mygear-tone-block">
                <h4>In your amp app</h4>
                <ul>
                  ${recipe.amp.map(([label, value]) => `<li>${esc(label)}${value ? `: <strong>${esc(value)}</strong>` : ''}</li>`).join('')}
                </ul>
              </div>
            </div>
          </article>`).join('')}
      </div>
    </section>`;
}

export function renderGear(view) {
  const saved = store.getGear();
  const nickname = saved.nickname || '';
  const note = saved.note || '';
  const guitarLabel = saved.guitar || DEFAULT_GEAR.guitar;
  const ampLabel = saved.amp || DEFAULT_GEAR.amp;

  view.innerHTML = `
    ${detailTopbar('#/me', 'Back to Me', '<span class="top-chip"><span class="top-chip-dot" aria-hidden="true"></span>Left-handed setup</span>')}
    <header class="page-head mygear-head">
      <p class="eyebrow">Your corner</p>
      <h1 class="page-title">My gear.</h1>
      <p class="page-lede"><span data-gear-name-echo${nickname ? '' : ' hidden'}>${esc(nickname)}</span><span data-gear-name-sep${nickname ? '' : ' hidden'}> · </span>Your blue Ashthorpe, pickup panel, Lekato amp and iPhone. Simple steps, no jargon.</p>
    </header>

    <section class="sheet mygear-map-card" aria-labelledby="mygear-map-title" data-gear-diagram>
      <div class="section-head">
        <div>
          <p class="eyebrow">Your setup</p>
          <h2 id="mygear-map-title">How it fits together</h2>
        </div>
        <span class="tag tag-yellow">Left-handed</span>
      </div>
      <p class="section-copy">Simple picture, not to scale. Match the numbers to the list.</p>
      <div class="mygear-diagram">
        ${setupDiagram()}
      </div>
      ${setupLegend()}
      ${stringOrderMarkup()}
    </section>

    <section class="sheet mygear-plug-card" aria-labelledby="mygear-plug-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">How to plug in</p>
          <h2 id="mygear-plug-title">Guitar into amp</h2>
        </div>
        <span class="tag tag-ghost">5 steps</span>
      </div>
      ${plugInMarkup()}
    </section>

    <section class="sheet mygear-sound-card" aria-labelledby="mygear-sound-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Set up your sound</p>
          <h2 id="mygear-sound-title">Start simple</h2>
        </div>
      </div>
      <div class="mygear-setting-list">
        <div class="mygear-setting"><span>Guitar volume</span><strong>Middle</strong></div>
        <div class="mygear-setting"><span>Guitar tone</span><strong>Middle</strong></div>
        <div class="mygear-setting"><span>Amp volume</span><strong>Low</strong></div>
      </div>
      <p class="mygear-safe-line">${icon('info')} <span>Change one control at a time. Listen after each change. <strong>Never put your ear close to the amp.</strong></span></p>
      <p class="mygear-comfort"><strong>Small hands tip:</strong> keep your thumb behind the neck and move your hand close to the fret. Simple shapes sound great.</p>
    </section>

    <section class="sheet mygear-about-card" aria-labelledby="mygear-about-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">About your guitar</p>
          <h2 id="mygear-about-title">${esc(saved.nickname || 'Blue Ashthorpe C86')}</h2>
        </div>
      </div>
      <ul class="mygear-facts">
        <li><strong>Acoustic-electric.</strong> It works without the amp too. Plug in when you want it louder.</li>
        <li><strong>Steel strings.</strong> They sound bright and strong. Wipe them after playing to help them last.</li>
        <li><strong>Cutaway shape.</strong> That is the scooped part of the body near the neck. It helps your right hand reach the higher frets.</li>
        <li><strong>Left-handed guitar.</strong> The strings and cutaway are the opposite way round to a right-handed guitar. You strum with your left hand and fret with your right hand.</li>
        <li><strong>Small hands are fine.</strong> Keep your right thumb behind the neck and your hand close to the fret. Start with easy shapes.</li>
      </ul>
      <p class="fineprint" data-gear-labels>${esc(guitarLabel)} · ${esc(ampLabel)}</p>
    </section>

    <section class="sheet mygear-care-card" aria-labelledby="mygear-care-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Care</p>
          <h2 id="mygear-care-title">Keep it in good shape</h2>
        </div>
      </div>
      <ul class="mygear-care">
        <li>${icon('check')}<span>Keep the guitar and amp away from heat, radiators, strong sun, water and drinks.</span></li>
        <li>${icon('check')}<span>Wipe the strings with a clean, dry soft cloth after you play.</span></li>
        <li>${icon('check')}<span>Keep the amp cable untangled and out of walkways. Pull the plug, not the wire.</span></li>
        <li>${icon('check')}<span>Wrap the cable loosely when you finish. Keep the phone cable tidy too.</span></li>
        <li>${icon('check')}<span>If the sound gets weak, ask an adult to check the battery in the pickup panel.</span></li>
        <li>${icon('check')}<span>Switch the amp off after playing. Never put your ear close to the amp.</span></li>
      </ul>
      <div class="mygear-links">
        <a class="inline-link" href="#/tools/tuner">Open the LOUD tuner ${icon('arrowRight')}</a>
        <a class="inline-link" href="#/fretboard">Open the fretboard map ${icon('arrowRight')}</a>
      </div>
    </section>

    <section class="sheet mygear-note-card" aria-labelledby="mygear-note-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Optional</p>
          <h2 id="mygear-note-title">Name your gear</h2>
        </div>
      </div>
      <p class="section-copy">Give your guitar a nickname or save a short note. It stays on this phone.</p>
      <form class="mygear-note-form" data-gear-note-form novalidate>
        <label class="mygear-field" for="gear-nickname">
          <span>Nickname (optional)</span>
          <input id="gear-nickname" name="nickname" type="text" maxlength="28" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(nickname)}" placeholder="Blue Thunder">
        </label>
        <label class="mygear-field" for="gear-note">
          <span>Short note (optional)</span>
          <input id="gear-note" name="note" type="text" maxlength="140" autocomplete="off" spellcheck="false" value="${esc(note)}" placeholder="Left-handed blue guitar, small hands">
        </label>
        <button type="submit" class="btn btn-secondary btn-block">Save nickname and note</button>
      </form>
      <p class="mygear-note-saved" data-gear-note-saved role="status" aria-live="polite">${nickname || note ? `Saved: ${nickname ? `“${esc(nickname)}”` : 'no nickname'}${note ? ` — ${esc(note)}` : ''}` : 'Nothing saved yet.'}</p>
      <p class="fineprint">Saved on this phone only. No account needed.</p>
    </section>

    ${toneRecipesMarkup()}`;

  const form = view.querySelector('[data-gear-note-form]');
  const nickInput = view.querySelector('#gear-nickname');
  const noteInput = view.querySelector('#gear-note');
  const savedLine = view.querySelector('[data-gear-note-saved]');
  const echo = view.querySelector('[data-gear-name-echo]');
  const sep = view.querySelector('[data-gear-name-sep]');
  const aboutTitle = view.querySelector('#mygear-about-title');

  if (form && nickInput && noteInput) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const ok = store.setGearNote(nickInput.value, noteInput.value);
      const updated = store.getGear();
      nickInput.value = updated.nickname;
      noteInput.value = updated.note;
      if (savedLine) {
        savedLine.textContent = updated.nickname || updated.note
          ? `Saved: ${updated.nickname ? `“${updated.nickname}”` : 'no nickname'}${updated.note ? ` — ${updated.note}` : ''}`
          : 'Nothing saved yet.';
      }
      if (echo) {
        echo.textContent = updated.nickname;
        echo.hidden = !updated.nickname;
      }
      if (sep) sep.hidden = !updated.nickname;
      if (aboutTitle) aboutTitle.textContent = updated.nickname || 'Blue Ashthorpe C86';
      showToast(ok ? 'Gear nickname and note saved.' : 'Could not save. This browser blocked storage.', ok ? 'ok' : 'info');
    });
  }
}
