---
permalink: /js/chord-library.js
---
{% capture old %}{% include_relative js/chord-library.js %}{% endcapture %}{% capture p545 %}{% include_relative _v545/chordlib-001.txt %}{% endcapture %}{% assign q545 = p545 | split: '@@V545@@' %}{% assign chordlib0o = q545[0] %}{% assign chordlib0n = q545[1] %}{% assign chordlib1o = q545[2] %}{% assign chordlib1n = q545[3] %}{{ old | replace: chordlib0o, chordlib0n | replace: chordlib1o, chordlib1n }}