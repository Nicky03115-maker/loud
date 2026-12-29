---
permalink: /js/views/find-chord.js
---
{% capture old %}{% include_relative js/views/find-chord.js %}{% endcapture %}{% capture p545 %}{% include_relative _v545/viewfindchord-001.txt %}{% endcapture %}{% assign q545 = p545 | split: '@@V545@@' %}{% assign viewfindchord0o = q545[0] %}{% assign viewfindchord0n = q545[1] %}{% assign viewfindchord1o = q545[2] %}{% assign viewfindchord1n = q545[3] %}{{ old | replace: viewfindchord0o, viewfindchord0n | replace: viewfindchord1o, viewfindchord1n }}