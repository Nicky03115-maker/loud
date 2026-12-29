---
permalink: /js/views/song-finder.js
---
{% capture old %}{% include_relative js/views/song-finder.js %}{% endcapture %}{% capture p545 %}{% include_relative _v545/viewsongfinder-001.txt %}{% endcapture %}{% assign q545 = p545 | split: '@@V545@@' %}{% assign viewsongfinder0o = q545[0] %}{% assign viewsongfinder0n = q545[1] %}{% assign viewsongfinder1o = q545[2] %}{% assign viewsongfinder1n = q545[3] %}{{ old | replace: viewsongfinder0o, viewsongfinder0n | replace: viewsongfinder1o, viewsongfinder1n }}