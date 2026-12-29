---
permalink: /js/store.js
---
{% capture base %}{% include_relative v575-store.js %}{% endcapture %}{% assign strip = '---
permalink: /js/store.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p583 %}{% include_relative _v586/store-001-001.txt %}{% include_relative _v586/store-001-002.txt %}{% include_relative _v586/store-001-003.txt %}{% endcapture %}{% assign q583 = p583 | split: '@@V586@@' %}{% assign store0o = q583[0] %}{% assign store0n = q583[1] %}{% assign store1o = q583[2] %}{% assign store1n = q583[3] %}{% assign store2o = q583[4] %}{% assign store2n = q583[5] %}{% assign store3o = q583[6] %}{% assign store3n = q583[7] %}{{ old | replace: store0o, store0n | replace: store1o, store1n | replace: store2o, store2n | replace: store3o, store3n }}