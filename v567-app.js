---
permalink: /js/app-v535.js
---
{% capture base %}{% include_relative v557-app.js %}{% endcapture %}{% assign strip = '---
permalink: /js/app-v535.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p557 %}{% include_relative _v567/app-001-001.txt %}{% endcapture %}{% assign q557 = p557 | split: '@@V567@@' %}{% assign app0o = q557[0] %}{% assign app0n = q557[1] %}{% assign app1o = q557[2] %}{% assign app1n = q557[3] %}{% assign app2o = q557[4] %}{% assign app2n = q557[5] %}{{ old | replace: app0o, app0n | replace: app1o, app1n | replace: app2o, app2n }}