---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v550-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p550 %}{% include_relative _v552/view-001-001.txt %}{% endcapture %}{% assign q550 = p550 | split: '@@V552@@' %}{% assign view0o = q550[0] %}{% assign view0n = q550[1] %}{% assign view1o = q550[2] %}{% assign view1n = q550[3] %}{{ old | replace: view0o, view0n | replace: view1o, view1n }}