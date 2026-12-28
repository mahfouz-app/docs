---
layout: guide
title: "Custom domains"
since: "0.22.0"
description: "Serve a published note and its child notes as a website on your own subdomain, such as docs.example.com."
permalink: /guide/custom-domains/
---

A custom domain serves a published note and its child notes as one website
on a subdomain you own, such as `docs.example.com`. The note is the site's
home page, and each page under it gets a readable address that follows your
notes' titles, like `docs.example.com/guides/setup`. There's nothing to build
or host: Mahfouz serves the site over HTTPS, and keeps it in step with the
pages you publish.

## What a site is

A site starts from one note that's [published](/guide/publishing/) with
**Keep updated** set to **This note and child notes** (see
[Publish child notes](/guide/publishing/#publish-child-notes)). The site
holds that note's page and the pages of every published note under it:

- **The note itself** is the home page, at `/`.
- **Each page under it** is at the path of titles from the home page down,
  for example `/guides/setup` for a note **Setup** inside a note **Guides**.
- **New child notes** join the site as soon as they're published, which
  happens on their first commit.

Only the pages you've published are on the site. A note that isn't
published, or that you've kept off the web, isn't there.

For now, a custom domain has to be a subdomain, like `docs.example.com` or
`notes.example.org`. A root domain such as `example.com` isn't supported
yet.

## Connect a domain

You need a domain left on your plan (every plan includes at least one
{% include since.html v="0.29.0" %}: see [Plan limits](#plan-limits)), the note's page published with **This note and child
notes**, push access to the vault's GitHub repository, and access to your
domain's DNS settings.

1. Open the Custom domain dialog in one of these ways:
   - Choose **Publish ▸ Page settings…** from the note's **⋯** menu, open
     **Address**, and click **Add domain…** under **Your own domain** {% include since.html v="0.35.0" %}.
   - Open **Vault Settings → Sites** {% include since.html v="0.35.0" %}, click **Add site…**, and choose
     the note. Notes that can't start a site are greyed out, with the
     reason.
   - Or run **Open the settings of the active note's site, or set up a custom
     domain** from the [command palette](/guide/command-palette/).
2. Enter the subdomain, for example `docs.example.com`, and click
   **Connect**.
3. The dialog shows two DNS records. Add both at your DNS provider. Each
   name and value has a copy button (names {% include since.html v="0.35.0" %}):
   - **TXT** `_mahfouz.docs.example.com`: proves the domain is yours.
   - **CNAME** `docs.example.com` pointing to `sites.mahfouz.app`: sends
     visitors to Mahfouz.
   Some DNS providers add your domain to the name themselves. If yours
   does, leave the domain off the end: enter `_mahfouz.docs`, not
   `_mahfouz.docs.example.com`.
4. Wait for DNS. Mahfouz checks the records every minute {% include since.html v="0.35.0" %}, and the
   dialog checks every 30 seconds while it's open. Click **Check now** to
   check at once. DNS changes can take a few minutes, sometimes hours.
   The dialog shows [what it sees of each record](#record-status).
5. Once both records are found, Mahfouz issues a certificate for the domain,
   which usually takes a few minutes. The site goes live as soon as it's
   ready.

Click **Done** to close the dialog at any time; connecting carries on
without it, even with Mahfouz closed.

### When it's live {% include since.html v="0.35.0" %} {#when-its-live}

Mahfouz tells whoever connected the domain:

- **In the app**, a notification says the domain is live, with **Open
  site**. If Mahfouz was closed, it shows the next time you open it.
- **In your browser**, when the web app is closed, a push notification says
  "Your custom domain is live", without naming the domain. It needs
  [device notifications](/guide/notifications/#task-reminders-while-mahfouz-is-closed)
  turned on in that browser, and a GitHub sign-in.
  The desktop app can't receive one while it's quit.

You also get a notification in the app when the certificate can't be issued,
or when the request expires.

### What the dialog sees of each record {% include since.html v="0.35.0" %} {#record-status}

- **Found**: the record is in place.
- **Not seen yet**: DNS has no such record yet. Check the name, then give it
  time: DNS can go on answering "no such record" for a while after you add
  it.
- **Different value**: a record is there, but not with this value. For the
  TXT record, that's often the code from an earlier try. For the CNAME, the
  dialog says where the domain points now, when it can.
- **Couldn't check**: DNS didn't answer. Mahfouz tries again by itself.

A few things can get in the way:

- **CAA records.** If your domain has CAA records, add one allowing
  `letsencrypt.org` and `pki.goog`, or the certificate can't be issued.
- **Domains on Cloudflare.** If your domain's DNS is on Cloudflare, add the
  CNAME as **DNS only** (the grey cloud), not proxied.
- **The request expires.** If the records aren't found within 48 hours, the
  request expires. The dialog says so {% include since.html v="0.35.0" %}: click **Remove**, then connect
  the domain again.

Once the site is live, you can delete the TXT record if you like. The CNAME
must stay.

## What each status means

The Custom domain dialog, **Page settings**, **Site settings**, **Vault
Settings → Sites** and **Settings → Published** show the domain's status
{% include since.html v="0.35.0" %}:

- **Waiting for DNS**: the records aren't in place yet. The dialog lists
  them, and when the request expires.
- **Issuing certificate**: the records were found, and the certificate is
  on its way.
- **Live**: the site is up. The dialog links to it and says how many pages
  it has.
- **Not reaching us**: the domain stopped pointing at Mahfouz, usually
  because its CNAME record changed or was removed. Visitors get an error,
  and the pages' mahfouz.page links work again in the meantime. The site
  comes back by itself once the record is fixed. After 30 days, its
  certificate is released: fixing the record then starts over, and the
  records have to be found within 7 days. After 30 more days, the domain
  is removed.
- **Certificate failed**: the certificate couldn't be issued. The dialog
  quotes the reason. Fix it (often a CAA record), then click **Check now**.
  Mahfouz also starts the certificate over each week, and removes the
  domain after three weeks without one.
- **Paused — over your plan's limit** {% include since.html v="0.23.0" %}: you have more domains
  than your plan includes, and this one is over the limit. See [Plan
  limits](#plan-limits). Someone else's paused domain reads **Paused**.
- **Suspended** (called **Paused** before 0.23.0 {% include since.html v="0.23.0" %}): the site's home page was unpublished or taken down. Publish
  the note again, from the same repository, and the site comes back. After
  30 days suspended, its certificate is released: publishing the note then
  starts over, and the records have to be found within 7 days. After 30
  more days, the domain is removed.
- **Removing**: the domain is being disconnected. This takes up to a
  minute.

## Addresses on the site

- **Paths follow titles.** A page's path is built from the titles of the
  published pages above it. Retitling a page, or moving its note, changes
  its path, and the old path redirects to the new one. To keep a page's
  part of the path, [choose its address](#page-address).
- **Paths are stable.** A page keeps its path while it stays where it is.
  When two pages under the same parent would get the same path, the newer
  one gets its page id added, like `/setup-ab3de7fgh2`.
- **Unpublishing a page in the middle moves the pages under it up.** Their
  paths skip the unpublished page: with **Guides** unpublished,
  `/guides/setup` becomes `/setup`. The old addresses redirect.
- **A page that leaves the site** (unpublished, or moved out from under the
  home page) redirects from its site address to its mahfouz.page address
  while it's still published.
- **Unlisted pages get readable addresses.** On mahfouz.page, an Unlisted
  page can only be found by its link, which holds a random id. On your
  domain, an Unlisted page under the home page is at a path anyone could
  guess from its title, such as `/guides/setup`. It's also listed in the
  site's [navigation](#navigation) {% include since.html v="0.33.0" %}. Keep a page you don't want found
  outside the site's notes, or unpublish it.
- **Links between the site's pages** use their site addresses. Links to
  other published pages keep their mahfouz.page addresses.
- **The Markdown version** of a page is at its path followed by `.md`, and
  the home page's at `/index.md`.
- **Search engines** read the site's own `robots.txt` and `sitemap.xml`,
  which list its **Indexed** pages at their domain addresses (see
  [Visibility](/guide/publishing/#visibility)).

A note under the site's home page can have a domain of its own. Its pages
are then served on that domain only, not on the outer site.

### Choose a page's address {% include since.html v="0.35.0" %} {#page-address}

A page's own part of its path comes from its title, so a note called
**Git & sync** under **Guide** is at `/guide/git-sync`. To put it at
`/guide/git`, and keep it there when you retitle the note:

1. Choose **Publish ▸ Page settings…** from the note's **⋯** menu, and open
   **Address**.
2. Under **Address**, type the page's part, such as `git`. The start of the
   address is fixed: it comes from the pages above.
3. Click **Save**. The page moves, and its old address redirects to the new
   one.

To follow the title again, clear the field and save.

**Address** appears once the domain is [live](#when-its-live). Before that,
add the `slug` attribute yourself.

The address is stored in the note as its `slug` [attribute](/guide/attributes/)
(`slug: git`), so you can also set it in the Attributes panel, then update
the page. A few rules:

- **It's tidied like a title**: lowercase, with a hyphen for spaces and
  punctuation, up to 60 characters. `Git & Sync` becomes `git-sync`. A whole
  path becomes one part: `guide/git` is `guide-git`.
- **If another page already has it**, this page gets its page id added,
  like `/guide/git-ab3de7fgh2`, and **Page settings** says so. The id goes
  away the next time the site's paths are worked out after the address is
  free, with a redirect.
- **It's only this page's part.** Retitling **Guide** still moves the pages
  under it. Give **Guide** an address too, to hold the whole path.
- **The home page** is always at `/`, so it has no Address field.
- **A [members page](#members-pages)** keeps its page id as its address. An
  address you chose is used again when the page stops being a members page.
- **On mahfouz.page** the page's link doesn't change.

A page keeps its last 10 old addresses. When another page takes one of
them, that address opens the other page and stops redirecting.

If your notes already have a `slug`, for example from Jekyll or Hugo, their
pages show as out of date once after you update Mahfouz. Updating a page
moves it to that address, with a redirect from the old one.

### Keep old addresses working {% include since.html v="0.35.0" %} {#old-addresses}

If you move a site to Mahfouz, links to its old pages can lead to the new
ones. On each page, list the addresses it had before:

1. Choose **Publish ▸ Page settings…** from the note's **⋯** menu, and open
   **Address**.
2. In **Old addresses**, type one address a line, such as
   `/2020/04/27/the-switch.html`.
3. Click **Save**.

**Old addresses** appears once the domain is [live](#when-its-live). To have
them ready before you move the domain, add the `redirect_from` attribute
yourself.

Someone who opens an old address goes straight to the page. The addresses
are stored in the note as its `redirect_from` [attribute](/guide/attributes/),
one address or a list, the way Jekyll writes it:

```yaml
redirect_from:
  - /2020/04/27/the-switch.html
  - /posts/42
```

- **Small differences don't matter.** `/Posts/42`, `/posts/42/` and
  `/posts/42.html` are the same address.
- **A page that's there now comes first**, then a page that used to be
  there, then old addresses. If two pages list the same one, it leads to the
  page published first, and **Page settings** on the other says so.
- **An address on this site only**, starting with `/`, without a `?` or `#`,
  and not ending in `.md`. The site's own addresses can't be used, such as
  `/robots.txt` and those starting with `/_/`.
- **They lead to pages, not files.** The old address of a PDF or a feed
  can't be kept yet.
- **At most 50 for a page.** A [members page](#members-pages) isn't opened
  by its old addresses, and a page that leaves the site takes them with it.

If your notes already have a `redirect_from`, their pages show as out of
date once after you update Mahfouz. Updating a page puts its old addresses
to work.

### Moving from Jekyll {% include since.html v="0.35.0" %} {#from-jekyll}

Many of the attributes a Jekyll blog already has work as they are:

- `redirect_from` lists [old addresses](#old-addresses).
- `slug` sets a page's [part of its address](#page-address).
- `date` makes a page a post on a [Journal site](#journal-sites), and
  `description` is its summary.

A Jekyll post's own address, such as `/2020/04/27/the-switch.html`, comes from
its file name, so it isn't in the post. Add it to `redirect_from` to keep it
working.

## Members pages on a site {% include since.html v="0.33.0" %} {#members-pages}

A [members page](/guide/publishing/#members) under the site's home page is
on the site too, for the same readers as on m.mahfouz.co:

- **Its address is its page id**, not its title, such as
  `docs.example.com/ab3de7fgh2`, so no members page's title shows in an
  address anyone can see. A public page under a members page carries that
  id in its path. Making a page Members moves it to its id address, and
  its old address no longer leads to it.
- **Readers sign in.** Signed out, a reader sees the sign-in page, which
  names your domain. Signed in without access, they see that they can't
  open the page, which names the organization so they know whom to ask.
  The bar on the page shows the reader's name, never their email.
- **Continue to your domain, once.** The first time a reader who's already
  signed in to Mahfouz opens a members page on your domain, Mahfouz asks
  **Continue to docs.example.com?**, saying the domain will see their name,
  not their email, and only the pages published there. They click
  **Continue**, or **Use another account**. They aren't asked again for
  that domain while they stay signed in to Mahfouz on that browser. This
  keeps a domain's owner from signing visitors in without their say. If
  the domain is connected again, by anyone, readers are asked again.
- **Signing in on your domain reaches only that domain's pages**: not
  other sites, not m.mahfouz.co, and not the reader's vaults.
- A members page's mahfouz.page address takes readers to m.mahfouz.co,
  not to your domain.

Search engines never see members pages: the site's sitemap lists only its
Indexed pages, and the site's name comes from the home page only while the
home page is public.

## How a site looks {% include since.html v="0.33.0" %} {#how-a-site-looks}

Each page on the site is drawn with its [theme](/guide/publishing/#themes),
like on mahfouz.page, and with the parts that make it a website:

- **A header** with the site's title and, with a
  [custom theme](#custom-themes), its logo. The title links to the home page.
- **Navigation** to the site's pages, in the header or in a sidebar (see
  [Navigation](#navigation)), or [a menu of your own](#menu) {% include since.html v="0.35.0" %}.
- **Breadcrumbs** above the page's text: the pages above it, from the home
  page down.
- **Previous** and **Next** links at the bottom, to the pages before and
  after it in the navigation. You can
  [leave them out](#site-links) {% include since.html v="0.35.0" %}.
- **A footer** with your own text and links, or [a note](#footer-note)
  {% include since.html v="0.35.0" %}, above the usual
  [page footer](/guide/publishing/#the-pages-footer).

The site's layout comes from the home page's theme, so every page of the
site has the same one: Docs puts the navigation in a sidebar, and every
other theme in a bar at the top.

These parts appear only on your domain. The same pages on mahfouz.page,
and their [Markdown versions](/guide/publishing/#the-markdown-version),
show the theme without them.

### Light, Dark and System {% include since.html v="0.35.0" %} {#theme-switch}

When a page follows the reader's light or dark setting, the site's header
has three buttons, **Light**, **Dark** and **System**, so readers can choose
for themselves. **System**, the default, follows their device.

- **Where it shows.** Only on pages that have both a light and a dark
  version: the Docs and Journal themes, and custom themes based on them.
  Default and Essay pages are always light and Mono pages always dark, so
  they have no buttons. Neither does a page whose note sets its own
  background or text colour, or the same page on mahfouz.page.
- **The choice is kept for the whole site** for a year, in that browser.
- **Images and the logo follow it** when they have a
  [dark version](/guide/media/#dark-images).
- **Paper stays light.** A page someone switched to dark still prints light.

**The cookie.** Choosing Light or Dark sets one cookie on your domain,
`__Host-mf-scheme`, which holds only `light` or `dark`. It's set only when a
reader clicks, lasts a year, and is removed when they choose System. Mention
it if your site has a cookie notice.

**To leave the buttons out**, add a `site_theme_switch` attribute with the
value `false` to the home page's note, and update the page. The site then
follows each reader's device.

### The site's settings {% include since.html v="0.33.0" %} {#site-settings}

**Site settings** holds what belongs to the whole site rather than to one
page. Open it in one of these ways {% include since.html v="0.35.0" %}:

- **Vault Settings → Sites**, which lists the vault's sites: click **Site
  settings…** beside one.
- **Settings → Published**, which lists the sites of all your vaults.
- **Site settings…** on the [page card](/guide/publishing/#page-card) of any
  page on the site, or in its **Page settings**, under **Address**.
- **Site settings…** in the [command palette](/guide/command-palette/), with a
  page of the site open.

It fills the Settings window. **Back to sites**, or <kbd>Esc</kbd>, goes back.
Its sections are:

- **Domain**: the domain's status, its DNS records, **Open site** and
  **Remove domain…**. Connecting or removing a domain happens at once, without
  Save.
- **Pages**: every page of the site. See [Order and move
  pages](#pages).
- **Title and icon**:
  - **Site title**: the name in the header. Leave it empty to use the home
    page's title.
  - **Site icon** {% include since.html v="0.35.0" %}: the picture in browser tabs. See [The site's
    icon](#site-icon).
- **Theme** {% include since.html v="0.35.0" %}: the look of the whole site. See [The site's
  theme](#site-theme).
- **Navigation**:
  - **Menu** {% include since.html v="0.35.0" %}: the links in the header, instead of the site's child
    notes. See [A menu of your own](#menu).
  - **Child notes** (called **Navigation** before 0.35.0 {% include since.html v="0.35.0" %}): where the
    site lists its pages. **Theme** uses the theme's layout (the button says
    which, such as **Theme (Sidebar)**). **Top bar** and **Sidebar** choose
    one whatever the theme, and **None** leaves the list out.
  - **Previous and next links under each page** {% include since.html v="0.35.0" %}: see
    [Leave links out](#site-links).
- **Footer**:
  - **Footer**: **A line** of plain text, or **A note** {% include since.html v="0.35.0" %} (see
    [A note as the footer](#footer-note)). In a line, write a
    link as `[label](https://…)`, for example
    `Ada Lovelace · [Contact](https://example.com/contact)`. Links must start
    with `https://`.
  - **Show under the footer** {% include since.html v="0.35.0" %}: see [Leave links out](#site-links).

When you change something, **Discard** and **Save** appear at the bottom, and
a dot marks each section you changed. **Save** updates the site. If you leave
without saving, Mahfouz asks first {% include since.html v="0.35.0" %}.

Changing anything but the domain needs the site's vault, with its home page's
note, on this device. Without them, Site settings shows only **Domain** and a
plain list of the site's pages.

The title, icon, navigation and footer are stored in the home page's note, as
the `site_title`, `site_icon`, `site_nav` (`top`, `sidebar` or
`none`), `site_footer`, `site_menu`, `site_pager` and `site_hide`
[attributes](/guide/attributes/), so you can also
set them in its Attributes panel. They're read from the home page only: on
any other page they do nothing. Saving them updates the home page, with its
note's text as it is now. If the note has edits that aren't online yet, they
go online too, and the line beside **Save** says so.

Before 0.35.0, these settings were in a **Site** section of the home page's
**Page settings**.

### Order and move pages {% include since.html v="0.35.0" %} {#pages}

**Site settings → Pages** lists the site's pages as a tree, as your notes are
nested in the vault. Each row shows the page's path and who can read it.
**Home** marks the home page, **Not in menu** a page the menu leaves out, and
**Site footer** the [footer note](#footer-note). **Find a page** searches by
title or path, and a page's title opens its **Page settings**.

- **Drag a page by its handle** to put it above or below another one, or to
  move it under another page.
- **Or use its ⋯ menu**: **Move up**, **Move down** and **Move under…** do the
  same without dragging. On a touch screen, this is the way to move a page. <kbd>Alt/Option</kbd><kbd>↑</kbd> and
  <kbd>Alt/Option</kbd><kbd>↓</kbd> move a page up and down.

Dragging, **Move up** and **Move down** are off while **Find a page** has text,
since the list doesn't show every page then. **Move under…** still works.

The ⋯ menu also has **Open page**, **Page settings…** and **Unpublish…**. A page
marked **Edits not online**, **Rows may have changed** or **Couldn't check** has
**Update page** too, which puts the note online as it is now, right away.

Moves and orders wait for you to click **Save**. All the changes go in one commit,
such as "Rearrange 2 pages on docs.example.com".

**Moving a page moves its note.** The note goes under its new parent in your
vault too, along with the notes under it. On the site its address changes,
and the old one redirects to the new one. This happens on Save, even when the
page has edits you haven't published. No text is sent, so those edits stay
offline.

**Mahfouz asks before other notes go online.** If you move a note under a page
that [publishes its child notes](/guide/publishing/#publish-child-notes), any
notes that come along and aren't published yet would get pages of their own.
Mahfouz names them first. If you say no, nothing is saved.

**A new order needs the page to be updated.** Order is part of the page, so
Save updates each page that gets a new place. Mahfouz changes as few pages as
it can. Some pages wait, so that Save never puts edits online you didn't mean to
publish yet:

- **A page with edits that aren't online**, marked **Edits not online**: its note gets the new order, but
  the site shows it in its old place until you next
  [update the page](/guide/publishing/#keeping-the-page-up-to-date), such as
  with **Update page** in the list.
- **A page that shows a database's rows**, marked **Rows may have changed**,
  waits too: Mahfouz can't tell whether they did.
- **A page Mahfouz can't check**, marked **Couldn't check**, and **a page
  someone else published** wait the same way.

Mahfouz names the pages that will wait. A page that's kept updated never
waits, since its edits go online anyway.

**If some pages can't be updated right away**, the list says how many are still
to update:

- **At the [hourly limit](/guide/publishing/#limits)**, it says when the rest
  go online. Mahfouz carries on by itself then, as long as it stays open.
- **When you're offline**, or an update failed, click **Update now** to try
  again.
- **After you close the app**, Mahfouz remembers the pages but doesn't go on by
  itself. When you open it again, a notification says how many are left. Click
  **Site settings…** in it, then **Update now**.

If you edit one of those notes first, its page waits for its
next update instead.

Some things can't be changed here:

- **The home page** always comes first.
- **Members pages, pages left out of the menu and the footer note** can be
  moved, but have no order, since the menu doesn't list them.
- **On a [Journal site](#journal-sites)**, pages can be moved but not ordered:
  they go by date.
- **Databases.** You can't move a page under a database, or a row out of one.
- **[Disk-only notes](/guide/history/#auto-commit-and-disk-only-notes)** can't
  be moved or ordered.
- **Moving takes a GitHub sign-in.** Ordering doesn't.
- **A page can't move where a note with the same file name already is.** Rename
  one of them first.
- **In a [locked vault](/guide/encryption/#a-locked-vault)**, nothing can be moved or
  ordered.

If a note changed somewhere else while you were arranging the pages, and your
changes no longer fit, nothing is saved. Mahfouz shows the pages as they are
now.

Pages listed under **No note here** are on the site, but their notes aren't in
this vault on this device. You can open or unpublish them.

The order is stored in each note as its `nav_order` attribute. See
[Navigation](#navigation).

### The site's theme {% include since.html v="0.35.0" %} {#site-theme}

**Site settings → Theme** sets the look of the whole site. It's the home page's
[theme](/guide/publishing/#themes), and the pages under it that
[inherit](/guide/publishing/#inherit) get it too. A page with a theme of its
own keeps it, and the section says how many do. **Manage themes…** opens
**Vault Settings → Themes**, where you make [custom themes](#custom-themes).

### The site's icon {% include since.html v="0.35.0" %} {#site-icon}

A site can have its own icon, shown in browser tabs and bookmarks. In
**Site settings → Title and icon**, click **Upload…** beside **Site icon** and choose an
image, then click **Save**. The image is saved to your vault's `files`
folder. To use an image that's already in the vault, type its path instead,
such as `/files/icon.png`. Without an icon, browsers show their own blank one.

The image can be a PNG, SVG, JPEG, GIF or WebP file of up to 256 KB. A
square PNG of about 180 by 180 pixels, with no transparent areas, works best:

- PNG icons show in every browser. Safari shows SVG icons from version 26.
- A PNG is also the icon on a phone's home screen. iPhones fill transparent
  areas with black.
- Browsers shrink a wide image to fit, so it can be hard to make out.

An SVG file with scripts, or with links to other files, isn't accepted. If
the image can't be used, the page still publishes, the site keeps the icon it
had, and a notification says why.

To change the icon, choose another image. If you replace the file and keep its
name, the site gets the new one the next time the home page is updated. To
remove the icon, clear the field and click **Save**. When you change or remove
the icon, its old file is deleted from the vault too, unless something else in
the vault uses it. It stays in the vault's history.

The icon can be opened by anyone who has its address, also on a site whose
pages are for members only. It shows on your domain only: the same pages on
mahfouz.page, and form pages, have none. Browsers keep icons for a while, so
a new one can take some time to show.

### A menu of your own {% include since.html v="0.35.0" %} {#menu}

By default a site's menu lists the home page's child notes. To choose the
links yourself, open **Site settings → Navigation**, and under **Menu**
click **Add link**. A link can lead to:

- **A page of this site.** Leave its label empty to show the page's title,
  which then follows the page when you rename it.
- **A section of a page**, such as **About** on the home page: choose the
  heading in the list. To give a heading a name of its own for links, see
  [Link names](/guide/markdown/#link-names).
- **Another website**: type its `https://` address.

Drag a link by its handle to move it, or press
<kbd>Alt/Option</kbd><kbd>↑</kbd> or <kbd>↓</kbd> on the handle. A menu holds
up to 30 links. On a phone, it folds into a **Menu** button.

With a menu of your own, the header no longer lists the child notes. To show
both, set **Child notes** to **Sidebar**.

**Links readers can't open are left out**, with nothing in their place: a
page that isn't published, isn't on this site, or is a
[members page](#members-pages). **Site settings** says which links those are.
If you rename a note the menu links to, choose it again: the next update of
the home page leaves the link out, and a notification says so. If no link
can be shown, the menu lists the child notes again.

The menu is stored in the home page's note as its `site_menu` attribute:

```yaml
site_menu:
  - "[About](/#about)"
  - "[[Writing]]"
  - "[[Open source|Code]]"
  - "[GitHub](https://github.com/example)"
```

### Navigation {% include since.html v="0.33.0" %} {#navigation}

The navigation lists the site's published pages as a tree, the home page
first. To keep it short, each page shows the top level, the pages on its
way up, and its own child pages; other branches are folded. On a narrow
screen, such as a phone, a sidebar becomes a **Pages** menu above the text.

Every published page under the home page is listed, Unlisted pages
included. A site with more than 2,000 pages lists only the first 2,000, and
**Site settings → Navigation** says so.

Pages under the same parent are listed by title. To put them in another
order, [drag them in Site settings](#pages) {% include since.html v="0.35.0" %}. The order is stored in each
note as its `nav_order` attribute, a number you can also write by hand:

- Lower numbers come first: `1`, then `2`, then `3`.
- Decimals are allowed, so `2.5` goes between 2 and 3.
- Pages without a number come after the numbered ones, by title.
- `hidden` leaves the page out {% include since.html v="0.35.0" %}: see
  [Leave a page out of the menu](#hidden-pages).
- Any other value is ignored.

### Leave a page out of the menu {% include since.html v="0.35.0" %} {#hidden-pages}

Every published page under the home page is listed unless you say otherwise.
To leave one out, choose **Publish ▸ Page settings…** from its note's menu,
open **Address**, and clear **List in the site's menu and Previous / Next**.

- **The pages under it are left out too.** **Page settings** says how many
  that is. A [Journal site](#journal-sites) doesn't list any of them as
  posts either.
- **It isn't private.** The page still opens at its address, links to it
  still work, and an Indexed page is still in the site's sitemap. To hide a
  page from readers, unpublish it or make it a [members page](#members-pages).
- **Your own menu can still link to it.**

It's stored as `nav_order: hidden` in the page's note. That replaces the
page's order number, so when you list it again it goes by its title.

### A note as the footer {% include since.html v="0.35.0" %} {#footer-note}

When a line isn't enough, write the footer as a note:

1. Create a note under the home page, such as **Footer**, and publish it.
   It has to be **Unlisted** or **Indexed**.
2. In **Site settings → Footer**, set **Footer** to **A note** and
   choose it.

The note's text shows at the bottom of every page. Each `##` heading starts a
column, up to six. The note's title isn't shown.

- **What it can hold.** Up to 16 KB of text, with links, images from your
  vault, and [buttons and cards](/guide/page-sections/). `[TOC]` and images
  from other websites are left out. A form or a database can't be a footer.
- **To change it, edit and update the footer note.** Every page of the site
  shows the change; you don't update them one by one.
- **Its own page** shows the text once, without a second copy as the footer.
- **The menu leaves it out**, along with any pages under it. It still has an
  address of its own.
- **If it can't be shown**, because it's unpublished for example, the site
  has no footer, and **Site settings** says why.

It's stored in the home page's note as `site_footer: "[[Footer]]"`.

### Leave links out {% include since.html v="0.35.0" %} {#site-links}

Two choices in **Site settings** remove links from every page of the
site:

- **Previous and next links under each page**, in **Navigation**: clear it to
  leave out **Previous** and **Next** (`site_pager: false`).
- **Show under the footer**, in **Footer**: clear **Last updated**, **Edit**, **Markdown**
  or **Report this page** to leave them out (`site_hide`, a list of
  `updated`, `edit`, `markdown` and `report`). A page's Markdown version stays
  at its address.

Leaving out **Report this page** takes Pro or Max, on the account that
connected the domain. If that account goes back to Free, the link shows
again, and your choice is kept for when you upgrade.

Anyone can still report any site at its `/_/report` address, such as
`docs.example.com/_/report`. To report one page, add its path:
`docs.example.com/_/report?path=/guides/setup`.

## Journal sites {% include since.html v="0.33.0" %} {#journal-sites}

When the home page uses the **Journal** theme, its own or inherited, the
site is a blog. The home page shows its own text, then a list of posts,
newest first. Each post shows its date, its title and a short summary.

- **What's a post.** A page is a post when its note has a `date`
  [attribute](/guide/attributes/) holding a date, such as
  `date: 2026-11-02`. Posts can be anywhere under the home page. If no page
  has a date, the list shows the home page's child pages instead, newest
  first by when each was first published.
- **The summary** is the note's `description` attribute, or its first
  paragraph when it has none. A long one is cut to about 200 characters.
- **Pages of posts.** The list shows 50 posts at a time, with **Older
  posts** and **Newer posts** links to the rest.
- **Navigation** on a Journal site lists pages under the same parent by
  date, newest first, after any page with a `nav_order`.

Changing a page's `date` marks it out of date. Its place in the list
changes when you update it, or right away when it's kept up to date. After
you update Mahfouz, pages that already have a `date` show as out of date
once, so that their dates reach the site.

## Custom themes {% include since.html v="0.33.0" %} {#custom-themes}

On Pro and Max, a site can use a theme of your own: your CSS, an accent
colour and a logo, on top of one of the built-in
[themes](/guide/publishing/#themes) (its base). Custom themes show only on
custom domains. Anywhere else, including the same page on mahfouz.page, a
page with a custom theme looks like its base. A site on the Free plan looks
like the base too, and gets its custom theme back when you upgrade, without
publishing again. See [Plans & billing](/guide/plan/).

### Make a theme

1. Open **Vault Settings → Themes** (called **Publishing** before 0.35.0
   {% include since.html v="0.35.0" %}), and under **Custom themes** click
   **New theme…**.
2. Give it a name, and choose the built-in theme it's **Based on**.
3. Optionally choose an **Accent** colour, a **Logo**,
   [**Fonts**](#theme-fonts) {% include since.html v="0.33.0" %} and your
   **CSS** (below).
4. Click **Save**.

The theme then appears after the built-in themes wherever you choose one: in
the publish dialog, **Page settings**, **Site settings** and **Default page
theme**. Its card says **Based on Docs** (or its base) and **Custom domain**. Choose it
in **Site settings → Theme** {% include since.html v="0.35.0" %}, and every page that
[inherits](/guide/publishing/#inherit) its theme gets it too. It can also be
the vault's default.

**Edit…** next to a theme changes it. Pages that use it and are kept up to
date are updated at once; other pages that use it show as out of date.

### The accent and the logo

- **Accent**: a hex colour, such as `#2563eb`, for links and buttons. It's
  used only where it's readable: on a theme with light and dark versions,
  it's left out of the version it doesn't contrast with, and the dialog
  says so. A page with its own background or text colour doesn't use it.
- **Logo**: a PNG, JPEG, GIF, WebP or SVG image of up to 256 KB, shown
  before the site's title in the header. It must be in the vault's
  `files/` folder. **Upload…** copies an image there when you save.
- **Dark logo** {% include since.html v="0.35.0" %}: a second logo for dark pages, so a
  dark logo doesn't disappear on a dark header. Add a `logo_dark` row to the
  [theme's file](#how-a-theme-is-stored), under `logo`. It follows the same
  rules, and is used only beside a logo. Docs and Journal pages show the one
  that matches the reader's setting, and Mono pages the dark one.

### Fonts {% include since.html v="0.33.0" %} {#theme-fonts}

Under **Fonts**, a theme can set three fonts:

- **Body**: the font of the page's text.
- **Headings**: the font of its headings. Left empty, headings use the body
  font.
- **Code**: the font of code. Left empty, code keeps the base theme's
  monospace font.

Each is either the name of a [Google Fonts](https://fonts.google.com)
family, such as `Inter`, or a `.woff2` font file of up to 1 MB in the
vault's `files/` folder, such as `/files/brand.woff2`. **Choose file…**
picks a font file and copies it into `files/` when you save the theme.

- **Only `.woff2` files.** Convert a `.ttf` or `.otf` font to `.woff2`
  first. A variable font works across all its weights.
- **Custom domains only.** Like the rest of the theme, the fonts show only
  on a custom-domain site, on a plan that has custom themes. Anywhere else
  the page uses its base theme's fonts.
- **A note's own font wins.** A note with its own **Font** keeps it, over
  the theme's body font.

**Google Fonts load from Google.** When someone opens your site, their
browser fetches a Google font from Google's servers, so Google sees their IP
address. To keep your readers' browsers from contacting Google, use a
`.woff2` file from your vault instead. The dialog and the publish dialog say
when a theme uses a Google font.

The theme's CSS can use the fonts too: `var(--font)` is the body font,
`var(--heading-font)` the headings' and `var(--mono)` the code font. The
font faces themselves are named `mf-body`, `mf-heading` and `mf-code`.

To style a hero, cards and the other page sections, see
[Style sections with a custom theme](/guide/page-sections/#style). {% include since.html v="0.35.0" %}

### The CSS

The CSS changes how the site's pages look. You can style anything on the
page, including the header (`.site-header`), the navigation and the text
(`article`). A few rules keep pages safe:

- **No images or other files.** `url()`, quoted strings, `@import`,
  `@font-face` and every other at-rule are refused. The only image a theme
  can have is its logo, and its only fonts are its
  [Fonts](#theme-fonts) {% include since.html v="0.33.0" %}.
- **`@media` works**, for example to change the layout on narrow screens.
  Rules for `prefers-color-scheme` follow the reader's choice of
  [Light or Dark](#theme-switch) too {% include since.html v="0.35.0" %}.
- **An image with a dark version** is an `img` inside a `picture`, so write
  `p img` rather than `p > img` to style both {% include since.html v="0.35.0" %}.
- **No `!important`.** A note's own colours and font still win over the
  theme.
- **Scoped to the page.** Every rule applies inside the page only. `html`,
  `:root` and `body` still work.

The dialog checks the CSS when you leave the field, and says what it can't
take. A page whose CSS is refused is published with its base theme, and a
notification says why.

### How a theme is stored

Each theme is a file in the vault, `.config/themes/<name>.md`, so it
travels with the vault and everyone with the vault can use it. The file
holds the theme's name as a heading, a table with its base, accent and
logo, and its CSS. For example, `.config/themes/acme.md`:

````markdown
# Acme

| Field | Value |
|---|---|
| based_on | docs |
| accent | #2563eb |
| logo | /files/acme-logo.svg |
| logo_dark | /files/acme-logo-dark.svg |
| font | /files/acme-sans.woff2 |
| heading_font | Fraunces |
| code_font | /files/acme-mono.woff2 |

```css
.site-header { border-bottom: 2px solid #2563eb; }

@media (max-width: 40rem) {
  .site-brand { font-size: 1rem; }
}
```
````

`based_on` is required; `accent`, `logo` and `logo_dark` {% include since.html v="0.35.0" %} are optional. So are `font`,
`heading_font` and `code_font` {% include since.html v="0.33.0" %}, the
theme's [fonts](#theme-fonts): a Google Fonts name or a `/files/` path to a
`.woff2` file. The file's name is
the theme's id, and it doesn't change when you rename the theme. A note that
uses the theme has `theme: custom:acme`. If a file can't be read as a
theme, Vault Settings lists it with the reason and a **Delete** button.

When you publish a page with a custom theme, its CSS and logo are sent with
it, and the publish dialog lists them. So are its font files
{% include since.html v="0.33.0" %}; a Google font isn't sent, and the
dialog says which part of the page uses one. Nothing else in `.config/` is sent.

### Delete a theme

Click **Delete…** next to the theme. Mahfouz says which notes use it, and
whether it's the vault's default:

- **Delete** leaves those pages to [inherit](/guide/publishing/#inherit)
  their theme.
- **Switch them to Docs** (or whichever theme it was based on) sets them,
  and the vault's default if it used the theme, to its base.

## What happens to mahfouz.page links {#what-happens-to-pmahfouzapp-links}

While the site is **Live**, each page's mahfouz.page address redirects to
its address on your domain, so links you shared before keep working. The
note's menu still copies and opens the mahfouz.page address, which takes
readers to the site. The [page card](/guide/publishing/#page-card) and
**Settings → Published** show each page's address on your domain {% include since.html v="0.35.0" %}.

When the site isn't live (in any other status, or after you remove the
domain), the mahfouz.page addresses serve the pages again. A browser that
already followed a redirect may keep using it for up to five minutes.

## Remove a domain

Open [Site settings](#site-settings), click **Remove domain…** in **Domain**
{% include since.html v="0.35.0" %}, and confirm. The site stops
answering on your domain, and the pages' mahfouz.page addresses work
again, within a minute; a browser that followed the redirect may take up to
five. You can delete the DNS records afterwards.

Removing a domain doesn't unpublish anything.

## Who can manage a domain

A domain belongs to the repository of the note it's connected to, not to the
person who connected it:

- **Anyone with push access** to the repository can connect, check and
  remove its domains.
- **Anyone who can read the repository** sees the domain and its status,
  but not its DNS records, and can't change it.
- **Whoever connected a domain** can always remove it, even after losing
  access to the repository.

**Settings → Published** lists your domains and the domains on
repositories you can push to, under **Sites** {% include since.html v="0.35.0" %}. **Vault Settings → Sites**
lists the ones of that vault. Each has **Site settings…**. Without push
access, its **Domain** section shows the status only.

## Limits

- Your account can have as many domains as your plan includes (Free 1,
  Pro 3, Max 10: see [Plan limits](#plan-limits)) {% include since.html v="0.29.0" %}, and a repository up to 3.
- Your GitHub account has to be at least 7 days old to connect a domain.
- Up to 2 of your domains can be waiting for DNS at a time.
- One note can have one domain, and a domain serves one site.
- You can try to connect a domain up to 10 times an hour.
- Mahfouz can connect only so many domains in all. When it's full, you see
  "Mahfouz can't connect more domains right now", and can try again later.

## Plan limits {% include since.html v="0.23.0" %} {#plan-limits}

How many domains you can connect depends on your [plan](/guide/plan/): 1 on
Free, 3 on Pro and 10 on Max {% include since.html v="0.29.0" %}. A domain counts toward the plan of whoever
connected it.

- **At your limit**, **Add site…** is disabled, and **Vault Settings → Sites** says how many
  you use, such as "You're using 1 of 1 custom domains. Remove one or upgrade
  to add another." Connecting one from the Custom domain dialog is refused,
  with **Upgrade**.
- **Over your limit**, after you move to a lower plan or your plan ends,
  domains pause until you're back within it: first any that are already
  **Suspended**, then the ones you connected most recently. Each shows
  **Paused — over your plan's limit**, and **Vault Settings → Sites** lists them in a banner with **Upgrade**.

A paused domain stops answering, and its pages' mahfouz.page addresses work
again meanwhile. Nothing is removed: the domain, its DNS records and its
pages stay. Upgrade, or remove another domain, and it comes back by
itself, which can take a few minutes while its certificate is issued again.
Unlike a suspended domain, a paused one is never removed while it waits.

A domain paused before its DNS records were found is the exception: like any
domain waiting for DNS, it's still dropped if its records aren't found within
48 hours of connecting, and when it resumes it goes back to **Waiting for DNS**.

## How it's stored

Nothing about a custom domain is in your vault. The domain, its status and
each page's address on the site live on Mahfouz's publishing service, like a
page's [visibility](/guide/publishing/#visibility). Which pages are on the
site comes from where their notes are in your vault: Mahfouz sends that from
any device you're signed in on, after you commit or sync.
