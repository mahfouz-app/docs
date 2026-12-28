---
layout: guide
title: "Page sections & landing pages"
since: "0.35.0"
description: "Lay out a published page with a hero, figures, cards, a timeline, tags, buttons and small labels, all written in Markdown."
permalink: /guide/page-sections/
---

Page sections lay out part of a note: a hero with your photo, a row of
figures, a grid of cards, a timeline, groups of tags, buttons, and small
labels above headings. You write them in Markdown, see them drawn in
[Preview](/guide/editor/), and they look the same on the note's [published page](/guide/publishing/). {% include since.html v="0.35.0" %}

A section is a quote whose first line is only a marker, like a
[callout](/guide/markdown/#callouts):

```markdown
> [!STATS]
> - **70+** Engineers led
> - **3x** Faster releases
```

Upper or lower case both work. Other Markdown editors show a section as an
ordinary quote, and so does Mahfouz before 0.35.0.

## Add a section {% include since.html v="0.35.0" %} {#add}

Type `/section` and press **Enter**, then pick one. You can also type its
name, such as `/hero` or `/cards`, or use **Section** in the toolbar's
**Insert** menu. An example is added with its first words selected, ready to
type over.

With lines selected, the toolbar turns them into the section. With the cursor
in a section, picking another changes it, and picking the same one turns it
back into a plain quote.

Click a section in Preview to edit its text, and click outside it to see it
drawn again. Clicking a link in a section opens the link.

- **While you're [suggesting](/guide/track-changes/)**, you can't add a
  section.
- **A section with a suggestion or a comment in it** stays shown as text, so
  nothing under review is hidden.

## The sections {% include since.html v="0.35.0" %} {#sections}

| First line | What goes in it | How it's drawn |
|---|---|---|
| `> [!HERO]` | A picture, a bold line, text, and a line of links | The text beside a round picture, the links as buttons |
| `> [!STATS]` | A list, each item starting with a figure in bold | A row of figures |
| `> [!CARDS]` | A list, each item starting with a title in bold | A grid of cards |
| `> [!TIMELINE]` | Headings, each with a detail line, text and lists | Entries on a line |
| `> [!TAGS]` | A list, each item a label in bold, then `` `inline code` `` | Labelled groups of tags |
| `> [!BUTTONS]` | Links | Buttons, the first one filled |
| `> [!LABEL]` | A few words, right above a heading | Small text in the accent colour |

Anything else you write in a section is drawn as usual, so no text is lost.

### Hero

```markdown
> [!HERO]
> ![Ada](/files/ada.jpg)
>
> **Engineering leader**
>
> I build platform teams.
>
> [Work with me](mailto:ada@example.com) [About](#about)
```

A line with only links becomes buttons. The links can be web addresses,
`[[wikilinks]]` or `#headings` of the same page.

A link to a file in your vault, such as a PDF, shows only its text on the
published page. Link to a web address for a download.

### Cards

```markdown
> [!CARDS]
> - **Platform** Paved roads for 40 teams
> - **[Open source](https://example.com)** Tools I maintain
```

When a card's title is a link, the whole card opens it. A code block in a card
gets a light box behind it.

#### Card labels {% include since.html v="0.35.0" %} {#card-labels}

Put a few words in italics right before a card's title to show them as a small
label above it:

```markdown
> [!CARDS]
> - *People* **Everyone you work with** A person is a note
> - *Tasks* **Due dates, right in the line** A checkbox and a date
```

Italics with no title right after them stay ordinary italics.

#### Card widths {% include since.html v="0.35.0" %} {#card-widths}

Cards share the row equally. To choose their widths, write them after a `|`
on the first line, in the order of the cards:

```markdown
> [!CARDS|1/2 1/2 full]
> - **People** A person is a note
> - **Tasks** A checkbox and a date
> - **Everywhere** Desktop, web and agents
```

- A width is `1/3`, `1/2`, `2/3` or `full`, with spaces or commas between
  them.
- The last width repeats for any cards left, so `[!CARDS|1/2]` puts two in
  every row.
- With more than one list in the section, each list starts from the first
  width again.
- Widths belong to positions, not cards: if you reorder the cards, the widths
  stay where they are.
- On a phone, or anywhere narrow, the cards stack.
- If a width can't be read, all the cards are equal. While you edit the
  section, a note beside its first line lists the widths you can use.

### Timeline

```markdown
> [!TIMELINE]
> ### CTO
> Acme · Austin · 2020–now
>
> - Grew the team from 8 to 70
>
> `Go` `Kubernetes`
>
> ### Director
> Initech · 2016–2020
```

Each heading at the first one's level starts an entry, and the first paragraph
after it is the entry's detail line. A deeper heading stays inside its entry. A line with only inline code is drawn as tags. These
headings aren't listed in a [table of contents](/guide/markdown/#table-of-contents).

### Tags

```markdown
> [!TAGS]
> - **Languages** `Java` `Go`
> - **Data** `Postgres` `Kafka`
```

These are for show: they don't become [tags](/guide/links/) of your vault.

### Label {% include since.html v="0.35.0" %} {#label}

```markdown
> [!LABEL]
> More than notes

## Build it all on Markdown
```

A label is small text above a heading. With the cursor in a heading, picking
**Label** puts it above that heading.

A label isn't part of the heading. It doesn't show in the
[table of contents](/guide/markdown/#table-of-contents), so write headings
that make sense without it.

## Make a landing page {% include since.html v="0.35.0" %} {#landing-pages}

Start a note with its `#` title and put a hero right after it. On the
published page:

- The title moves into the hero.
- The page uses the window's full width.
- Each `#` or `##` heading after it starts a band across the page, and every
  second band is shaded. A [label](#label) right above the heading is in the
  same band.

There's nothing to turn on. In Preview, the title stays on its own line above
the hero and the bands aren't shaded. To have an ordinary page with a hero in
it, put a line of text between the title and the hero. A label above the title, or
between it and the hero, does the same, so put labels above the headings that
come after the hero.

A part of the note with a [layout](/guide/layouts/) is a band of its own. The
first part stays the hero, whatever layout it has. {% include since.html v="0.36.0" %}

On a [custom domain](/guide/custom-domains/) with a sidebar, the bands fill
the column beside it.

## Style sections with a custom theme {% include since.html v="0.35.0" %} {#style}

A [custom theme](/guide/themes/#css)'s CSS can use these
classes:

| Class | What it is |
|---|---|
| `.mf-section` | Any section |
| `.mf-hero`, `.mf-hero-image`, `.mf-lead` | The hero, its picture and its bold line |
| `.mf-stats`, `.mf-figure`, `.mf-label` | The figures, and each one's number and label |
| `.mf-cards`, `.mf-card`, `.mf-card-title`, `.mf-card-label` | The cards, one card, its title and its label |
| `.mf-card-widths` | A list of cards with chosen widths |
| `.mf-card-third`, `.mf-card-half`, `.mf-card-two-thirds`, `.mf-card-full` | A card of each width |
| `.mf-timeline`, `.mf-entries`, `.mf-detail` | The timeline, its entries and an entry's detail line |
| `.mf-tags`, `.mf-tags-label`, `.mf-pills` | The groups of tags, a group's label and its tags |
| `.mf-buttons` | A row of buttons |
| `.mf-heading-label` | A label above a heading |
| `.mf-band`, `.mf-band-alt` | A landing page's band, and a shaded one |

Shorter names work too, beside the ones above: {% include since.html v="0.36.0" %}

| Class | What it is |
|---|---|
| `.hero` | The hero |
| `.card`, `.card-title` | One card and its title |
| `.btn` | One button |
| `.cover`, `.statement` | A part with the Cover or Statement [layout](/guide/layouts/) |
| `.row`, `.col` | A part with columns, and one column |

On a landing page the title is inside the hero, so a rule for
`article > h1` doesn't reach it. Use `.mf-hero h1` as well.
