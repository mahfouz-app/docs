---
id: 6258669d01e947aa938cc8403a8d863f
icon: 🧪
page_image: files/sample.jpg
page_image_as: cover
status: draft
reviewer: ""
topic: testing
tags: [reference, sample]
aliases:
  - Everything note
  - Feature tour
---
# Kitchen sink

Every Markdown feature Mahfouz supports, in one note. #kitchen-sink #reference

To try it, copy this folder (`_includes/kitchen-sink/` in the docs repository) into an empty folder and open that folder as a vault. Mahfouz offers the Mermaid and draw.io plugins the diagrams need.

[TOC]

## Inline formatting

**Bold**, _italic_, ++underline++, ~~strikethrough~~, ==highlight==, `inline code`, H~2~O (subscript), E = mc^2^ (superscript), and a literal \$5 price.

To try **Remove formatting**, select "new" in **the new** _toolbar_ and run it: the bold is split around it. Select the whole line to clear **bold**, ==highlight== and `code` while the [link](https://mahfouz.app), #kitchen-sink tag and [[Sample deck]] wikilink stay.

A [link](https://mahfouz.app), an autolink <https://docs.mahfouz.app>, a bare link https://mahfouz.app/guide/ and address ada@example.com, a wikilink to [[Sample deck]], and one through a folder with its own text: [[people/Ada Lovelace|Ada's note]].

Square brackets that aren't a link stay, as in [draft] or items[0], in the app, on a page and in Word. So do `[[` and `]]` as code, with the words between them, and ```` ```ts ```` shows no spaces around it.

A person mention, @ada, is a pill with the person's name in Preview. In Preview, a click opens Ada's note and Cmd/Ctrl-click opens it in the background; right-click it for her card. [[Clicking]] tries every kind of click. To try `@` before a word, put the cursor before Ada Lovelace here and press `@`.

A link whose label holds a URL goes to its destination, not the label's URL: [see https://mahfouz.app/guide/ in the docs](https://docs.mahfouz.app/guide/). A bare www.example.com and a bare someone@example.com are links too.

A link to a file downloads it, on a published page too: [this site's source, as a .zip](https://github.com/mahfouz-app/docs/archive/refs/heads/main.zip).

To try Backspace in Preview, put the cursor right after [[Sample deck]], **bold**, `code` or ==highlight== and press it: the last visible letter goes and the markup stays. Keep going and the element goes with its markup. Press it at the start of a heading's or quote's text and the line becomes a paragraph. Try it on the line after a horizontal rule, too: the rule goes in one press, and undo brings it back. Delete the inserted text of a suggestion under Track changes and the suggestion goes, author line included. Right after the circle's area formula under Math, Backspace removes the whole formula; click the formula instead to edit its source.

## Headings

### Level 3
#### Level 4
##### Level 5
###### Level 6

## Lists

- Bullet one
- Bullet two
  - Nested bullet
    - Deeper still
- Bullet three

1. First
2. Second
3. Third

- [ ] Plain checkbox
- [x] Checked checkbox
[ ] Checkbox without a bullet

## Tasks

- [ ] Ship the kitchen sink @owahab // 2030-01-14 14:00
- [/] Review code blocks #editor @owahab // 2030-01-15
- [ ] Water the plants // 2030-01-16
- [ ] Check the engine's tables @ada // 2030-01-17
- [ ] Read [[Clicking]] and [the tasks guide](https://mahfouz.app/guide/tasks/) // 2027-06-01
- [x] Fix the toolbar @owahab // 2030-01-10 09:30

## Quotes and callouts

> A plain blockquote.
> It spans two lines.

> [!NOTE]
> A note callout.

> [!TIP]
> Press **Cmd+B** to make text bold.

> [!IMPORTANT]
> An important callout.

> [!WARNING]
> A warning callout.

> [!CAUTION]
> A caution callout.

## Code

```ts showLineNumbers
interface Note {
  id: string;
  title: string;
}

// Titles fall back to "Untitled".
const label = (note: Note): string => note.title || "Untitled";
```

```python
def greet(name: str) -> str:
    return f"Hello, {name}!"
```

A longer block to fold from the rail, collapse, or switch light or dark:

```ts
class Library {
  private notes = new Map<string, Note>();

  add(note: Note): void {
    if (this.notes.has(note.id)) {
      throw new Error(`Duplicate note ${note.id}`);
    }
    this.notes.set(note.id, note);
  }

  titles(): string[] {
    return [...this.notes.values()].map((note) => {
      const title = note.title.trim();
      return title || "Untitled";
    });
  }
}
```

A file extension as the language (`py` shows Python), folding by its
indentation:

```py
def summarize(notes):
    for note in notes:
        if note.title:
            print(note.title)
        else:
            print("Untitled")
```

```text
Plain text, written as text.
```

```
A block with no language.
```

    An indented code block.

## Math

The area of a circle is $\pi r^2$.

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$

## Table

Its columns are aligned left, center and right. In Preview, click a grip for a row's or column's menu, including Align left, center and right. A cell's bold, italic, strikethrough, `code`, links and images render; their Markdown comes back while you edit the cell.

| Feature | Mode | Status |
|:---|:---:|---:|
| Code blocks | Preview | **Done** |
| Math | *Both* | Done |
| Tables | Preview | ~~Planned~~ Done |
| `inline code` | Source | Done |
| [Links](https://mahfouz.app) | Preview | Done |
| Images | ![Team](/files/sample.jpg) | Done |

A blank cell keeps its place: it has its border, and the values after it stay under their own columns.

| Project |  | Language | Stars |
|---|---|---|---|
| Dotfiles | Ada's |  | 111 |
|  |  | Go | 6 |
| Notes | | | |

## Media

![A team around a laptop (photo: Brooke Cagle, Unsplash)](/files/sample.jpg)

An image whose alt text is a URL still shows its own file:

![https://example.com/photo]((/files/sample.jpg)

## Diagrams

```mermaid
graph LR
  A[Vault] --> B[Index]
  B --> C[Editor]
  C -->|save| A
```

```drawio
<mxfile><diagram name="Page-1"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="Mahfouz" style="rounded=1;whiteSpace=wrap;" vertex="1" parent="1"><mxGeometry x="40" y="40" width="120" height="60" as="geometry"/></mxCell></root></mxGraphModel></diagram></mxfile>
```

With the Excalidraw drawings plugin on, this block draws as a drawing, and publishing the note turns it into an image:

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://mahfouz.app",
  "elements": [
    {"id": "box", "type": "rectangle", "x": 40, "y": 40, "width": 160, "height": 70, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "#a5d8ff", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "roundness": {"type": 3}, "seed": 1, "version": 1, "versionNonce": 1, "isDeleted": false, "boundElements": [{"type": "text", "id": "label"}], "updated": 1, "link": null, "locked": false},
    {"id": "label", "type": "text", "x": 80, "y": 62, "width": 80, "height": 25, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "roundness": null, "seed": 2, "version": 1, "versionNonce": 2, "isDeleted": false, "boundElements": null, "updated": 1, "link": null, "locked": false, "text": "Mahfouz", "fontSize": 20, "fontFamily": 1, "textAlign": "center", "verticalAlign": "middle", "containerId": "box", "originalText": "Mahfouz", "autoResize": true, "lineHeight": 1.25}
  ],
  "appState": {"viewBackgroundColor": "#ffffff", "gridSize": null},
  "files": {}
}
```

## Track changes and comments

Meet on {~~Monday~>Tuesday~~}{>>@owahab · 2026-10-12<<} at {++10 am++}{>>@owahab · 2026-10-12<<}{--noon--}{>>@owahab · 2026-10-12<<}.

{==This sentence has a comment thread.==}{>>@owahab · 2026-10-12 · edited · Is this clear enough now?<<}{>>@agent · 2026-10-12 · Yes, it reads fine.<<}{>>@owahab · 2026-10-13 · edited\ · is how this reply begins, but it was never edited, so it shows no (edited).<<}

{==A second thread==}{>>@owahab · 2026-10-13 · Right below the first, so their cards in the comment margin stack. @ada, this one runs long on purpose: a card shows only the first three lines of its first comment, and the open thread cuts a comment off after six lines behind Show more, so this sentence keeps going for a while about cards, readers and loops until it is well past six lines in the thread's narrow column, which is about as wide as a sticky note and not much more.<<}{>>@ada · 2026-10-14 · Noted.<<} starts here.

{====}{>>@owahab · 2026-11-16 · client:hwClient_1 · Picked up by an integration through the API: the client marker stays hidden.<<}{>>@ada · 2026-11-16 · client\:not-a-marker · was typed by hand, so it shows as text.<<} A point thread, as the API adds one to a row.

{==This thread is resolved.==}{>>@owahab · 2026-10-12 · Should the meeting move?<<}{>>@ada · 2026-10-12 · Yes, to Tuesday.<<}{>>@owahab · 2026-10-13 · Done.<<}{>>✓@owahab · 2026-10-13<<} It has no card in the margin; find it under Resolved in the sidebar's Comments.

## People

Ask @ada about the engine: a mention of the person in the vault's [[People]] database. Her note lists every mention of her under its text, one row per block: the quote, list item, long paragraph, heading and table row below.

> Notes from a call with @ada: the engine reads its cards in order,
> and @ada wants the **loop cards** checked before the next run.

- Send @ada the `tables.csv` export
- Mail @ada at ada@example.com, or post it at https://mahfouz.app
- Not mentions of her, so Change handle leaves them alone: `@ada` in code, @ada/engine and @adam
- Book the room for Thursday

Export this note to Word with **People: As names**: every @ada above becomes Ada Lovelace, and @adam, who isn't in People, becomes adam. The code, the email address, the URL and @ada/engine stay as written. **Tags: Without #** turns #kitchen-sink into kitchen-sink the same way.

The card reader needs a proper check before the next run. The engine reads its cards strictly in order, one at a time, so a single card punched in the wrong place sends every later result to the wrong column, and nobody notices until the printed tables disagree with the ones worked out by hand. @ada has written down, in [the run log](https://mahfouz.app), how a loop runs the same operation cards again with new variables, and _that_ is exactly where one misplaced card does the most damage. Until her steps have been read, keep each deck in its own box, label every card with the date it was punched, and don't reorder anything, however obvious the fix looks.

### Questions for @ada

| Topic | Owner | Notes |
|---|---|---|
| Card reader | @ada | Add a slide to [[Sample deck]] |
| Mill | Charles | Fine as is |

## Slides

[[Sample deck]] is a child note written as slides.

## Database

The [[Reading list]] below is a database: its rows are this note's child notes.

---

Text after a horizontal rule (also a slide break).
