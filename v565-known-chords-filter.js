---
permalink: /js/known-chords-filter.js
---
{% capture base %}{% include_relative js/known-chords-filter.js %}{% endcapture %}{% assign old = base %}{% capture p565 %}{% include_relative _v565/known-001.txt %}{% include_relative _v565/known-002.txt %}{% include_relative _v565/known-003.txt %}{% include_relative _v565/known-004.txt %}{% endcapture %}{% assign q565 = p565 | split: '@@V565@@' %}{% assign kf0o = q565[0] %}{% assign kf0n = q565[1] %}{{ old | replace: kf0o, kf0n }}