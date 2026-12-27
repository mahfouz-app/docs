---
id: 6b0e4d1f7c2a4c58a93f5e8d20b7c641
---
# Keys, badges, link names and fold-outs

Press <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>P</kbd>, or <kbd>&#91;</kbd> in a row with `code` and **<kbd>Esc</kbd>** in bold.

An unclosed <kbd>key and one <kbd class="big">with an attribute</kbd> show as plain text.

[TOC]

## A named heading [Since 0.35.0](heading_links.md#try-them "badge") {#v0.35.0}

The badge isn't in the contents above, and neither is the name. Links here: [by name](#v0.35.0), [by its text](#a-named-heading), [[#v0.35.0]].

A badge whose link goes nowhere: [Beta](no_such_note.md "badge").

## Named heading

Its own text would be `#named-heading`; the next one takes that name, so [this link](#named-heading) lands there.

## Another heading {#named-heading}

A tag in a heading is a tag, a name isn't: the note has the tag #sink-tag and no other.

## Fold-outs

<details>
<summary>A fold-out, closed on a page &amp; open in Preview</summary>

Any **Markdown**:

- a list
- with <kbd>Enter</kbd>

### A heading inside {#inside-a-fold}

A link from outside [opens it](#inside-a-fold).

<details open>
<summary>One in another, open from the start</summary>

Inner text.

</details>

</details>
<details>
<summary>A second one, right under the first</summary>

Text.

</details>

> <details>
> <summary>In a quote it doesn't fold</summary>
> but its text shows
> </details>

<div>Text in any other HTML block is left out of a page.</div>
