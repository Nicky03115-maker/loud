---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v546-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p548 %}{% include_relative _v548/view-001-001.txt %}{% endcapture %}{% assign q548 = p548 | split: '@@V548@@' %}{% assign view0o = q548[0] %}{% assign view0n = q548[1] %}{% assign view1o = q548[2] %}{% assign view1n = q548[3] %}{{ old | replace: view0o, view0n | replace: view1o, view1n }}