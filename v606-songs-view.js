---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v605-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p606 %}{% include_relative _v606/songs-001-001.txt %}{% endcapture %}{% assign q606 = p606 | split: '@@V606@@' %}
{% assign songs0o = q606[0] %}{% assign songs0n = q606[1] %}
{% assign songs1o = q606[2] %}{% assign songs1n = q606[3] %}
{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n }}
