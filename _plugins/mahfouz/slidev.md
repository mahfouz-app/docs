---
name: Slidev presentations
description: Present notes as slides, and export them to PowerPoint.
category: Presenting
author: Mahfouz
author_url: https://github.com/mahfouz-app
platforms: [macos, linux, windows]
requires: 0.9.0
source: https://github.com/mahfouz-app/plugins/tree/main/plugins/slidev
---

**Present** any note as a [Slidev](https://sli.dev) deck, in a tab or full
screen (<kbd>Mod</kbd><kbd>Alt</kbd><kbd>Enter</kbd>). Every bare `---` line
is a slide break.

- The note's [theme](/guide/themes/) {% include since.html v="0.36.0" %} styles the deck: its
  fonts, colors, logo, header and footer. Header and footer columns, and the
  wide and three-column layouts, need version 1.12.0 of this plugin.
- In a [PDF on paper](/guide/notes/#export-cut-off), long text goes on over the
  next page {% include since.html v="0.36.0" %}. This needs version 1.13.0 of this plugin.
- Export a deck as an editable **PowerPoint** file, which Google Slides
  can import.
- It installs its own Node.js, so you don't need one.

See [Presenting notes as slides](/guide/slides/) for child notes,
layouts and themes.
