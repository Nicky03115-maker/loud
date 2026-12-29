---
permalink: /js/one-string-riffs-data.js
---
{% capture base %}{% include_relative v557-one-string-riffs-data.js %}{% endcapture %}{% assign strip = '---
permalink: /js/one-string-riffs-data.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p559 %}{% include_relative _v559/data-001-001.txt %}{% include_relative _v559/data-001-002.txt %}{% include_relative _v559/data-001-003.txt %}{% include_relative _v559/data-001-004.txt %}{% include_relative _v559/data-001-005.txt %}{% include_relative _v559/data-001-006.txt %}{% include_relative _v559/data-001-007.txt %}{% include_relative _v559/data-001-008.txt %}{% include_relative _v559/data-001-009.txt %}{% include_relative _v559/data-001-010.txt %}{% include_relative _v559/data-001-011.txt %}{% endcapture %}{% assign q559 = p559 | split: '@@V559@@' %}{% assign data0o = q559[0] %}{% assign data0n = q559[1] %}{% assign data1o = q559[2] %}{% assign data1n = q559[3] %}{% assign data2o = q559[4] %}{% assign data2n = q559[5] %}{{ old | replace: data0o, data0n | replace: data1o, data1n | replace: data2o, data2n }}