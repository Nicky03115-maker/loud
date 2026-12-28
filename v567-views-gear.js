---
permalink: /js/views/gear.js
---
{% capture old %}{% include_relative js/views/gear.js %}{% endcapture %}{{ old | replace: 'href="#/fretboard"', 'href="#/fretboard-map"' }}
