---
layout: guide
title: "Themes"
since: "0.36.0"
description: "Give your published pages, slides, PDFs and Word files one look: colors, logo, fonts, a header and footer, and page setup."
permalink: /guide/themes/
---

A theme is one look for everything a note becomes: its published page, its
slides, its PDF and its Word file. Pick a theme for a note, or one default
for the whole vault, and all four follow it.

Mahfouz comes with five themes, and you can make your own with your logo,
colors and fonts. A theme doesn't change how the note looks while you write.

| Theme | On a page | On slides |
|---|---|---|
| **Default** | Clean, always light | Clean, always light |
| **Essay** | Long-form serif | Serif |
| **Docs** | Side navigation, light or dark with the reader | Plain slides |
| **Journal** | Posts by date, light or dark with the reader | Warm slides |
| **Mono** | Monospace, always dark | Monospace, dark |

## Pick a theme {% include since.html v="0.36.0" %} {#pick}

**For a note**, click the theme's name on the [toolbar](/guide/toolbar/) (the
button with the palette) and choose one. In a narrow window, open the
**Page** menu first, then **Theme…**. On a phone, open the note's **⋯** menu
and tap **Theme**.

- **Vault default** follows the vault's theme, named beside it. It's what a
  note uses until you pick something else.
- **The built-in themes and your own** are listed under it.
- **No theme on slides** shows for a note that's a deck. It keeps the slides
  plain, while the page, the PDF on paper and the Word file keep their theme.
  Picking a theme turns it off again.
- **Edit themes…** opens **Vault Settings → Themes**.

If the note is published, the menu says so, because the pick changes its page
too: at once when the page is [kept up to
date](/guide/publishing/#keeping-the-page-up-to-date), otherwise when you
update it.

You can pick a theme in these places too:

| Where | What it changes |
|---|---|
| **Theme** in the [publish dialog](/guide/publishing/#publish-a-note) and in **Page settings** | The note's theme |
| **Theme** in [Site settings](/guide/custom-domains/#site-theme) | The home page's theme, which the pages under it follow |
| **Theme** in the [Export dialog](/guide/notes/#exporting) | Only the file you're exporting. Nothing is saved in the note |

The first two show **Inherit** in place of **Vault default**. For a published
page, it means: use the theme of the nearest published note above this one
that has a theme, and the vault's default if there's none. Slides, PDFs and
Word files skip the notes above and go straight to the vault's default.

The pick is stored as the note's `theme` attribute, such as `theme: docs`, or
`theme: custom:acme` for a theme of your own. With no `theme` attribute, the
note follows the default. If the attribute names a theme this vault doesn't
have, the note uses the default and the menu says why.

## The vault's default {% include since.html v="0.36.0" %} {#default-theme}

Open **Vault Settings → Themes**, click **⋯** on a theme's card and choose
**Use as default**. The card then says **Vault default**. Everyone with the
vault gets the same default.

It's used by every published page and every deck with no theme of its own,
and by PDF and Word files. Pages kept up to date change at once. The others
show as out of date until you update them.

**Until you choose a default, slides and files stay plain.** With the default
left on **Default**, a deck has no design, and a PDF or Word file looks as it
always has. To give one note Default's own design, pick **Default** for that note.

## Make your own theme {% include since.html v="0.36.0" %} {#make}

1. In **Vault Settings → Themes**, click **New theme**.
2. Give it a **Name**.
3. Choose what to **Start from**: one of the five built-in themes, or one of
   two slides looks, **Midnight** (navy) and **Gradient** (a colored cover).
   Pages of a theme made from a slides look start from Default.
4. Click **Create**. The theme opens for editing.

The page shows every theme as a card, with a small picture of a page and a
slide. Your own themes also say how many pages and decks they draw. A card's **⋯** menu has:

- **Edit…**, for your own themes.
- **Use as default**.
- **Duplicate**, which makes a copy to change. Duplicate a built-in theme to
  make your own version of it.
- **Delete…**, for your own themes ([below](#delete)).

A vault can hold 100 themes of its own.

### The editor {% include since.html v="0.36.0" %} {#editor}

The editor has four tabs, **Brand**, **Page setup**, **Slides** and
**Advanced**, with a live preview beside them (above them on a phone).

- **Nothing changes until you click Save.** Leaving with unsaved changes asks
  first. If something can't be saved, the editor says which tab to fix.
- **What the preview shows**: choose **Page**, **Slides**, **PDF** or
  **Word** above it, or go from one to the next with the arrows.
- **Which note it shows**: pick any note of the vault to see it in the theme.
  It starts with a note that uses the theme, or with sample text.
- **Light and dark**: for a page that follows its reader, switch between them.
- **It's close, not exact.** Lines can break elsewhere in Word, long notes
  show their first pages only, and Google fonts aren't loaded in the preview.
- **If the theme's file changes while you edit it**, on another device for
  example, choose **Use the file's version** or **Keep mine**.

When you save, pages that use the theme and are kept up to date are updated.
The others show as out of date.

## Brand {% include since.html v="0.36.0" %} {#brand}

Your brand is used everywhere the theme is.

- **Name**: the theme's name in the menus.
- **Based on**: the built-in theme yours starts from. What you leave empty
  comes from it.
- **Primary color**: the color of links, buttons and other accents, and of
  the headings in Word files. Type a hex color, such as `#2563eb`, or click
  the swatch to pick one. It's left out where it would be hard to read, and a
  note under the field says so.
- **Logo**: a PNG, JPEG, GIF, WebP or SVG image of up to 256 KB. **Choose
  file…** copies it into the vault's `files/` folder when you save.
- **Dark logo**: a second logo for dark pages, so a dark logo doesn't
  disappear on a dark header. It's used only beside a logo.
- **Font**, **Heading font** and **Code font**: search the list, type the name
  of any [Google Fonts](https://fonts.google.com) family, or use **Choose a
  font file…** for a `.woff2` file of up to 1 MB. With no heading font,
  headings use the font.

**Google Fonts load from Google.** When someone opens your site, or you
present or export a PDF, the font is fetched from Google, which sees that
computer's IP address. To avoid it, use a `.woff2` file: it's kept in your vault. See
[Privacy](/privacy/#google-fonts-in-slides-templates).

**In Word**, a font is only named, not included: a computer without it shows
another one. Word can't use a `.woff2` file at all, so the file uses the next
font in line, and the export says so.

**A note's own [Font](/guide/attributes/) wins** over the theme's.

## Header and footer {% include since.html v="0.36.0" %} {#header-and-footer}

In **Page setup**, add a header and a footer for slides, PDFs and Word files.
Websites don't use them: a site has its own
[menu and footer](/guide/custom-domains/#site-settings).

Each can be written in the theme or taken from a note.

**Write** it with **Bold**, **Link**, **Image…** and **Field**:

- **Columns**: choose one, two or three. Two sit left and right; three sit
  left, middle and right. Going back to fewer joins the text, so nothing is lost.
- **Fields** fill in when the file is made. Type <kbd>&#123;</kbd> to list
  them: `{title}` is the note's title, `{page}` the page or slide number,
  `{total}` how many there are, and `{today}` the date. Your vault's own
  [fields](/guide/fields/) work too.

**From a note** uses a note's text, without its title. That suits a letterhead
you want to edit like any other note, or share between themes. Choose the
note, or make one with **New note**. One column can be a note as well: write
only its link there, such as `[[Letterhead]]`.

What happens to that note later:

| If you… | The header or footer… |
|---|---|
| Rename or move it in Mahfouz | Follows it |
| Rename its file outside Mahfouz | May lose it. Choose the note again |
| Delete it | Isn't shown. Mahfouz tells you before you delete, and restoring the note brings it back |
| [Encrypt](/guide/encryption/) it | Isn't shown |
| Leave a comment or a suggestion in it | Leaves them out. A suggestion shows once you accept it |

Using a note as a header doesn't publish it.

**Keep them short.** A header or footer can take up to a third of the page,
and the two together up to half. The end of a taller one is cut off; the
preview shows it, and so does the export.

**Logo** chooses the corner for the theme's logo: **Top left**, **Top right**
(the usual one), **Bottom left** or **Bottom right**.

**One note can have its own.** Give it a `header` or `footer` attribute, with a
line of text or a link to a note, and it replaces the theme's. `none` leaves
that side out.

### First page {% include since.html v="0.36.0" %} {#first-page}

Page 1, and a deck's first slide, look like the rest until you change them
under **First page**:

- **Header and footer**: turn it off to leave them, and the theme's logo, off
  page 1.
- **Logo**: a different one for page 1.
- **Background** and **Text**: its own colors. **Add property** has more, such
  as a background image.
- **Remove first page** goes back to the same look as the other pages.

**In a PDF on paper**, when the note's first
[part](/guide/layouts/#parts) is longer than a page, the colors, the background
and the other properties stay for all of that part's pages, so its text can
always be read. The header and footer switch and the logo are for page 1 only.

Word can't color one page only. From **First page** it uses just the header and
footer switch and the logo. For a single note, the attribute `title_slide: true` leaves the header and footer off page 1.

## Page setup {% include since.html v="0.36.0" %} {#page-setup}

Under **Paper**, set the page for Word files and for PDFs on paper:

| Setting | Choices | Unless you change it |
|---|---|---|
| **Paper** | **A4** (21 × 29.7 cm), **A5** (14.8 × 21 cm), **US Letter** (21.59 × 27.94 cm), **US Legal** (21.59 × 35.56 cm), or **Custom**, from 5 to 55.88 cm a side | A4 |
| **Orientation** | **Portrait** or **Landscape** | Portrait |
| **Margins** | **Normal** (2.5 cm), **Narrow** (1.25 cm), **Wide** (4 cm), or **Custom** for each side | Normal |
| **Gutter** | Extra space on the left, for binding | 0 cm |

The margins and the gutter have to leave at least half of the page for text.

A note's own **Orientation**, set on its toolbar, wins over the theme's. The
[Export dialog](/guide/notes/#exporting) can change all four for one file.

**Long text goes on over the next page**, in Word and in a PDF on paper. In a
PDF, each `---` in the note starts a new page too. See
[Long text in a PDF](/guide/notes/#export-cut-off). The PDF preview here shows
the first two pages and says how many there are. With a Slidev presentations
older than 1.13.0 it cuts the text, as that version does, and offers the
update.

## Slides {% include since.html v="0.36.0" %} {#slides}

Slides use your brand, header and footer already. The **Slides** tab is for
what only slides have.

**All slides** has a **Background**, a color or a gradient, and a **Text**
color. Left on **Automatic**, the text is a color that's readable on the
background. **Add property** has the rest:

- **Colors**: headings, links, muted text, a second accent, code and tables.
- **Background image**: the image, its size, position and opacity, and an
  overlay that keeps text readable.
- **Decoration** ([below](#decorations)).

**Layouts** changes one kind of slide. Click **Add layout**, choose one such
as **quote**, and add only what's different: the rest comes from **All
slides**. A layout can also have its own fonts and logo. The card says how many
slides use that layout. **Remove layout**
takes your changes away. To choose a slide's layout in a note, see
[Page layouts](/guide/layouts/).

The first slide is under **Page setup**, in [First page](#first-page).

A value Mahfouz can't use is marked **Not applied** and kept as you typed it.

### Decorations {% include since.html v="0.36.0" %} {#decorations}

A decoration is one shape, such as a wave or a corner, drawn on the slides.
Choose **Add property**, then **Decoration**, and pick an SVG file with
**Choose SVG…**. Then set:

- **Position**: one of nine places, or **Fill** for the whole slide.
- **Size**: a share of the slide's width, 30% unless you change it.
- **Opacity**: from 0 to 1.
- **Layer**: **Behind text** or **In front**. The header, footer and logo
  always stay on top.
- **Tint**: the SVG's **Own colors**, or one of the theme's colors.

A layout shows the decoration of **All slides**. Click **Hide here** to leave
it out of that layout, and **Show here** to bring it back.

## Advanced: CSS {% include since.html v="0.36.0" %} {#css}

If you know CSS, you can style what the other tabs don't cover. The same CSS
applies to pages and slides, not to Word.

- **Find a part**: click **Style** and choose one, such as **Quotes**. It adds
  an empty rule, or takes you to the one you have.
- **Or point at it**: click **Pick a part** in the preview, then click what
  you want to style. **Stop picking** ends it.
- **Only pages, or only slides**: start a rule with `.page` or `.slide`, as in
  `.slide h1`.

```css
:root { --primary: #9a3412; }

blockquote { border-left: 4px solid var(--primary); }

.page .navbar { border-bottom: 2px solid var(--primary); }

.slide h1 { letter-spacing: -0.02em; }
```

### Names you can use {% include since.html v="0.36.0" %} {#names}

These names stay the same from version to version. **Names you can use** in
the tab lists them too.

| Part | Names |
|---|---|
| Text, on pages and slides | `h1` to `h6`, `a`, `blockquote`, `table`, `pre`, `code`, `img`, `hr`, `details` |
| Callouts and badges, on pages | `.alert`, `.alert-note`, `.alert-tip`, `.alert-important`, `.alert-warning`, `.alert-caution`, `.badge` |
| Slides | `.slide` |
| [Layouts](/guide/layouts/), on pages and slides | `.cover`, `.statement` |
| Columns, on pages | `.row`, `.col` |
| A site's header and menu | `.navbar`, `.navbar-brand`, `.nav-link`, `.nav-link.active`, `.sidebar` |
| The rest of a site | `.breadcrumb`, `.breadcrumb-item`, `.breadcrumb-item.active`, `.pagination`, `.page-link`, `.footer` |
| [Page sections](/guide/page-sections/) | `.hero`, `.card`, `.card-title`, `.btn` |

Set these variables on `:root`, or use them with `var()`:

| Variable | What it is |
|---|---|
| `--primary` | The primary color |
| `--body-bg` | The background |
| `--body-color` | The text's color |
| `--link-color` | The links' color |
| `--border-color` | The lines' color |
| `--font-sans` | The text font |
| `--font-mono` | The code font |

Names from older themes, such as `.site-header`, keep working. A theme that
already set one of these variables for its own use now changes the part it names.

### What's left out {% include since.html v="0.36.0" %} {#css-limits}

To keep readers safe, a page leaves out rules that use:

- `url()`, quoted text, or anything else that could load a file.
- `@import`, `@font-face`, and every other `@` rule except `@media`.
- `!important`, or a rule inside another rule.

The tab lists each rule pages leave out, and why. Slides may still use it, but
nothing in a theme's CSS loads from the web there either. The CSS can be up
to 32 KB.

An image with a [dark version](/guide/media/#dark-images) is an `img` inside a
`picture`, so write `p img` rather than `p > img` to style both.

## The theme's file {% include since.html v="0.36.0" %} {#file}

Each theme is a Markdown file in the vault, `.config/themes/<name>.md`, so it
syncs with your notes and you can edit it by hand. The file's name never
changes, even when you rename the theme: a note that uses `acme.md` has
`theme: custom:acme`.

`````markdown
# Acme

## General

| Field | Value |
| --- | --- |
| based_on | docs |
| accent | #2563eb |
| logo | /files/acme-logo.svg |
| logo_dark | /files/acme-logo-dark.svg |
| font | Inter |
| heading_font | Fraunces |
| code_font | /files/acme-mono.woff2 |
| logo_position | top-left |
| paper | a4 |
| orientation | portrait |
| margins | 2.5 2 2.5 2 cm |
| gutter | 0.5 cm |

## Header

```md
[[Letterhead]]
```

## Footer

### Left

```md
Acme, internal
```

### Right

```md
{page} of {total}
```

## First page

| Field | Value |
| --- | --- |
| background | #2563eb |
| header_footer | none |

## Custom

### CSS

```css
.page .navbar { border-bottom: 2px solid var(--primary); }
```

## Formats

### Slides

| Field | Value |
| --- | --- |
| background | #fff7ed |

#### quote

| Field | Value |
| --- | --- |
| background | #1e293b |

#### quote.wide

| Field | Value |
| --- | --- |
| heading_font | Inter |
`````

- **Only `based_on` is required.** Leave out what you don't need.
- **`accent`** is the primary color.
- **`margins`** is `normal`, `narrow` or `wide`, or four numbers: top, right,
  bottom and left. A `paper` of your own is written `20 x 25 cm`.
- **`quote.wide`** styles quote slides that also have `class: wide`. You can
  only add one here; the editor then shows it as **quote · wide**.
- **Your own text in the file is kept.** Theme files from before 0.36.0 still
  work as they are.

If a file can't be read, its card says **Can't be read** and why, and the
notes that name it use the vault's default until it's fixed.

## Delete a theme {% include since.html v="0.36.0" %} {#delete}

Click **⋯** on its card, then **Delete…**. The question says how many pages,
decks and notes use the theme. They follow the vault's default from then on.
If the theme was the vault's default, the default goes back to **Default**.

Everything changes in one commit, `Delete theme "Acme"`, so you can get the
theme back from the vault's [history](/guide/git/).

## Where each part shows {% include since.html v="0.36.0" %} {#where-it-shows}

| Part | A page at its own link | A site, on Pro or Max | Slides | PDF on paper | Word |
|---|---|---|---|---|---|
| The built-in theme it's based on | Yes | Yes | Yes | Yes | Only its color and kind of font |
| Primary color | No | Yes | Yes | Yes | Yes |
| Logo | No | Yes | Yes | Yes | Yes |
| Fonts | No | Yes | Yes | Yes | Yes, by name |
| Header and footer | No | No: a site has its own | Yes | Yes | Yes |
| First page | No | No | Yes | Yes | Only the header and footer switch, and the logo |
| Paper, margins and gutter | No | No | No | Yes | Yes |
| The Slides tab | No | No | Yes | Yes | No |
| CSS | No | Yes | Yes | Yes | No |

- **Pages at their own mahfouz.page link** look like the built-in theme yours is based on.
  So does a site on the Free plan, and it gets your theme back when
  you [upgrade](/guide/plan/), without publishing again.
- **Slides, PDFs and Word files** use your theme on every plan.
- **A PDF of a deck** is the shape of its slides, 16:9, and has no paper or
  margins unless you choose a paper in the Export dialog.
- **PDFs and slides need up-to-date plugins**: PDF export 1.4.0 and Slidev
  presentations 1.12.0. If yours is older, Mahfouz asks you to update it.

## From slides templates to themes {% include since.html v="0.36.0" %} {#from-slides-templates}

Slides templates are themes now. Mahfouz turns yours into themes by itself,
once for each vault, the first time it syncs.

**First, update Mahfouz to 0.35.0 or later on every device that uses the
vault.** Older versions don't know how to read these themes. Versions before
0.36.0 can't draw everything new in them, so update to 0.36.0 where you can.

What changes, all in one commit:

- Each template becomes a theme of the same name.
- A note that picked a template picks that theme.
- The default template becomes the vault's default theme, unless you had
  already chosen another one.
- `.config/slides.md` is deleted, or keeps only text of your own.

A notification says when it's done, and names decks and pages that look
different. That can happen because:

- A page and a deck now share one theme, so a published note that picked a
  template gets that theme on its page too.
- A deck whose note has its own **Font** now shows it.
- Fonts and pictures a template's CSS loaded from the web are left out.

If it can't be done yet, for example while the vault is still getting its first
sync, **Vault Settings → Themes** says why and offers **Try again**. Until
then, your decks look as they did.
