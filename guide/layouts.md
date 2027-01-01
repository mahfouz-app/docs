---
layout: guide
title: "Page layouts"
since: "0.36.0"
description: "Put text in columns, a picture beside it, or a cover at the top: one layout for each part of a note, on its page, its slides, in a PDF and in Word."
permalink: /guide/layouts/
---

A layout arranges part of a note: text in two or three columns, a picture
beside it, a cover, or one big statement. You pick it once, and the note's
[published page](/guide/publishing/), its [slides](/guide/slides/), its PDF
and its Word document all use it.

## Split a note into parts {% include since.html v="0.36.0" %} {#parts}

A note is one part until you split it. To split it, type `---` on a line of
its own, with an empty line above and below:

```markdown
# Trip to Lisbon

We leave on Friday.

---

## Where we stay

The flat is near the river.
```

This note has two parts. Each part can have its own layout, and each is one
slide when you [present the note](/guide/slides/).

A `---` inside code doesn't split a note. On a page and in Preview, neither
does one inside a list, a quote, a comment or a fold-out.

## Pick a layout {% include since.html v="0.36.0" %} {#change}

1. Click in the part you want to change.
2. Click the **Layout** button, at the end of the toolbar's **Page** group.
   It shows a small picture of the part's layout and its name, such as
   **Two columns**.
3. Pick a layout. The menu's title names the part it changes, such as
   **Layout of “Where we stay”**.

From the keyboard, the arrow keys move between the pictures.

- **Your text stays.** Picking a layout adds the
  [markers](#columns) its columns need, or takes out the ones it doesn't.
  It never moves or deletes your words.
- **One undo takes it back**, markers included.
- **You can change your mind.** Going back to the layout you had puts the
  part back as it was, as long as you haven't edited it since.
- **Single column** removes the layout.

**On a phone**, open the note's **⋯** menu and tap **Layout**. The same
choices open in a sheet. While you're only reading, they change the part you
can see.

In a [slides deck](/guide/slides/), the menu also has **More slide
layouts**, with the other layouts Slidev has, such as **Quote** and
**Section**. Slides use them; a page draws those parts as a single column. A
deck's first slide is a cover until you pick a layout for it.

### When you can't pick one

The menu says why it can't change a part:

- **You're [suggesting](/guide/track-changes/).** A layout can't be a
  suggestion. Switch to Editing first.
- **The part has suggestions or comments in the way.** Resolve them first.
- **The note is read-only or [encrypted](/guide/encryption/).**
- **The part names a layout Mahfouz doesn't have**, such as `layout: post`.
  It's left as it is.
- **In a deck, the Slidev plugin is too old** for **Wide left**, **Wide
  right** and **Three columns** (see [Older plugins](#older-plugins)).

## The layouts {% include since.html v="0.36.0" %} {#layouts}

| Layout | Use it for | In the file |
|---|---|---|
| **Cover** | A large title on color | `cover` |
| **Single column** | Ordinary text | none |
| **Two columns** | Two things side by side | `two-cols-header` |
| **Wide left** | Main text left, a note right | `wide-left` |
| **Wide right** | A note left, main text right | `wide-right` |
| **Three columns** | Three things side by side | `three-cols` |
| **Image left** | A picture left, text right | `image-left` |
| **Image right** | Text left, a picture right | `image-right` |
| **Statement** | One big sentence | `statement` |

The wide column of **Wide left** and **Wide right** takes two thirds of the
width.

## Columns {% include since.html v="0.36.0" %} {#columns}

Markers say where each column starts. Each one is alone on its line:

```markdown
---
layout: two-cols-header
---

## Two ways to get there

::left::

**By train.** Three hours, and you see the coast.

::right::

**By car.** Two hours, and you can stop.
```

- `::left::` starts the left column and `::right::` the right one. **Three
  columns** also has `::middle::`.
- Text above the first marker, such as the heading here, goes across the top.
- A column can hold anything a note can: lists, tables, images, code.
- A column with nothing in it keeps its place.
- With no markers at all, the part is drawn as ordinary text.

Notes made for Slidev may use `two-cols` instead. There, everything above
`::right::` is the left column, the heading included. Mahfouz draws that too.

## Pictures {% include since.html v="0.36.0" %} {#images}

With **Image left** or **Image right**, the picture is the first image in the
part. Put it anywhere in the text; it's drawn on its side, and only once:

```markdown
---
layout: image-right
---

## The flat

![The view from the window](/files/window.jpg)

Two rooms and a balcony.
```

You can also name the picture in the part's settings, and leave it out of the
text:

```markdown
---
layout: image-right
image: /files/window.jpg
---
```

With no picture, the part is drawn as ordinary text.

## Where you see it {% include since.html v="0.36.0" %} {#where-it-shows}

| Where | What you see |
|---|---|
| **Preview** | The layout drawn in place, with its name above it (see [below](#preview)) |
| **Published page** | Columns side by side where there's room. On a narrow screen, such as a phone, they stack in reading order. A cover goes from edge to edge |
| **Slides** | One slide for each part |
| **PDF** | One slide for each part. On paper, each part starts a new page and goes on over as many as it needs |
| **Word** | Columns side by side, a picture beside its text, a cover alone on its own page, and a statement large and centered |
| **Quick Look** | Columns, covers and statements. Pictures show as placeholders |

- Colors and fonts come from the note's [theme](/guide/themes/).
- On a [landing page](/guide/page-sections/#landing-pages), the first part is
  always the hero, whatever layout it has. The other parts keep theirs.
- Text you copy and paste into another app, such as Mail, has no settings or
  markers in it, and its columns come one after another.

### In Preview {#preview}

A part with a layout has a label above it: a small picture and the layout's
name.

- Click the drawn part to edit its text. Click somewhere else to draw it
  again.
- Click the label to see the part's settings.
- Links open and checkboxes tick without opening the text.

Some parts stay as text under their label, and the label says why, such as
**Shown as text while it has code**. That's the case for code, HTML, a hero, a
video or audio, a table of contents, suggestions and comments. This is only in
Preview: the page, the slides, the PDF and the Word document still use the
layout. **Shown as text until it has an image** means an image layout has no
picture yet.

A cover or statement that starts with the note's title also stays as text in
Preview.

### Older plugins {#older-plugins}

Slides need the **Slidev presentations** plugin, and a PDF also needs **PDF
export**. **Wide left**, **Wide right** and **Three columns** need Slidev
presentations 1.12.0 or later, and PDF export 1.4.0 or later for a PDF. With
an older one, Mahfouz doesn't present or export the note: it offers
**Update** instead. The other layouts work with older versions, but **Image
left** and **Image right** then show a picture only when the part's settings
name it.

## What's in the file {% include since.html v="0.36.0" %} {#file}

A layout is a few lines of text in your note, so you can also type it.

**The first part's layout is an attribute of the note**, `layout`. An image
layout can have an `image` attribute too:

```markdown
---
layout: image-right
image: files/window.jpg
---
# Trip to Lisbon
```

**Every other part has its settings between two `---` lines**, right where the
part starts. There's no empty line after the first `---`:

```markdown
---
layout: statement
---

We leave on Friday.
```

What doesn't change:

- **A plain `---`** between two parts without a layout is still a line across
  the page.
- **Layouts from other tools stay as they are.** A note with Jekyll's
  `layout: post` looks as it did, and Mahfouz never changes the value.
- **Other text between `---` lines** isn't a layout. `title: Budget` between
  two of them is drawn as Markdown draws it: a line, then a heading.
- **`::left::` and the other markers** are ordinary text in a part with no
  column layout, and inside code.
