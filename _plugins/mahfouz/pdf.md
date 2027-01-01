---
name: PDF export
description: Export notes to PDF. Installs Slidev presentations too.
category: Export
author: Mahfouz
author_url: https://github.com/mahfouz-app
platforms: [macos, linux, windows]
requires: 0.8.0
source: https://github.com/mahfouz-app/plugins/tree/main/plugins/pdf
---

Adds **PDF** to the Export dialog: a note's menu → **Export…** (or
<kbd>Cmd/Ctrl</kbd><kbd>Shift</kbd><kbd>E</kbd>). **Save…** asks where to put
the file once it's ready.

- A PDF comes as slides, or on paper such as A4 or US Letter, with margins and
  the note's [theme](/guide/themes/), header and footer {% include since.html v="0.36.0" %}. This
  needs version 1.4.0 of this plugin.
- Each `---` in the note starts a page. On paper, long text goes on over the
  next page {% include since.html v="0.36.0" %}, with version 1.13.0 of Slidev
  presentations. On a slide, text that doesn't fit is cut off, and the export
  says on which slides.
- It renders with [Slidev presentations](/plugins/mahfouz/slidev/), which
  installs with it.
- Progress shows on the notification bell.

See [Presenting notes as slides](/guide/slides/) and
[Themes](/guide/themes/).
