---
permalink: /js/song-bar-by-bar.js
---
{% capture base %}{% include_relative v590-bar.js %}{% endcapture %}{% assign strip = '---
permalink: /js/song-bar-by-bar.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p605 %}{% include_relative _v605/bar-001-001.txt %}{% include_relative _v605/bar-001-002.txt %}{% include_relative _v605/bar-001-003.txt %}{% include_relative _v605/bar-001-004.txt %}{% include_relative _v605/bar-001-005.txt %}{% endcapture %}{% assign q605 = p605 | split: '@@V605@@' %}
{% assign bar0o = q605[0] %}{% assign bar0n = q605[1] %}
{% assign bar1o = q605[2] %}{% assign bar1n = q605[3] %}
{% assign bar2o = q605[4] %}{% assign bar2n = q605[5] %}
{{ old | replace: bar0o, bar0n | replace: bar1o, bar1n | replace: bar2o, bar2n }}
