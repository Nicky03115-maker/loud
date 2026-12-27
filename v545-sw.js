---
permalink: /sw.js
---
{% capture base %}{% include_relative v544-sw.js %}{% endcapture %}{% assign strip = '---
permalink: /sw.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p545 %}{% include_relative _v545/sw-001.txt %}{% endcapture %}{% assign q545 = p545 | split: '@@V545@@' %}{% assign sw0o = q545[0] %}{% assign sw0n = q545[1] %}{{ old | replace: sw0o, sw0n }}