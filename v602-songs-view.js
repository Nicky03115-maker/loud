---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v601-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p602 %}{% include_relative _v602/songs-001-001.txt %}{% endcapture %}{% assign q602 = p602 | split: '@@V602@@' %}
{% assign songs0o = q602[0] %}{% assign songs0n = q602[1] %}
{% assign songs1o = q602[2] %}{% assign songs1n = q602[3] %}
{% assign songs2o = q602[4] %}{% assign songs2n = q602[5] %}
{% assign songs3o = q602[6] %}{% assign songs3n = q602[7] %}
{% assign songs4o = q602[8] %}{% assign songs4n = q602[9] %}
{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n | replace: songs3o, songs3n | replace: songs4o, songs4n }}