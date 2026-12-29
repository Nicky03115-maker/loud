---
permalink: /js/chord-notes.js
---
{% capture base %}{% include_relative v549-chord-notes.js %}{% endcapture %}{% assign strip = '---
permalink: /js/chord-notes.js
---
' %}{% assign old = base | remove_first: strip %}{% capture p556 %}{% include_relative _v556/chordnotes-001-001.txt %}{% endcapture %}{% assign q556 = p556 | split: '@@V556@@' %}{% assign chordnotes0o = q556[0] %}{% assign chordnotes0n = q556[1] %}{% assign chordnotes1o = q556[2] %}{% assign chordnotes1n = q556[3] %}{{ old | replace: chordnotes0o, chordnotes0n | replace: chordnotes1o, chordnotes1n }}