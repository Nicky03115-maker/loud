---
permalink: /js/app-v535.js
---
{% capture base %}{% include_relative v551-app.js %}{% endcapture %}{% assign strip = '---
permalink: /js/app-v535.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p550 %}{% include_relative _v553/app-001-001.txt %}{% include_relative _v553/app-001-002.txt %}{% endcapture %}{% assign q550 = p550 | split: '@@V551@@' %}{% assign app0o = q550[0] %}{% assign app0n = q550[1] %}{% assign app1o = q550[2] %}{% assign app1n = q550[3] %}{% assign app2o = q550[4] %}{% assign app2n = q550[5] %}{% assign app3o = q550[6] %}{% assign app3n = q550[7] %}{{ old | replace: app0o, app0n | replace: app1o, app1n | replace: app2o, app2n | replace: app3o, app3n }}