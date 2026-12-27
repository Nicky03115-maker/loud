---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v544-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p546 %}{% include_relative _v546/view-001-001.txt %}{% endcapture %}{% assign q546 = p546 | split: '@@V546@@' %}{% assign view0o = q546[0] %}{% assign view0n = q546[1] %}{% assign view1o = q546[2] %}{% assign view1n = q546[3] %}{{ old | replace: view0o, view0n | replace: view1o, view1n }}
