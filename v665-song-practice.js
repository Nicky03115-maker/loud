---
permalink: /js/views/song-practice.js
---
{% capture base %}{% include_relative js/views/song-practice.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/song-practice.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v665/practice-001-001.txt %}{% include_relative _v665/practice-001-002.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V658@@' %}{% assign practice0o = q630[0] %}{% assign practice0n = q630[1] %}{% assign practice1o = q630[2] %}{% assign practice1n = q630[3] %}{% assign practice2o = q630[4] %}{% assign practice2n = q630[5] %}{% assign practice3o = q630[6] %}{% assign practice3n = q630[7] %}{{ old | replace: practice0o, practice0n | replace: practice1o, practice1n | replace: practice2o, practice2n | replace: practice3o, practice3n }}