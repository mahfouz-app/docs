---
layout: guide
title: "Publishing notes to the web"
since: "0.11.0"
description: "Publish a note as a public page anyone with the link can read, keep it up to date, and unpublish it."
permalink: /guide/publishing/
---

Publishing turns one note into a public web page. Anyone with the link can
read it, without Mahfouz or a GitHub account. The rest of your vault stays
private: only that note and its images are sent.

To share a note with chosen people instead, who can then comment on it or
edit it with you, see [Sharing a note with people](/guide/sharing/) {% include since.html v="0.16.0" %}.

To publish a page only your team can read, make it a
[members-only page](#members) {% include since.html v="0.33.0" %}.

To collect responses from the people who read a page, publish a note
that holds a form. See [Forms](/guide/forms/) {% include since.html v="0.32.0" %}.

Publishing works in the desktop app and on the web. You need to be
[signed in to GitHub](/guide/github/), and the vault needs at least one
commit.

## Publish a note

Click **Publish** (the globe) in the open note's [bottom bar](/guide/toolbar/#the-bottom-bar),
or right-click the note in the sidebar and choose **Publish to web…**. The dialog says
what goes public:

- **The note**: its text, as it reads now.
- **Images to upload**: every image the note shows, listed by name.
  PNG, JPEG, GIF, WebP and AVIF images are published.
- **Attachments that aren't published**: any other file the note links,
  such as a PDF or an SVG, is named here and left out.
- **Blocks shown as code**: any block a plugin draws, such as a diagram,
  that no plugin on in this vault can draw. It's published as its source
  text (see [Diagrams](#diagrams)). {% include since.html v="0.21.0" %}
- **Links to other notes** link to those notes' pages when they're
  published, and appear as plain text otherwise (see
  [Links between published notes](#links-between-published-notes)).
- **Your vault's settings** (`.config/`) are never sent, except a
  [custom theme](/guide/custom-domains/#custom-themes)'s CSS, fonts and
  logos when the page uses one. The dialog lists those files too. {% include since.html v="0.33.0" %}
- **Site icon to upload**: the image the note names as its
  [site's icon](/guide/custom-domains/#site-icon), when it has one. {% include since.html v="0.35.0" %}
- **Note IDs**: when a [database view](/guide/databases/#publishing) on
  the page shows **Note ID**, the dialog warns that the ids reveal when
  each row was created. **Page settings** warns the same way. Hide Note ID
  in the view to leave it out. {% include since.html v="0.16.0" %}

Choose the page's **Visibility** (see [Visibility](#visibility)) and
**Theme** (see [Themes](#themes)). Under **Keep updated** {% include since.html v="0.21.0" %}, choose
**This note** if you want the page to follow the note (see
[Keeping the page up to date](#keeping-the-page-up-to-date)), or **This
note and child notes** to publish the notes under it too (see
[Publish child notes](#publish-child-notes)). **Off** publishes the page
once. Then click **Publish**.

The dialog closes right away and the page is published in the background,
so you can keep working. {% include since.html v="0.21.0" %} A notification shows the progress
(**Publishing "Trip notes"…**, then **3 of 8 child notes** when child
notes are published with it) and, once it's done, says so (**Published
"Trip notes" and 8 child notes.**) with **Open**, **Copy link** and **QR
code**. The link isn't copied for you: click **Copy link** when you want
it. While the note is being published, its bottom bar's globe shows it's
busy, and publishing it again waits for the first to finish.

If publishing fails, the notification says why. It offers **Sign in** when
your GitHub sign-in is the problem, and **Publish…**, which opens the
dialog again with the choices you made. {% include since.html v="0.21.0" %}

The page's address is the note's title followed by an id, for example
`https://p.mahfouz.app/trip-notes-ab3de7fgh2`. If you rename the note, the
next update changes the address, and the old one keeps working: it
redirects to the new one.

### What isn't published

- **Attributes.** The page shows the note's body, and its
  [page image](/guide/notes/#page-images) if it has one.
  {% include since.html v="0.34.0" %} Some attributes
  change how the page looks or what a shared link shows (see
  [How a published page looks](#how-a-published-page-looks) and
  [Link previews and language](#link-previews-and-language)), but no
  attribute's text is shown on the page.
- **Pending suggestions.** A note with [track changes](/guide/track-changes/)
  is published as it reads with every pending suggestion rejected: the
  original text. Comments, and who wrote them, aren't published.
- **External images.** An image from another website shows on the page only
  if the note has **Render external images** turned on (see
  [Media](/guide/media/)). Otherwise the page shows its alt text.

### Limits

- A note can be up to 1 MB, each image up to 5 MB, and the whole page up
  to 25 MB.
- How many pages you can have online, and publish or update in an hour,
  depends on your [plan](/guide/plan/) {% include since.html v="0.35.0" %}:

  | | Free | Pro | Max |
  |---|---|---|---|
  | Published pages at a time | 100 | 1,000 | 5,000 |
  | Pages published or updated in an hour | 50 | 500 | 1,000 |
  | [Indexed](#visibility) pages at a time | 20 | No separate limit | No separate limit |

- The vaults of an [organization](/guide/organizations/#seats) with a paid
  plan share 5,000 pages of their own {% include since.html v="0.35.0" %}. Those pages don't count toward
  your account's.
- At a limit, Mahfouz doesn't publish the page, and the notification says
  what the limit is and which plan raises it {% include since.html v="0.35.0" %}.
- Publishing child notes stops when you reach the hourly limit {% include since.html v="0.35.0" %}. The
  notification says when you can go on: click **Publish the rest** then.
- If you move to a lower plan with more pages than it includes, they all stay
  online {% include since.html v="0.35.0" %}: see [Published pages over a plan's
  limit](/guide/plan/#pages-over-the-limit).

## Visibility

A page is either:

- **Unlisted** — the default. Anyone with the link can read it, and
  search engines are asked not to list it.
- **Indexed** — listed in p.mahfouz.app's sitemap, so it can appear in
  search results. That can take a day or more.
- **Members** {% include since.html v="0.33.0" %} — only the members of an
  [organization](/guide/organizations/) with access to the vault, and the
  people GitHub lets read its repository, after they sign in. See
  [Members-only pages](#members).

Choosing **Indexed** asks you to confirm. Search engines may keep a copy of
an indexed page for a while after you make it unlisted again.

Indexed pages need a GitHub account that's at least a week old. On Free you
can have up to 20 at a time. Pro, Max and organizations with a paid plan have
no separate limit {% include since.html v="0.35.0" %}.

A new page starts with the visibility you choose. {% include since.html v="0.33.0" %} It can't be more
public than Mahfouz allows: if the choice is refused, nothing is
published, and the notification says why. Indexed is the one exception:
if you reach Free's 20 indexed pages as it's published, the page is published
unlisted instead, and the notification says so.

Updating a page keeps its visibility. Unpublishing it and publishing it
again starts it as you choose in the publish dialog (by default unlisted,
or Members in an organization's vault {% include since.html v="0.33.0" %}), at the same address.

### Members-only pages {% include since.html v="0.33.0" %} {#members}

A members page is for your team: the members of the
[organization](/guide/organizations/) whose vault it's published from who
have **Read**, **Edit** or **Publish** on that vault, and anyone GitHub lets
read the vault's repository. Nobody else can read it, and search engines
never list it.

**Choosing it.** In the publish dialog and in **Page settings**, choose
**Members**. In a vault that's connected to an organization, Members is
selected first. Elsewhere it's offered too, but needs a
[Pro or Max plan](/guide/plan/): a members page is still read only by the
people GitHub lets read the repository. The page starts as you choose; if
that visibility can't be given, nothing is published, and Mahfouz says
why. If Mahfouz can't check the vault's organization, nothing is selected,
and a page left unchosen starts as the vault's default.

**Who can change it.** In an organization's vault, making a members page
Unlisted or Indexed takes **Publish** access on that vault in the
organization; push access on GitHub alone isn't enough. Mahfouz asks
before it makes a members page Unlisted or Indexed. Publishing a new page
Unlisted or Indexed in an organization's vault takes the same access;
without it, nothing is published. If the vault is no
longer connected, or the organization's plan has lapsed, it takes admin
access to the repository on GitHub instead. Pages that were already public
when a vault was connected stay public.

**Forms.** A members page can't hold a [form](/guide/forms/): publish a
note with a form as Unlisted or Indexed.

**Reading one.** A members page lives at `m.mahfouz.page`, at the same
path its p.mahfouz.app address would have; that address takes readers
there.

- **Signed out**, the reader sees **Sign in to read this page**, with
  **Continue with Google**, **Continue with Microsoft** and **Continue with
  GitHub**. They sign in with the account the organization invited, and
  the page opens.
- **Signed in, with access**, they see the page with a thin bar showing
  who's signed in, and **Sign out**.
- **Signed in, without access**, they see **You can't open this page**:
  nothing about the page, not even its title, and the same answer as for a
  page that doesn't exist. **Use another account** lets them sign in
  another way. If their account has GitHub but they signed in with Google
  or Microsoft, the page says to sign in with GitHub.

A reader who's already signed in to Mahfouz on that browser, in the web
app or on another members page, is signed in with one click. Someone who
loses access can still open the page for up to a minute.

On a [custom domain](/guide/custom-domains/#members-pages), members pages
are served on the domain, the same way.

## Page settings

To change a published page's options later, choose **Page settings…** from
the note's menu. It has the same **Visibility** and **Theme** choices as the
publish dialog, and changes the live page right away, without an update.

For a database, **Show** {% include since.html v="0.33.0" %} picks the view
the page shows, or **All views** (see
[Publish a database](#publish-a-database)). Saving it updates the page.

**Custom domain** {% include since.html v="0.22.0" %}: for a page published
with **This note and child notes**, **Set up…** connects a domain of your
own, and **Manage…** shows its status. See
[Custom domains](/guide/custom-domains/).

For a page on a live custom domain, Page settings also has
**Address** ([Choose a page's address](/guide/custom-domains/#page-address)),
**Old addresses** ([Keep old addresses working](/guide/custom-domains/#old-addresses))
and a checkbox that lists the page in the site's menu
([Leave a page out of the menu](/guide/custom-domains/#hidden-pages)). The
site's home page has a **Site** section instead: its title, icon, menu and
footer ([The site's settings](/guide/custom-domains/#site-settings)).
{% include since.html v="0.35.0" %}

**Settings → Published pages** also has **Make indexed** or **Make
unlisted** next to each page. A members page offers **Make unlisted**, which asks
first {% include since.html v="0.33.0" %}.

## Keeping the page up to date

A page doesn't change when you edit the note. To bring it up to date:

- Choose **Update published page** from the note's menu.
- Or, in the right sidebar's **Attributes** section, click **Update** next to
  **Page out of date**. That row appears when you've changed something the
  page shows since you last published it: the title, the text and its
  images, the page's style, the [page image](/guide/notes/#page-images)
  {% include since.html v="0.34.0" %}, or the `description` and `lang`
  attributes. Other attributes aren't on the page, so changing them doesn't
  mark it out of date.

The row also appears when the page was updated from somewhere else and your
note has changed since: from another computer, or by an agent that edited the
note through the [MCP server](/guide/online-agents/). Mahfouz checks after it syncs
the vault, for the pages you published. A page last updated by an older
version of Mahfouz doesn't show the row until it's updated again.
{% include since.html v="0.22.0" %}

The same section shows the page's link (click it to open the page, or
**Copy**) and **Keep updated** {% include since.html v="0.21.0" %}: **Off**, **This note** or **This note
and child notes**, as in the publish dialog.

Keeping the page updated updates it a few seconds after each commit that
changes what the page shows, so the page follows your edits without you
asking.

- It works through commits, so a note with auto-commit turned off (a
  [disk-only note](/guide/history/#auto-commit-and-disk-only-notes)) can't
  be kept updated.
- Changes you pull from a collaborator don't update the page. The page
  changes when you edit the note yourself, or when you update it.
- If the publishing service can't be reached, the update waits and is tried
  again the next time Mahfouz starts or commits.
- If you're signed out, or the page belongs to another account, updates
  stop for that note and a notification says why.

Once a note is published, its bottom bar's globe is tinted, with a dot
while the page is behind the note. That menu, and the note's right-click
menu in the sidebar, hold the page's actions, among them **Copy public
link**, **Open published page** and **QR code**. The
[Share](/guide/toolbar/#the-bottom-bar) button beside it sends the page's
link along with the note's text.

## QR code {% include since.html v="0.12.0" %} {#qr-code}

**QR code**, in a published note's menu or on the notification after you
publish, shows a code for the page's link. Scan it with a phone to open the
page, or click **Download SVG** to save it. Nothing is stored.

## Publish child notes {% include since.html v="0.12.0" %} {#publish-child-notes}

A note's children can be published with it. Choose **This note and child
notes** under **Keep updated** in the publish dialog or the right sidebar's **Attributes** section {% include since.html v="0.21.0" %},
or, for a note that's already published, choose **Publish child notes…**
from its menu. The dialog says how many
notes that publishes now. After you confirm, they're published in the
background, and a notification shows the progress (**Publishing the child
notes of "Trip notes"…**). {% include since.html v="0.21.0" %}

- Every note under the parent gets its own page and link: its children,
  their children, and so on. The parent's page links to a child only where
  its text does, like any [link between published notes](#links-between-published-notes).
- Notes that arrive later are published too: a new child, a note you move
  under the parent, one you restore from the trash, or a file added outside
  Mahfouz. Each is published on the first commit after it has a title, and a
  notification gives its link.
- The parent's page and every child page follow your edits. {% include since.html v="0.21.0" %}
- The child notes published along with a page start with the visibility
  chosen for it. {% include since.html v="0.33.0" %} When that's
  **Members**, child notes added later start as Members too {% include since.html v="0.35.0" %}.
- A [disk-only note](/guide/history/#auto-commit-and-disk-only-notes) isn't
  published, and neither is a note you pull from a collaborator until you
  change it yourself.

Choose **Stop publishing child notes** from the parent's menu, or **This
note** under **Keep updated**, to turn it off. The parent's page is still
kept updated. No new children are published; the pages already online stay
up.

Unpublishing a child keeps it off the web: it isn't published again with
its parent. Publishing it yourself undoes that. Unpublishing the parent asks
whether to unpublish its child pages too; **Cancel** keeps them online. A
child you move out from under the parent keeps its page.

The setting travels with the vault, but it publishes nothing on a device
until it's turned on there. On your other computer, or for a collaborator,
the parent's menu shows **Publish child notes on this device…**, and the
Attributes panel says **Child notes aren't published from this device.**
under **Keep updated**, with a **Publish them here…** button that asks the
same question {% include since.html v="0.22.0" %}. So a child is only ever
published under the account of someone who chose to.

### Custom domains {% include since.html v="0.22.0" %} {#custom-domains}

A parent published with **This note and child notes** can be served as a
website on a subdomain you own, such as `docs.example.com`: the parent is
the home page, and each child page gets an address that follows its title.
See [Custom domains](/guide/custom-domains/).

## Publish a database {% include since.html v="0.33.0" %} {#publish-a-database}

A published [database](/guide/databases/) shows its rows as a table under
the note's text. In the publish dialog and **Page settings**, **Show**
picks what the table holds:

- **A view**: one table of that view's rows, with its columns, sort and
  filters as saved. A board, gallery, calendar or Gantt view is shown as a
  table too. With nothing picked, the page shows the first view.
- **All views**: one table per view, with a tab for each view above them,
  as in the app's view switcher.

Each table holds up to 100 rows, and says how many it left out. With
**All views**, the page holds up to 20 views and 1,000 rows in all; a view
past that says it isn't shown. Rows marked not to publish, disk-only rows
and people are left out, as in an
[embedded view](/guide/databases/#publishing). A row's title links to the
row's page when the row is published from the same repository, and is plain
text otherwise.

The choice is saved in the database itself, so it follows the view when you
rename it. If you delete the view the page shows, the page goes back to the
first view, and the dialog says so.

The table is built each time the page is published or updated, so rows
added or changed later appear when you next update the page. Editing a row
doesn't mark the page out of date; changing the database's views or the
**Show** choice does.

When a [form](/guide/forms/) adds rows to the database and is published,
the database's page shows a button that opens the form, under its title.
With several published forms, it shows a **Forms** menu listing them. A
form published before 0.33.0 appears there once you update the form's page.

## How a published page looks {% include since.html v="0.12.0" %} {#how-a-published-page-looks}

A published page looks like the note does in the editor's
[Preview mode](/guide/editor/):

- **Light or dark, by theme.** With the Default and Essay themes, the page
  has a white background, whatever the reader's dark-mode setting is. Docs
  and Journal follow the reader's light or dark setting, and Mono is always
  dark (see [Themes](#themes)). {% include since.html v="0.33.0" %}
  An image with a [dark version](/guide/media/#dark-images) follows the
  page. {% include since.html v="0.35.0" %}
- **The same typography** as Preview: the same headings, lists, task
  checkboxes, tables, quotes and highlights.
- **Callouts** (`> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`,
  `> [!CAUTION]`) show with their icons and colours.
- **[Page sections](/guide/page-sections/)**: a hero, figures, cards, a
  timeline, tags, buttons and labels. A title followed by a hero makes the
  page a [landing page](/guide/page-sections/#landing-pages). {% include since.html v="0.35.0" %}
- **Code blocks** are syntax highlighted for JavaScript, TypeScript, JSX,
  Python, JSON, CSS, HTML, Rust, Go, Java, C, C++, PHP, YAML and XML. Other
  languages, and blocks over 64 KB, show as plain monospace text.
- **Math** (`$…$` and `$$…$$`, see [Markdown](/guide/markdown/#math)) is
  typeset. Pages published before Mahfouz rendered math show its source
  until you update them.
- **A table of contents**: a `[TOC]` line becomes a numbered **Contents**
  list of the note's headings, the title left out (see
  [Markdown](/guide/markdown/#table-of-contents)).
- **Diagrams**, and any other block a plugin draws, are images when a
  plugin on in this vault can draw them (see [Diagrams](#diagrams)).

The note's own style comes along too. These [attributes](/guide/attributes/)
apply to the page:

- **Background color**, **Text color** and **Highlight color**. A colour
  carries over when it's a six-digit hex value such as `#1e3a5f`, which is
  what the colour picker writes. A colour typed by hand in another form
  (say `red`) is ignored on the page.
- **Font**. With no Font attribute, the page uses the vault's editor font
  setting. A page uses a style only: with an installed font chosen, it
  shows that font's fallback style. {% include since.html v="0.33.0" %}
- **Page image**. A note's [logo or cover](/guide/notes/#page-images) shows
  above the page's title. On a [custom domain](/guide/custom-domains/), a
  cover is as wide as the page's text column. {% include since.html v="0.34.0" %}
- **Heading numbers**. A note with
  [numbered headings](/guide/markdown/#heading-numbers) shows them on its
  page too. {% include since.html v="0.14.0" %}

If you set only a dark background, or only a light text colour, the rest
of the page's colours (the text or background you didn't set, highlights,
lines and callouts) switch to dark-theme ones so the page stays readable.

Pages published before Mahfouz sent a note's style have the new look, but
on a white background. The note's colours and font reach the page the next
time you publish or update it.

### Themes

A page has one of five themes:

- **Default**: the look described above.
- **Essay**: for long reading. Larger serif text in a narrower column, a
  centred title, small-caps section headings and quieter quotes. {% include since.html v="0.12.0" %}
- **Docs**: for documentation. On a [custom domain](/guide/custom-domains/),
  the site's pages are listed in a sidebar. {% include since.html v="0.33.0" %}
- **Journal**: for a blog. On a custom domain, the site's home page lists
  its posts by date (see [Journal sites](/guide/custom-domains/#journal-sites)). {% include since.html v="0.33.0" %}
- **Mono**: monospace text on a dark background. {% include since.html v="0.33.0" %}

Choose the theme in the publish dialog or in **Page settings…**. Each theme
is a card in a gallery, with a small preview and a line about what it's
for. {% include since.html v="0.33.0" %} The theme is stored as the note's `theme` attribute
(`theme: essay`), so you can also set it in the Attributes panel. {% include since.html v="0.35.0" %} The
note's own colours and font still apply on top of any theme.

The attribute was `page_theme` before. Mahfouz renames it in your notes, in
one commit, the first time it syncs each vault. The pages using it then show
as out of date until you update them, and pages kept up to date update
themselves. A note that already has a `theme` of its own for another tool
(such as Jekyll's `theme: minima`) keeps both attributes as they are, and its
page inherits its theme until you choose one. {% include since.html v="0.35.0" %}

#### Inherit {% include since.html v="0.33.0" %} {#inherit}

The gallery's first card, **Inherit**, gives the page no theme of its own.
It takes the theme of the nearest published note above it that has one,
so a parent's theme reaches all its child pages. When no published note
above it has a theme, it takes the vault's default (below). The card says
where the theme comes from, such as **Docs, from "Handbook"** or **Essay,
the vault's default**.

Inherit is what a note without a `theme` attribute gets: choosing it
removes the attribute. When you change the theme of a parent page, the
pages that inherit it change with it, without being updated.

#### The vault's default theme {% include since.html v="0.33.0" %} {#default-theme}

**Vault Settings → Publishing → Default page theme** is the theme for pages
that have no theme of their own and none above them. Pages kept up to date
get the new theme at once. Other pages that use it show as out of date
until you update them. The default is stored in the vault's
`.config/settings.md` as `theme`, so everyone with the vault gets
the same one.

#### Custom themes {% include since.html v="0.33.0" %} {#custom-themes}

On a paid plan, a site on a custom domain can also use a theme of your own:
your CSS, colour and logo on top of one of the five themes above. See
[Custom themes](/guide/custom-domains/#custom-themes).

### Diagrams {#diagrams}

A block a plugin draws is published as an image. That's a fenced block
whose language a plugin says it draws (see
[What a plugin adds](/guide/plugins/#what-a-plugin-adds)), such as a
diagram: when you publish, the plugin draws it and the page shows the
picture. The image's alt text is "Diagram". {% include since.html v="0.21.0" %}

- **Excalidraw drawings publish as images** too, with the Excalidraw
  plugin on. Pages published earlier show the drawing once you update
  them. {% include since.html v="0.21.0" %}
- **A block whose plugin isn't on** in this vault, or isn't installed, is
  published as its source text. The publish dialog warns: "These blocks
  are published as code, as no enabled plugin can draw them", followed by
  each block's plugin or language.

Once a diagram is published as an image, it stays one when someone updates
the page without the plugin, as long as the block hasn't changed.

### Keys, badges and fold-outs {% include since.html v="0.35.0" %} {#keys-badges-and-fold-outs}

[Keys](/guide/markdown/#keys), [badges](/guide/markdown/#badges) and
[fold-outs](/guide/markdown/#fold-outs) look on the page as they do in Preview,
in the page's theme, except that a fold-out starts closed. A heading's
[link name](/guide/markdown/#link-names) is its address on the page:
`## Setup {#setup}` is at `#setup`, and stays there when you reword the
heading.

Fold-outs are new to pages published before this version: one whose text was
missing shows it once the page updates.

### Links between published notes

A link to another note links to that note's page when the note is
published from the same GitHub repository and its page hasn't been taken
down. Any other link to a note appears as plain text. When you publish a
note later, links to it on pages that are already up turn into links within
an hour, without updating those pages.

A [link to a heading](/guide/links/#link-to-a-heading) goes to that heading
on the other note's page, and `[[#Heading]]` jumps to the heading on the
same page. When the heading's text holds a link or math, or another heading
has the same text, the link opens the page at the top instead. {% include since.html v="0.14.0" %}

{% include since.html v="0.33.0" %} A [members page](#members) links to the
members pages and the public pages published from the same repository. A
public page's links to members pages appear as plain text, so a public
page never leads anyone to one.

### Link previews and language

When someone shares a page's link, apps that show link previews show its
title, a description and an image: the page's
[cover](/guide/notes/#page-images) if it has one {% include since.html v="0.34.0" %}, else the first image in
its text. The description comes from the
note's first paragraph. To write your own, add a `description`
[attribute](/guide/attributes/) of up to 300 characters.

A `lang` attribute, such as `ar` or `en-US`, sets the page's language.
Paragraphs in right-to-left and left-to-right scripts each flow in their own
direction, whatever the page's language.

Changing either attribute marks the page out of date.

### The Markdown version

Every page is also available as Markdown at its address followed by `.md`,
for example `https://p.mahfouz.app/trip-notes-ab3de7fgh2.md`. Its images
point at the published copies. A published database's row titles
are plain text there. {% include since.html v="0.33.0" %}

### The page's footer

The bottom of every page shows **Published with Mahfouz**, when the page
was last updated, a **Markdown** link to the [Markdown version](#the-markdown-version),
an **Edit** link and **Report this page**.

On Pro and Max, pages leave out the Mahfouz logo and **Published with
Mahfouz**. The plan is that of the
account that published the page: see [Plans & billing](/guide/plan/).
{% include since.html v="0.23.0" %}

On p.mahfouz.app, the other links always show. A site on your own domain can
[leave them out](/guide/custom-domains/#site-links). {% include since.html v="0.35.0" %}

**Report this page** opens a form with the page's address filled in, for
anyone who finds a page that breaks the [terms](/terms/). It needs no
account. The report goes to Mahfouz, not to the page's owner, and isn't
public. A published form has **Report this form**, which does the same.
{% include since.html v="0.34.0" %}

**Edit** opens Mahfouz on the web with the page:

- **Edit original**: if you're signed in and can edit the repository the
  note came from, this opens the note. If that repository isn't open in
  Mahfouz yet, it's cloned into your browser first, after asking.
- **Copy into my vault**: makes the page a new note in a vault you choose,
  with its images copied into the vault's `files/` folder. The copy isn't
  published.
- **Sign in to edit** and **Open on GitHub** appear when they apply.

## Publishing with the agent

You can ask the [AI agent](/guide/track-changes/#suggestions-from-the-agent),
or an [external agent](/guide/external-agents/) whose
[access level](/guide/external-agents/#access-levels) in the vault is
**Publish** {% include since.html v="0.17.0" %}, to publish or unpublish a
note. The AI agent always waits for you. An
external agent follows its **Ask before changes** setting: it waits unless
**Ask before changes** is **Never** {% include since.html v="0.19.0" %}.

- **Publish.** The agent's card lists the images to upload, the attachments
  that aren't published and the diagrams shown as code. Accepting the AI
  agent's card doesn't publish yet: it opens the usual publish dialog,
  where you choose the options and click **Publish**, or cancel. An
  external agent's publish puts the note online at once, as an
  **Unlisted** page without its child notes, and gives the agent the
  link {% include since.html v="0.17.0" %}. An agent can't turn on child-note publishing or change a page's
  visibility.
- **Unpublish.** Accepting it takes the page down at once, like
  **Unpublish** in the note's menu.

Neither has **Undo**. To bring a page back, publish the note again from its
menu: it gets the same address, unlisted.

## Unpublish

Choose **Unpublish** from the note's menu, and confirm. The link stops
working right away, and the note itself is unchanged. Publishing it again
later gives it the same address, unlisted.

**Settings → Published pages** lists every page you've published, from any
vault or device, with its link and when it was last updated. **Unpublish**
there works the same way.

**Unpublish all…** {% include since.html v="0.29.0" %}, above the list when
you have two or more pages, takes every one of them down after one
confirmation, which says how many pages go and which custom domains stop
serving. If some can't be unpublished, the rest still are; the ones left
stay in the list, named above it, with **Retry**.

Unpublishing a page with a form also deletes the responses your app
hasn't added yet, and the files the form keeps on Mahfouz's servers; the
confirmation says how many. See [Forms](/guide/forms/#unpublish). {% include since.html v="0.32.0" %}

When you delete a published note, Mahfouz asks whether to unpublish its page
too. **Cancel** keeps the page online.

If a page is unpublished somewhere else, such as from another device, the
next update tells you, and the note stops being marked as published.

## How it's stored

A published note remembers its page in its own attributes:
`published: <id>` (the page's id) and `publish`, which holds what **Keep
updated** says {% include since.html v="0.21.0" %}:

- `publish: self`: the page is kept up to date.
- `publish: children`: the page and its child notes' pages are kept up to
  date, and new child notes are published.
- `publish: never`: a child note kept off the web.

Any other `publish` value, such as Obsidian Publish's `publish: true`, is
your own attribute. Older versions wrote `auto_publish`,
`publish_children` and `no_publish`; Mahfouz no longer reads them, so
change them to `publish` by hand. They travel with the note through git, so another
device or a collaborator sees the note as published. See
[Names Mahfouz keeps for itself](/guide/attributes/#names-mahfouz-keeps-for-itself).
The page's theme, description and language are ordinary attributes:
`theme`, `description` and `lang`.

A copy of the note (Duplicate, a template, an import, or **Copy into my
vault**) is a new note and isn't published. Moving a note to another vault
keeps its page.

The page itself, including its visibility, lives on Mahfouz's publishing
service, not in your vault. Deleting the vault or its repository doesn't
take the page down; unpublish it first.
