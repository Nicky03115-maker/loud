---
permalink: /js/metronome.js
---
{% capture base %}{% include_relative v659-metronome.js %}{% endcapture %}{% assign strip = '---
permalink: /js/metronome.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p630 %}{% include_relative _v667/metro-001-001.txt %}{% include_relative _v667/metro-001-002.txt %}{% include_relative _v667/metro-001-003.txt %}{% endcapture %}{% assign q630 = p630 | split: '@@V658@@' %}{% assign metro0o = q630[0] %}{% assign metro0n = q630[1] %}{% assign metro1o = q630[2] %}{% assign metro1n = q630[3] %}{% assign metro2o = q630[4] %}{% assign metro2n = q630[5] %}{% assign metro3o = q630[6] %}{% assign metro3n = q630[7] %}{% assign metro4o = q630[8] %}{% assign metro4n = q630[9] %}{% assign metro5o = q630[10] %}{% assign metro5n = q630[11] %}{% assign metro6o = q630[12] %}{% assign metro6n = q630[13] %}{% assign metro7o = q630[14] %}{% assign metro7n = q630[15] %}{{ old | replace: metro0o, metro0n | replace: metro1o, metro1n | replace: metro2o, metro2n | replace: metro3o, metro3n | replace: metro4o, metro4n | replace: metro5o, metro5n | replace: metro6o, metro6n | replace: metro7o, metro7n }}