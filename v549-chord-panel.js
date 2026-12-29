---
permalink: /js/chord-panel.js
---
{% capture base %}{% include_relative v545-chord-panel.js %}{% endcapture %}{% assign strip = '---
permalink: /js/chord-panel.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p549 %}{% include_relative _v549/chordpanel-001-001.txt %}{% include_relative _v549/chordpanel-001-002.txt %}{% include_relative _v549/chordpanel-001-003.txt %}{% include_relative _v549/chordpanel-001-004.txt %}{% endcapture %}{% assign q549 = p549 | split: '@@V549@@' %}{% assign chordpanel0o = q549[0] %}{% assign chordpanel0n = q549[1] %}{% assign chordpanel1o = q549[2] %}{% assign chordpanel1n = q549[3] %}{% assign chordpanel2o = q549[4] %}{% assign chordpanel2n = q549[5] %}{% assign chordpanel3o = q549[6] %}{% assign chordpanel3n = q549[7] %}{% assign chordpanel4o = q549[8] %}{% assign chordpanel4n = q549[9] %}{{ old | replace: chordpanel0o, chordpanel0n | replace: chordpanel1o, chordpanel1n | replace: chordpanel2o, chordpanel2n | replace: chordpanel3o, chordpanel3n | replace: chordpanel4o, chordpanel4n }}