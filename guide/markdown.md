---
layout: guide
title: "Markdown"
since: "0.2.0"
description: "The Markdown syntax Mahfouz understands, from headings and links to tables."
permalink: /guide/markdown/
---

Everything below is plain Markdown (GitHub-style) that Mahfouz recognizes and
renders specially:

| Syntax | Result |
|---|---|
| `# `, `## `, `### ` (up to 6) | Heading levels 1–6 |
| `**bold**` | **Bold** |
| `_italic_` | _Italic_ |
| `~~strikethrough~~` | ~~Strikethrough~~ |
| `` `inline code` `` | Inline code |
| `==highlight==` | Highlighted text |
| `~sub~` | Subscript |
| `^sup^` | Superscript |
| `- `, `* `, `+ ` at line start | Bullet list |
| `1. ` at line start | Ordered list (auto-renumbered) |
| `[ ] `, `[x] `, `[] ` at line start | Checkbox (click to toggle) |
| `> ` at line start | Blockquote |
| `> [!NOTE]` as a quote's first line (also `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`) | Callout (see [Callouts](#callouts)) |
| `> [!HERO]` as a quote's first line (also `STATS`, `CARDS`, `TIMELINE`, `TAGS`, `BUTTONS`, `LABEL`) | Page section (see [Page sections](/guide/page-sections/)) {% include since.html v="0.35.0" %} |
| `---` on its own line | Horizontal rule **and** a page/slide break (see [Presenting](/guide/slides/)). It starts a new part, which can have its own [layout](/guide/layouts/) {% include since.html v="0.36.0" %} |
| `layout: cover` between two `---` lines | The layout of the part that starts there (see [Page layouts](/guide/layouts/#file)) {% include since.html v="0.36.0" %} |
| `::left::`, `::middle::`, `::right::` alone on a line | Where a column starts, in a part with columns (see [Columns](/guide/layouts/#columns)) {% include since.html v="0.36.0" %} |
| <code>&#96;&#96;&#96;</code> fenced block | Code block, syntax highlighted (see [Code blocks](#code-blocks)) |
| `$x^2$`, `$$…$$` | Math, inline or on its own lines (see [Math](#math)) |
| `[TOC]` on its own line | Numbered table of contents (see [Table of contents](#table-of-contents)) |
| `[text](url)` | Link |
| `<https://example.com>` | Bare autolink |
| `[[Note Title]]` | Wikilink to another note by title |
| `[[folder/Note Title\|text]]` | Wikilink to a note in a folder, shown as "text" |
| `<kbd>Enter</kbd>` | A key (see [Keys](#keys)) {% include since.html v="0.35.0" %} |
| `[text](url "badge")` | A badge (see [Badges](#badges)) {% include since.html v="0.35.0" %} |
| `## Title {#name}` | A heading with a link name (see [Link names](#link-names)) {% include since.html v="0.35.0" %} |
| `<details>` with a `<summary>` | A fold-out (see [Fold-outs](#fold-outs)) {% include since.html v="0.35.0" %} |
| `#tag` | Tag (filterable in the Sidebar) |
| `![alt](path)` alone on a line | Embedded image/video/audio, auto-detected from the file extension |
| GitHub-style pipe table (`\| a \| b \|` rows with a `---` separator row) | Interactive table in Preview mode |
| YAML frontmatter (`---` fenced block at the very top) | Note metadata: `id`, `bookmarked`, `external_images`, and any custom attributes you add |

## Callouts

A callout is a blockquote whose first line is only a marker. It uses the
same syntax as GitHub's alerts, so a vault pushed to GitHub renders its
callouts there too:

```markdown
> [!TIP]
> Press **Ctrl+B** (**Cmd+B** on a Mac) to make text bold.
```

There are five types: `NOTE`, `TIP`, `IMPORTANT`, `WARNING` and
`CAUTION`. Upper or lower case both work. In Preview mode a callout shows
as a tinted box with the type's icon and name. A marker followed by other
text, an unknown type, or a quote inside a list stays a plain blockquote.

To insert one, open the toolbar's **Callout** menu and pick a type. With the cursor inside a callout, picking another type
changes it, and picking its own type turns it back into a plain quote.
A callout at the top of a note isn't the note's title: the title comes
from the line after it.

## Code blocks

Put code between two lines of three backticks, with its language after the
opening ones:

````markdown
```ts
const total = items.reduce((sum, item) => sum + item.price, 0);
```
````

You can also insert one with **Code block** in the toolbar's **Code**
menu or `/code` in the [slash menu](/guide/slash-menu/). On an empty line it adds
an empty block with the cursor in it. With text selected (or on a line with
text), it puts those lines in a block, and inside a block it turns the block
back into plain lines. Type the opening backticks and the language and
press <kbd>Enter</kbd>: the closing backticks are added below and the cursor
goes between them, so the block ends there instead of taking in the rest of
the note. {% include since.html v="0.13.0" %}

A code block shows as a card, highlighted for its language. In Preview mode
the backticks stay hidden, even while you edit the code
{% include since.html v="0.13.0" %}, and the cursor steps over them.
<kbd>Backspace</kbd> in an empty block removes the block. The card's
header shows a collapse chevron and the language, and pointing at the block
shows its buttons:

- The chevron at the left collapses the block to its header and its line
  count ("· 12 lines"), or expands it again. {% include since.html v="0.13.0" %}
- The language button shows the block's language. Click it to pick another
  from the **Language** menu, which you can search. {% include since.html v="0.13.0" %}
- The moon or sun button shows this one block dark or light, whatever the
  note's appearance. {% include since.html v="0.13.0" %}
- The line-numbers button numbers the block's lines, or stops numbering them.
- **Copy code** copies the whole block's code, without the backticks, even
  while it's collapsed or folded.

Picking a language rewrites only the word after the opening backticks, so
`showLineNumbers` and anything else after it stay. The change is never a
suggestion, even in Suggesting mode, and one undo takes it back. A block
written as `text` (or with no language) shows **Plain text**, and a file
extension works as a language too: `py` is Python, `rs` is Rust.
{% include since.html v="0.13.0" %}

Collapsing a block and switching it light or dark are remembered on this
device only, for that note. They aren't written to the note, so they don't
sync, aren't committed, and collaborators see the block as it is.
{% include since.html v="0.13.0" %}

Line numbers are kept in the note itself, as `showLineNumbers` after the
language (<code>&#96;&#96;&#96;ts showLineNumbers</code>), so they show for
everyone you share the note with. You can also type it yourself. A block
with no language gets `text` as its language when you number it. Switch to
Source mode to see and edit its backticks.
{% include since.html v="0.13.0" %}

When a code block is the last thing in a note, press <kbd>↓</kbd> on its
last line of code, or click below the text, to start a new line under the
block. Pressing <kbd>Enter</kbd> inside the block only adds lines of code.
{% include since.html v="0.13.0" %}

With the cursor in a block, <kbd>Shift</kbd><kbd>F10</kbd> (or
<kbd>Mod</kbd><kbd>.</kbd> {% include since.html v="0.20.0" %}, or the
<kbd>Menu</kbd> key) opens the block's actions as a menu: Language…,
Collapse block, the light or dark switch, Line numbers and Copy code.
{% include since.html v="0.13.0" %}

### Blocks a plugin draws {% include since.html v="0.21.0" %} {#blocks-a-plugin-draws}

A [plugin](/guide/plugins/#what-a-plugin-adds) can say it draws blocks in
a language, such as ```` ```mermaid ```` or ```` ```excalidraw ````. With
that plugin on, such a block shows as the plugin draws it, a diagram for
example, instead of as code, and it's
[published as an image](/guide/publishing/#diagrams). If the plugin is
installed but off for the vault, the block shows a card that offers to turn
it on.

### Folding code {% include since.html v="0.13.0" %} {#folding-code}

In Preview mode, pointing at a code block shows a chevron in the rail
beside the line numbers on each line where a region starts: a function, a
class, an object or an indented section. Click it to fold that region to
its first line and a "…", and click it again to unfold it. Languages without
their own folding rules fold by indentation.

Folds are temporary: switching the note to Source mode, picking a new
language for the block, or reloading unfolds them. The fold keys act only
with the cursor on a line of code in Preview, and do nothing elsewhere:

| Shortcut | Action |
|---|---|
| <kbd>Cmd</kbd><kbd>Alt</kbd><kbd>&#91;</kbd> on a Mac, <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>&#91;</kbd> elsewhere | Fold the region at the cursor |
| <kbd>Cmd</kbd><kbd>Alt</kbd><kbd>&#93;</kbd> on a Mac, <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>&#93;</kbd> elsewhere | Unfold it |
| <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>&#91;</kbd> | Fold every region in the block |
| <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>&#93;</kbd> | Unfold every region in the block |

## Math

Write math in LaTeX between dollar signs: `$…$` for math inside a
sentence, `$$…$$` for a formula on its own lines.

```markdown
The area of a circle is $\pi r^2$.

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$
```

So that prices don't turn into math, the rules are Pandoc's:

- A `$` followed by a space doesn't start math.
- The closing `$` must come right after a non-space character, and
  mustn't be followed by a digit.
- `\$` is a literal dollar sign.

Math is rendered in Preview mode and on
[published pages](/guide/publishing/). In Preview, a formula is one object.
{% include since.html v="0.20.0" %}

- <kbd>Backspace</kbd> after a formula, or <kbd>Delete</kbd> before one,
  removes the whole formula.
- With the cursor at its edge, the formula stays drawn.
- To edit its source, click the formula (the cursor lands just inside the
  opening `$`), or press <kbd>Left</kbd> or <kbd>Right</kbd> at its edge to
  step inside.
- <kbd>Up</kbd> and <kbd>Down</kbd> pass over it, and
  <kbd>Shift</kbd> with an arrow key selects it whole.

A formula on its own lines is a block: a click on it shows its source to
edit, and pointing at it shows **Edit**, **Copy** and **Delete** (see
[Clicking in Preview](/guide/editor/#clicking-images-and-diagrams)).
{% include since.html v="0.20.0" %}

A horizontal rule, a table, an image card, an embed or a table of contents
is a block too: in Preview, <kbd>Backspace</kbd> at the start of the line
with text after it deletes the whole block in one press, and undo brings it
back. On an empty line after one, Backspace deletes only that line (see
[the editor](/guide/editor/)). {% include since.html v="0.20.0" %}

## Table of contents

A line holding only `[TOC]` (or `[[_TOC_]]`) shows a numbered **Contents**
list (1., 1.1., 2.…) of the note's headings, each linking to its
section. Every heading is listed except the title, a level 1 heading on the
note's first line, and headings inside quotes or lists. Numbers follow the
heading levels, counted from the shallowest level listed, and a skipped
level counts as 0: a level 4 heading straight under a level 2 one is
1.0.1. {% include since.html v="0.14.0" %} It shows in Preview mode, where clicking an entry jumps to the
heading, and on [published pages](/guide/publishing/). In Preview, the
heading's line stays shaded until you click, type or move the cursor. A
click anywhere else on the list shows the `[TOC]` line to edit, and
pointing at it shows **Edit**, **Copy** and **Delete**. {% include since.html v="0.20.0" %} With
no headings, Preview shows **No headings yet** and a published page shows
nothing. {% include since.html v="0.20.0" %} From the keyboard, <kbd>↓</kbd>
from the line above moves into the list; <kbd>↑</kbd> and <kbd>↓</kbd>
move between entries, and <kbd>Enter</kbd> jumps to one (see [Block
widgets](/guide/keyboard-writing/#block-widgets)).

## Heading numbers {% include since.html v="0.14.0" %} {#heading-numbers}

**Number headings**, at the bottom of the toolbar's Heading menu
{% include since.html v="0.15.0" %} (or `/number` in the
[slash menu](/guide/slash-menu/), or the command palette), numbers the note's
headings with the same numbers its table of contents uses: the
first section is 1., its first subsection 1.1., the next section 2., and
so on. The title on the first line stays unnumbered. In Preview the number
comes before each heading; in Source it sits in the left margin, so the
text doesn't move while you type. The [outline](/guide/editor/) shows the
numbers too, and so does the [published page](/guide/publishing/).

The numbers are drawn on screen, never written into the note: links to a
heading and exports are unchanged. The setting is the note's
`heading_numbers: true` [attribute](/guide/attributes/), so it travels with
the note to collaborators and other devices. Choose **Number headings**
again to turn it off.

## Link names {% include since.html v="0.35.0" %} {#link-names}

A link to a heading goes by the heading's text, so it breaks when you reword
the heading. Give the heading a name of its own and the link stays good:

```markdown
## What's in the menu {#menu-items}

See [the commands](#menu-items).
```

- A name is letters, digits, `-`, `_` and `.`, in `{#…}` at the end of the
  heading, after a space.
- Link to it from this note with `#menu-items`, or from another with
  `[the commands](slash_menu.md#menu-items)` or `[[Slash menu#menu-items]]`.
- Links by the heading's text keep working. If a name is the same as another
  heading's text, the link goes to the heading with the name.
- In Preview the name is hidden until the cursor is on the heading. It's never
  shown in the outline, a table of contents or a published page, and it isn't
  a tag.
- The heading a note opens with can't have one: a link to the note already
  goes there. The braces stay as text.

Names that start with `mf-`, `mf_` or `q-` are used by published pages, so
they stay as text too.

## Keys {% include since.html v="0.35.0" %} {#keys}

Write a key between `<kbd>` and `</kbd>`, one pair for each key:

```markdown
Press <kbd>Ctrl</kbd><kbd>Enter</kbd> to follow a link.
```

Preview and published pages draw each as a keycap. A Word document shows it in
the code font. Keep both tags on one line, with nothing else in the opening
one; otherwise the text shows without a keycap.

## Badges {% include since.html v="0.35.0" %} {#badges}

A badge is a small pill beside a heading or a line, such as the version
something arrived in. It's a link titled `"badge"`:

```markdown
## Folding code [Since 0.13.0](changelog.md "badge")
```

Clicking it follows the link. If the link goes nowhere on a published page
(say, the note it names isn't published), the pill still shows. A badge in a
heading isn't part of the heading's name, so it's left out of the outline,
tables of contents and links to the heading. Other Markdown editors show it as
an ordinary link.

## Fold-outs {% include since.html v="0.35.0" %} {#fold-outs}

A fold-out hides details behind a title. It's written as on GitHub, with a
blank line after the title and before the end:

```markdown
<details>
<summary>Why is a command dimmed?</summary>

Images need an open note. **Any Markdown** works here.

</details>
```

A published page starts it closed, and a reader opens it from its title. Write
`<details open>` to start it open. A link to a heading inside opens it in
current browsers.

In Preview a fold-out is a box that starts open, so you can edit what's in it.
Its arrow closes and opens it on your screen only: nothing is written to the
note. Following a link into a closed one, or finding a match there, opens it.
Click the title to edit it. The `<details>` and `</details>` lines show while
the cursor is on them, and dragging a fold-out moves all of it.

Preview draws a fold-out when its tags are on lines of their own, as above. In
a quote, a callout or a list, or without its `</details>`, it doesn't fold:
its title and text show in place. Fold-outs can hold others.

Keys and fold-outs are the only HTML that Mahfouz draws. Any other tag is left
out of published pages, and so is the text of a block of HTML such as
`<div>…</div>`.

## Tables

Insert one via the toolbar's **Table** button (a hover grid, minimum 8×8,
that grows as you approach its edge; pick rows × columns, it shows the
size as you hover). In Preview mode a table is always a live, editable
grid instead of raw pipe syntax:

- Click a cell to edit it inline; **Tab**/**Shift+Tab** moves between
  cells (Tab at the last cell adds a new row); **Enter** commits the cell.
- Hover the bottom or right edge for a **+** button to add a row or column.
- Each column header and each body row has a grip. Drag a grip to move
  its column or row, or click it for a menu:
  - **Row:** **Insert row above**, **Insert row below**, **Move row up**,
    **Move row down** and **Delete row**.
  - **Column:** **Insert column left**, **Insert column right**, **Move
    column left**, **Move column right**, **Align left**, **Align center**,
    **Align right** (the current alignment is checked) and **Delete
    column**. Alignment writes `:---`, `:---:` or `---:` under the header.

  An item that can't be used is dimmed and says why, such as "Already
  first" or "A table needs a column". Grips show on one-row and one-column
  tables too; the header row has no row grip. Each action is one undo.
- <kbd>Shift</kbd><kbd>F10</kbd>, <kbd>Mod</kbd><kbd>.</kbd> {% include since.html v="0.20.0" %}
  or the <kbd>Menu</kbd> key in a cell opens
  the same items for its row and column in one menu (a header cell gets the
  column items only). When the menu closes, you're back in the cell.
  {% include since.html v="0.20.0" %} The menu starts with **Wrap text**
  (checked when it's on), then **Convert to database…** where the table
  offers it. The wrap toggle and the **+** buttons also answer
  <kbd>Enter</kbd> and <kbd>Space</kbd>.
- While Suggesting, and in a read-only note, the table can't be edited:
  there are no grips, **+** buttons or menus.
