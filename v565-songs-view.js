---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v564-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p565 %}{% include_relative _v565/songs-001.txt %}{% endcapture %}{% assign q565 = p565 | split: '@@V565@@' %}{% assign sv0o = q565[0] %}{% assign sv0n = q565[1] %}{% assign sv1o = q565[2] %}{% assign sv1n = q565[3] %}{% assign sv2o = q565[4] %}{% assign sv2n = q565[5] %}{% assign sv3o = q565[6] %}{% assign sv3n = q565[7] %}{% assign sv4o = q565[8] %}{% assign sv4n = q565[9] %}{% assign sv5o = q565[10] %}{% assign sv5n = q565[11] %}{% assign sv6o = q565[12] %}{% assign sv6n = q565[13] %}{% assign sv7o = q565[14] %}{% assign sv7n = q565[15] %}{% assign sv8o = q565[16] %}{% assign sv8n = q565[17] %}{{ old | replace: sv0o, sv0n | replace: sv1o, sv1n | replace: sv2o, sv2n | replace: sv3o, sv3n | replace: sv4o, sv4n | replace: sv5o, sv5n | replace: sv6o, sv6n | replace: sv7o, sv7n | replace: sv8o, sv8n }}