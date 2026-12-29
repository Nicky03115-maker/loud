---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v593-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}
{% capture p594a %}{% include_relative _v594/songs-001-001.txt %}{% endcapture %}{% assign q594a = p594a | split: '@@V594@@' %}
{% assign songs0o = q594a[0] %}{% assign songs0n = q594a[1] %}
{% assign songs1o = q594a[2] %}{% assign songs1n = q594a[3] %}
{% assign songs2o = q594a[4] %}{% assign songs2n = q594a[5] %}
{% capture p594b %}{% include_relative _v594/songs-002-001.txt %}{% endcapture %}{% assign q594b = p594b | split: '@@V594@@' %}
{% assign songs3o = q594b[0] %}{% assign songs3n = q594b[1] %}
{% assign songs4o = q594b[2] %}{% assign songs4n = q594b[3] %}
{% assign songs5o = q594b[4] %}{% assign songs5n = q594b[5] %}
{% capture p594c %}{% include_relative _v594/songs-003-001.txt %}{% endcapture %}{% assign q594c = p594c | split: '@@V594@@' %}
{% assign songs6o = q594c[0] %}{% assign songs6n = q594c[1] %}
{% assign songs7o = q594c[2] %}{% assign songs7n = q594c[3] %}
{% capture p594d %}{% include_relative _v594/songs-004-001.txt %}{% endcapture %}{% assign q594d = p594d | split: '@@V594@@' %}
{% assign songs8o = q594d[0] %}{% assign songs8n = q594d[1] %}
{% assign songs9o = q594d[2] %}{% assign songs9n = q594d[3] %}
{% assign songs10o = q594d[4] %}{% assign songs10n = q594d[5] %}
{% assign songs11o = q594d[6] %}{% assign songs11n = q594d[7] %}
{% assign songs12o = q594d[8] %}{% assign songs12n = q594d[9] %}
{% capture p594e %}{% include_relative _v594/songs-005-001.txt %}{% endcapture %}{% assign q594e = p594e | split: '@@V594@@' %}
{% assign songs13o = q594e[0] %}{% assign songs13n = q594e[1] %}
{% assign songs14o = q594e[2] %}{% assign songs14n = q594e[3] %}
{% assign songs15o = q594e[4] %}{% assign songs15n = q594e[5] %}
{% capture p594f %}{% include_relative _v594/songs-006-001.txt %}{% endcapture %}{% assign q594f = p594f | split: '@@V594@@' %}
{% assign songs16o = q594f[0] %}{% assign songs16n = q594f[1] %}
{% capture p594g %}{% include_relative _v594/songs-007-001.txt %}{% endcapture %}{% assign q594g = p594g | split: '@@V594@@' %}
{% assign songs17o = q594g[0] %}{% assign songs17n = q594g[1] %}
{% assign songs18o = q594g[2] %}{% assign songs18n = q594g[3] %}
{% capture p594h %}{% include_relative _v594/songs-008-001.txt %}{% endcapture %}{% assign q594h = p594h | split: '@@V594@@' %}
{% assign songs19o = q594h[0] %}{% assign songs19n = q594h[1] %}
{% assign songs20o = q594h[2] %}{% assign songs20n = q594h[3] %}
{% assign songs21o = q594h[4] %}{% assign songs21n = q594h[5] %}
{% assign songs22o = q594h[6] %}{% assign songs22n = q594h[7] %}
{% capture p594i %}{% include_relative _v594/songs-009-001.txt %}{% endcapture %}{% assign q594i = p594i | split: '@@V594@@' %}
{% assign songs23o = q594i[0] %}{% assign songs23n = q594i[1] %}
{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n | replace: songs3o, songs3n | replace: songs4o, songs4n | replace: songs5o, songs5n | replace: songs6o, songs6n | replace: songs7o, songs7n | replace: songs8o, songs8n | replace: songs9o, songs9n | replace: songs10o, songs10n | replace: songs11o, songs11n | replace: songs12o, songs12n | replace: songs13o, songs13n | replace: songs14o, songs14n | replace: songs15o, songs15n | replace: songs16o, songs16n | replace: songs17o, songs17n | replace: songs18o, songs18n | replace: songs19o, songs19n | replace: songs20o, songs20n | replace: songs21o, songs21n | replace: songs22o, songs22n | replace: songs23o, songs23n }}