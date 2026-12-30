---
layout: guide
title: "Presenting notes as slides"
since: "0.4.0"
description: "Present a note as a slide deck, with your theme, its child notes and the layout you choose for each slide."
permalink: /guide/slides/
---

Any note can be shown as a [Slidev](https://sli.dev) deck: every bare
`---` line is a slide break (a note with none is a one-slide deck).

Leave a blank line after a `---` that separates two slides. Slidev reads a
`---` followed directly by text as the start of that slide's settings,
running to the next `---`, so a heading written right under it can vanish
from the deck. Settings go right under the `---`, with no blank line, and a
second `---` closes them:

```markdown
# First slide

---
layout: quote
---

> A quote slide.

---

# Third slide
```

Slidev also reads a `yaml` code block as a slide's settings when it's the
first thing after a `---` and a blank line, and the slide has no settings
block of its own. Mahfouz reads it the same way: the page preview leaves it
out of the slide, and layout completion, hints and a
[theme's](/guide/themes/#slides) slide counts {% include since.html v="0.36.0" %} take
its `layout`, `class` and `hide`:

````markdown
---

```yaml
layout: quote
```

> A quote slide.
````

Slide 1's settings are the note's own attributes, such as `layout`, not a
block at the top of its text. A block there shows as an empty slide 1 in
Present (unless the note's `hide` drops slide 1). The editor underlines it.
When the block holds only a plain `layout` or `class` that the note's
attributes don't already set differently, it offers **Move to attributes**
(not while Suggesting; a `class` alone only when the note has a `layout`).
When the block holds only text, with no `key:` line, Present drops that
text too. The editor marks those lines and offers **Remove rule**, which
deletes the rule (`---`) above them so they show on slide 1 (not while
Suggesting), and page 1 in the page preview is marked **Not shown in
Present**. When a ```` ```yaml ```` block follows the closing `---`,
**Remove rule** isn't offered, because removing the rule would hide that
block instead.

In a deck, the editor underlines lines Present won't show and offers
**Add blank line**, and their page in the preview is marked **Not shown in
Present**.

- **Present** shows the current note fullscreen, layered over
  the whole app rather than opening a tab. Arrow keys move between slides;
  <kbd>Esc</kbd> (or menu **View → Stop Presenting**) returns you exactly
  where you were. Its key is <kbd>Mod</kbd><kbd>Alt</kbd><kbd>Enter</kbd>
  (Slidev presentations plugin 1.9.1 or later); change it in **Settings → Shortcuts** or in
  `.config/settings.md` under `## Shortcuts`, row
  `mahfouz/slidev:present-fullscreen`. {% include since.html v="0.20.0" %}
  Its old default, <kbd>Mod</kbd><kbd>Shift</kbd><kbd>P</kbd>, now
  switches the note between [Source and Preview](/guide/editor/), and Stop
  Presenting no longer has <kbd>Mod</kbd><kbd>.</kbd>, which opens the
  [menu at the cursor](/guide/keyboard-writing/#the-menu-at-the-cursor).
- A note's menu (sidebar, tab, or toolbar ⋯) offers **Present** as a
  regular tab instead, with **Reload**, **Presenter** (opens Slidev's
  presenter view, with speaker notes and a timer, in your system browser),
  **Browser** (opens the deck itself there), and **Restart** (restarts
  Slidev) in its toolbar.
- **PDF**: a note's menu → **Export…** (or <kbd>Cmd/Ctrl</kbd><kbd>Shift</kbd><kbd>E</kbd>), then
  the **PDF** card, renders the deck to a PDF; once it's ready, **Save…**
  asks where to put it. A deck's PDF has the shape of its slides. To print it
  instead, choose a **Paper**, such as A4, in the dialog; the theme and the
  header and footer can change there too. {% include since.html v="0.36.0" %} See
  [Exporting a note](/guide/notes/#exporting).
- **Enable it first**: Present is the **Slidev presentations** plugin and
  PDF export the **PDF export** plugin (Settings → Plugins), both from
  the built-in `mahfouz` registry. Each can be on without the other; while
  the PDF export plugin is off, the Export dialog's PDF card offers to turn
  it on.
  Installing either is a one-time download of a few hundred MB; its
  progress shows on the notification bell (installing PDF export also installs
  Slidev). There's nothing else for you to install. Both are desktop
  only: on the web they show **Desktop only** in Settings → Plugins.
  Editing the note updates the presentation live.

### Child notes {% include since.html v="0.14.0" %} {#child-notes}

Presenting a note also presents its child notes: after the note's own
slides come its descendants' slides, depth first, in the order the
sidebar shows them. Notes in plain folders inside the note's folder count
too.

- Encrypted notes, and everything under them, are left out.
- A deck holds at most 200 notes.
- To present a note on its own, without its children, give it the
  attribute `no_slides_children: true`.

### Wikilinks in a deck {% include since.html v="0.14.0" %} {#wikilinks-in-a-deck}

A wikilink to a note that's in the deck (the presented note or one of its
descendants) jumps to that note's first slide. Any other wikilink shows as
plain text: its alias when it has one (`[[Dune|the novel]]` shows "the
novel"), otherwise the linked note's title, or the link's own text when it
names no note. In PDF and PowerPoint exports, every wikilink is plain
text, with no brackets.

## How a deck looks {% include since.html v="0.36.0" %} {#slides-templates}

A deck uses the note's [theme](/guide/themes/), the same one as its published
page, PDF and Word file. A theme gives slides their colors, logo, fonts, header
and footer.

- **Pick a theme** from the theme button on the [toolbar](/guide/toolbar/). A
  note that hasn't picked one uses the vault's default.
- **Slides stay plain** until the note has a theme or you choose a
  [default for the vault](/guide/themes/#default-theme).
- **For plain slides in one deck**, choose **No theme on slides** in the same
  menu. It shows once the note is a deck: one you've presented full screen, or
  one with `type: presentation`.
- **Child notes** in the deck use the theme of the note you present.
- **A header or footer for one deck**: give its note a `header` or `footer`
  attribute. `none` leaves that side out, and `title_slide: true` leaves both
  off the first slide. A line can use [fields](/guide/fields/), such as
  `{page}` and `{total}`.

Theme changes show the next time you present. On the web you can pick and edit
themes; you need the desktop app to present or export a deck.

### <a id="styling-each-layout"></a><a id="built-in-templates"></a><a id="previewing-a-template"></a><a id="render-with-slidev"></a>Change how slides look {% include since.html v="0.36.0" %} {#editing-a-template}

Make a theme of your own in **Vault Settings → Themes**, or duplicate a
built-in one. In the theme:

- **Brand** has the primary color, the logo and the fonts.
- **Page setup** has the [header and footer](/guide/themes/#header-and-footer)
  and the look of the [first slide](/guide/themes/#first-page).
- **Slides** has the background and the other colors, and what's
  different for one [layout](/guide/themes/#slides), such as every quote slide.
- **Advanced** takes [CSS](/guide/themes/#css).

A preview beside the form shows the slides as you change them.

### Decorations {% include since.html v="0.36.0" %} {#decorations}

A theme can draw a shape, such as a wave or a corner, on its slides. See
[Decorations](/guide/themes/#decorations).

## Slide layouts {% include since.html v="0.36.0" %} {#layouts-in-the-editor}

A layout arranges one slide, such as **Two columns**, **Image left** or
**Statement**. Put the cursor in the slide and choose one from the **Layout**
menu on the toolbar. The same layouts work on published pages. See
[Page layouts](/guide/layouts/).

A deck also has Slidev's other layouts, under **More slide layouts** in that
menu. In a deck that has a theme, the editor helps you type them:

- **Completion**: after a slide's `---`, type `layout:` to list the layouts,
  the ones your theme changes first.
- **Apply layout…** in the slash menu (<kbd>/</kbd>) starts a new slide with
  the layout you pick.
- **Hints**: a layout Slidev doesn't have is underlined, with a suggestion
  such as "Did you mean quote?".

## <a id="usage-counts"></a>If you used slides templates {% include since.html v="0.36.0" %} {#the-file}

Mahfouz turns a vault's slides templates into themes by itself. Update it to
0.35.0 or later on every device first. See
[From slides templates to themes](/guide/themes/#from-slides-templates).
