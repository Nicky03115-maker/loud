---
permalink: /js/chord-panel.js
---
{% capture old %}{% include_relative js/chord-panel.js %}{% endcapture %}{% capture p545 %}{% include_relative _v545/chordpanel-001.txt %}{% endcapture %}{% assign q545 = p545 | split: '@@V545@@' %}{% assign chordpanel0o = q545[0] %}{% assign chordpanel0n = q545[1] %}{% assign chordpanel1o = q545[2] %}{% assign chordpanel1n = q545[3] %}{{ old | replace: chordpanel0o, chordpanel0n | replace: chordpanel1o, chordpanel1n }}