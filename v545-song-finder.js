---
permalink: /js/song-finder.js
---
{% capture old %}{% include_relative js/song-finder.js %}{% endcapture %}{% capture p545 %}{% include_relative _v545/songfinder-001.txt %}{% endcapture %}{% assign q545 = p545 | split: '@@V545@@' %}{% assign songfinder0o = q545[0] %}{% assign songfinder0n = q545[1] %}{{ old | replace: songfinder0o, songfinder0n }}