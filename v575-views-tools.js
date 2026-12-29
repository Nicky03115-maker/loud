---
permalink: /js/views/tools.js
---
{% capture base %}{% include_relative v573-views-tools.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/tools.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p575 %}{% include_relative _v575/toolsv-001-001.txt %}{% endcapture %}{% assign q575 = p575 | split: '@@V575@@' %}{% assign toolv0o = q575[0] %}{% assign toolv0n = q575[1] %}{% assign toolv1o = q575[2] %}{% assign toolv1n = q575[3] %}{% assign toolv2o = q575[4] %}{% assign toolv2n = q575[5] %}{% assign toolv3o = q575[6] %}{% assign toolv3n = q575[7] %}{% assign toolv4o = q575[8] %}{% assign toolv4n = q575[9] %}{% assign toolv5o = q575[10] %}{% assign toolv5n = q575[11] %}{% assign toolv6o = q575[12] %}{% assign toolv6n = q575[13] %}{% assign toolv7o = q575[14] %}{% assign toolv7n = q575[15] %}{{ old | replace: toolv0o, toolv0n | replace: toolv1o, toolv1n | replace: toolv2o, toolv2n | replace: toolv3o, toolv3n | replace: toolv4o, toolv4n | replace: toolv5o, toolv5n | replace: toolv6o, toolv6n | replace: toolv7o, toolv7n }}