---
permalink: /js/app-v535.js
---
{% capture base %}{% include_relative v547_remote_v539-app.js %}{% endcapture %}{% assign strip = '---
permalink: /js/app-v535.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p547 %}{% include_relative _v547/app-001-001.txt %}{% include_relative _v547/app-001-002.txt %}{% endcapture %}{% assign q547 = p547 | split: '@@V547@@' %}{% assign app0o = q547[0] %}{% assign app0n = q547[1] %}{% assign app1o = q547[2] %}{% assign app1n = q547[3] %}{% assign app2o = q547[4] %}{% assign app2n = q547[5] %}{% assign app3o = q547[6] %}{% assign app3n = q547[7] %}{{ old | replace: app0o, app0n | replace: app1o, app1n | replace: app2o, app2n | replace: app3o, app3n }}