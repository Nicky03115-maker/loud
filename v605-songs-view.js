---
permalink: /js/views/songs.js
---
{% capture base %}{% include_relative v604-songs-view.js %}{% endcapture %}{% assign strip = '---
permalink: /js/views/songs.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p605 %}{% include_relative _v605/songs-001-001.txt %}{% include_relative _v605/songs-001-002.txt %}{% include_relative _v605/songs-001-003.txt %}{% include_relative _v605/songs-001-004.txt %}{% endcapture %}{% assign q605 = p605 | split: '@@V605@@' %}
{% assign songs0o = q605[0] %}{% assign songs0n = q605[1] %}
{% assign songs1o = q605[2] %}{% assign songs1n = q605[3] %}
{% assign songs2o = q605[4] %}{% assign songs2n = q605[5] %}
{% assign songs3o = q605[6] %}{% assign songs3n = q605[7] %}
{% assign songs4o = q605[8] %}{% assign songs4n = q605[9] %}
{% assign songs5o = q605[10] %}{% assign songs5n = q605[11] %}
{% assign songs6o = q605[12] %}{% assign songs6n = q605[13] %}
{{ old | replace: songs0o, songs0n | replace: songs1o, songs1n | replace: songs2o, songs2n | replace: songs3o, songs3n | replace: songs4o, songs4n | replace: songs5o, songs5n | replace: songs6o, songs6n }}
