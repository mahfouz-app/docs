---
id: 38e7a9f3297940a9be13ba85b74e894b
layout: cover
theme: custom:analytical-engine
---
# Layouts

One note, every layout. This first part is a cover: its layout is the note's own `layout` attribute.

---
layout: two-cols-header
---

## Two columns

This line is above the columns.

::left::

**Left**

- [ ] A checkbox to tick in Preview
- [x] A ticked one

::right::

**Right**

A link to [[Dune]], and `code` in a line.

---
layout: wide-left
---

## Wide left

::left::

The left column has two thirds of the width, for the main text.

::right::

The right one has a third.

---
layout: wide-right
---

## Wide right

::left::

A third.

::right::

Two thirds.

| Card | Holds |
| --- | --- |
| Operation | What to do |
| Variable | What to do it to |

---
layout: three-cols
---

## Three columns

::left::

One

::middle::

Two

::right::

Three

---
layout: image-left
image: /files/sample.jpg
---

## Image left

The picture is named in the part's settings.

---
layout: image-right
---

## Image right

![A team around a laptop](/files/sample.jpg)

With no `image` setting, the part's first image is the picture.

---
layout: statement
---

The Engine weaves algebraic patterns.

Smaller text under the statement.

---
layout: two-cols
---

## Slidev's own two columns

With `two-cols` everything above the marker is the left column, the heading too.

::right::

The right column.

---

## A single column

No settings, so this part has no layout. The parts on both sides have one, so the two `---` lines around this part show no rule.

---
layout: two-cols-header
---

## Columns with code

In Preview this part stays text under its label, since it holds code. On its page the columns are drawn, and the marker inside the code stays as written.

::left::

```md
::right::
```

::right::

The real right column.

---
layout: three-cols
---

## An empty column

::left::

The middle one is empty and keeps its place.

::middle::

::right::

Last.

---
layout: image-left
---

## No picture yet

An image layout with no image is drawn as text.

---

::left::

A marker in a part with no layout is text.

---

This line sits between two plain rules, drawn as rules.

---
title: Budget
---

The lines above name no layout, so on a page they're what Markdown makes of them: a rule, then `title: Budget` as a heading underlined by the second one.

---
layout: post
---

`post` isn't one of these layouts, so it's left alone the same way.
