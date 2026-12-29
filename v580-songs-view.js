---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v579-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p580 %}{% include_relative _v580/songs-001-001.txt %}{% endcapture %}{% assign q580 = p580 | split: '@@V580@@' %}{% assign songs0o = q580[0] %}{% assign songs0n = q580[1] %}{% assign songs1o = q580[2] %}{% assign songs1n = q580[3] %}{% assign songs2o = q580[4] %}{% assign songs2n = q580[5] %}{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n }}