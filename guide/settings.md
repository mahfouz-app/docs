---
layout: guide
title: "Settings"
since: "0.2.0"
description: "Preferences and per-vault settings."
permalink: /guide/settings/
---

Open **Settings** from the account menu (the account button at the bottom
of the left rail), with <kbd>Mod</kbd><kbd>,</kbd> (<kbd>Mod</kbd><kbd>;</kbd>
on the web), or on desktop from menu **Mahfouz → Settings…**.

## Find your way around {% include since.html v="0.35.0" %} {#find-your-way-around}

Settings fills the window. Its pages are in the sidebar, in four groups:

| Group | Pages |
|---|---|
| App | General, Editor, Notifications, Shortcuts |
| Account | Account, Plan, Organization |
| Connections | AI (desktop app only), Agents & apps, Calendars, Plugins and the pages your plugins add |
| Vaults | Vaults, Published |

- **Search**, at the top, finds a setting by name and says which page it's
  on.
- **Back to notes**, or <kbd>Esc</kbd>, closes Settings.
- **Vaults** lists your vaults; search them by name, and click one to open
  its own settings. They take the sidebar's place: **Vault** (Storage,
  Collaborators), **Writing** (Notes, Templates, Fields, Dictionary),
  **Organize** (Attributes, Workflows) and **Publishing** (Sites, Themes).
  **All settings** goes back. The guide calls these pages **Vault Settings**.
- **On a phone**, Settings opens on the list of pages, and each page opens
  over it.

A page shows only where it applies: **Calendars**, for example, needs you to
be signed in.

## Editor and appearance

These settings apply
instantly and are stored in `.config/settings.md` (a plain Markdown file
you can hand-edit):

| Setting | Options | Default |
|---|---|---|
| Tab size | 2 or 4 spaces | 4 |
| Color mode | System / Light / Dark | System |
| Font | A style (Serif / Sans-serif / Monospace) or an installed font {% include since.html v="0.33.0" %} ([below](#font)) | Serif |
| Line numbers | Shown / Hidden | Hidden |

### Font {% include since.html v="0.33.0" %} {#font}

**Settings → Editor → Font** is one dropdown. Its **Styles** are Serif,
Sans-serif and Monospace. In Mahfouz for Mac it also lists your
**Installed fonts**, each shown in its own face, with a search box at the
top. A line of sample text under the field shows the font you chose. The
font is used in the editor and in Word and PDF exports; a note's own Font
attribute wins. In exports, so do the fonts of the note's
[theme](/guide/themes/#brand) {% include since.html v="0.36.0" %}.

When you pick an installed font, a fallback style appears under the field:
**If Charter isn't installed, use** Serif, Sans-serif or Monospace. The
fallback is used by collaborators without the font, by Word readers
without it, and on [published pages](/guide/publishing/#how-a-published-page-looks),
which never load your installed fonts. Changing the fallback changes only
the style; picking a style in the dropdown removes the named font.

The setting is stored in `.config/settings.md` as `editor_font` (the style)
and `editor_font_family` (the named font), so every computer that opens the
vault gets the same choice. A Mac without the font shows **Not installed
here, showing Serif** (or whichever fallback you chose), and the font stays
at the top of **Installed fonts**, checked and marked **Not installed
here**.

In the web app and in Mahfouz for Windows and Linux, the dropdown offers
the styles only: the installed-fonts list says **Installed fonts are
chosen in Mahfouz for Mac.** A font chosen on a Mac stays as it is, shown
as **Chosen on a Mac; shown as Serif here**, until you pick something else.

A note can use its own font: see the [Font attribute](/guide/attributes/)
and the toolbar's [Font menu](/guide/toolbar/).

A single note can be shown Light or Dark whatever the Color mode, from the
**Appearance** button in its [bottom bar](/guide/toolbar/#the-bottom-bar).
That choice is kept on this device only.

**Slash command menu** (Settings → Editor, on by default) turns the
[slash menu](/guide/slash-menu/) on or off. Unlike the settings above, it's
stored on this computer only, not in the vault. So is **Emoji suggestions
when typing :**, which turns the [`:` emoji suggestions](/guide/slash-menu/#emoji)
on or off.

**Note outline** (Settings → Editor, on by default) shows or hides the
[outline](/guide/editor/#outline-table-of-contents--page-preview) that floats
over the editor's right edge. **Page previews** (Settings → Editor, off by
default) shows or hides the [page preview](/guide/editor/#outline-table-of-contents--page-preview)
column to the left of the editor. Both are stored on this computer only.

Which formatting toolbars show is stored on this computer only too, but it
isn't in Settings: use the bottom bar's **View** menu → **Toolbars**, or
right-click the toolbar (see [Show or hide
toolbars](/guide/toolbar/#show-or-hide-toolbars)). {% include since.html v="0.34.0" %}

Sidebar sort order (alphabetical vs. chronological) is also saved there,
toggled from the Sidebar header.

**First day of week** (Settings → General) is the day the calendars start
their weeks on: a database's [Calendar](/guide/databases/#calendar), the task
[date picker](/guide/tasks/#set-a-date), and **Pick date…** when you
[reschedule a reminder](/guide/tasks/#reminders). Like the slash menu, it's
stored on this computer only. **Automatic**, the default, follows your
system's region in the desktop app on macOS and Windows, and your language on
Linux and the web; the menu shows the day it picked. The desktop app reads
your system's setting when it starts, so a change there applies the next
time you open Mahfouz. Choose **Monday**, **Sunday** or **Saturday** to
override it. A Date attribute's field uses your system's or browser's own
date picker, which doesn't follow this setting.

**Commits** (Settings → General) {% include since.html v="0.36.0" %} sets the name and
email your commits carry and, in the desktop app, the key they're signed
with, for every vault on this device that doesn't set its own. See [Who
commits are by, and signing them](/guide/git/#commit-author-and-signing).

**Default Markdown app** (Settings → General, desktop app on macOS) makes
Mahfouz the app that opens `.md` and `.markdown` files: see [Open Markdown
files](/guide/vaults/#open-markdown-files).
{% include since.html v="0.14.0" %}

**New note prefix** is set per vault, in **Settings → Vaults →** your vault
**→ Notes**, not in Settings → General: see [Notes &
organization](/guide/notes/). {% include since.html v="0.13.0" %}

Keyboard shortcuts are also stored in `.config/settings.md` (see [Keyboard shortcuts](/guide/shortcuts/)).
Edit the file directly to remap or disable one; blank a binding to
disable it.

**Help improve Mahfouz** (Settings → General, on by default) sends error
reports, timings and usage counts that never include your notes. Its
**What's sent** link lists what it sends and what it never does. It's stored
on this computer only: see [Help improve Mahfouz](/guide/telemetry/).
{% include since.html v="0.13.0" %}

**Settings → Account** shows who's signed in, your account ID and **Sign out
everywhere**: see [Your Mahfouz account](/guide/account/). **Settings → Plan**
shows your plan and how to upgrade: see [Plans & billing](/guide/plan/).
{% include since.html v="0.23.0" %}

**Settings → Published** (called **Published pages** before 0.35.0 {% include since.html v="0.35.0" %}) lists
every page and site you have online, from all your vaults: see [Everything
you've published](/guide/publishing/#published). A vault's own pages for
publishing are **Vault Settings → Sites** {% include since.html v="0.35.0" %}, for its
[sites](/guide/custom-domains/), and **Vault Settings → Themes** (called
**Publishing** before 0.35.0 {% include since.html v="0.35.0" %}), for its
[themes](/guide/themes/) and its [default
one](/guide/themes/#default-theme), which slides, PDFs and Word files use
too {% include since.html v="0.36.0" %}.

**Settings → Calendars** connects Google or Outlook calendars, chooses
which calendars show in your daily notes, and opens the vault's meeting
template: see [Calendars & meeting notes](/guide/calendar/).
{% include since.html v="0.33.0" %}

**Settings → AI** (desktop app) lists the providers the assistant inside
Mahfouz can use, and whether each has a key saved. **Add** opens a field for
the key under the provider, **Replace** changes a saved one, and **Used by
the agent** marks the one the assistant is on. {% include since.html v="0.35.0" %}

**Settings → Agents & apps** {% include since.html v="0.35.0" %} connects AI apps such as Claude Code and
claude.ai to your vaults: see [External agents (MCP)](/guide/external-agents/).
In the desktop app it also lists the
[agents connected online](/guide/external-agents/#agents-connected-online),
with the same controls as on the web. {% include since.html v="0.35.0" %}

**Integrations**, at the bottom of Settings → Agents & apps, lists the apps
that sync with your repositories through the [Mahfouz API](/guide/api/).
Change what each can reach, or revoke it. It's on the web and in the desktop
app {% include since.html v="0.35.0" %}.

Some settings aren't available on the web: see [What's only in the desktop
app](/guide/web/#whats-only-in-the-desktop-app).

## Link to a settings page {% include since.html v="0.35.0" %} {#link-to-a-settings-page}

A link can open Settings on one of its pages, for a message or your team's
own instructions. In the web app it's
`https://web.mahfouz.app/open/settings/` followed by the page's name, and in
the desktop app `mahfouz://open/settings/` followed by the same name. For
example, `mahfouz://open/settings/plugins` opens Settings → Plugins. In a Mahfouz
note, use the web address: notes don't open `mahfouz://` links.

| Settings page | Name in the link |
|---|---|
| General | `general` |
| Editor | `editor` |
| Notifications | `notifications` |
| Shortcuts | `shortcuts` |
| Account | `account` |
| Plan | `plan` |
| Organization | `organization` |
| AI (on the web, Agents & apps) | `ai` |
| Agents & apps | `agents` |
| Agents & apps, for its integrations | `integrations` |
| Calendars | `calendars` |
| Plugins | `plugins` |
| Vaults | `vaults` |
| Published | `published` |
| Published, for its sites | `domains` |

A vault's own pages are `vault/` and the page's name: `vault/storage`,
`vault/notes`, `vault/collaborators`, `vault/fields`, `vault/attributes`,
`vault/templates`, `vault/workflows`, `vault/dictionary`,
`vault/sites` and `vault/publishing` (Themes, which `vault/slides` opens too {% include since.html v="0.36.0" %}). They open the vault you're using, so the same link works
for everyone.

A link only opens the page; it never changes a setting. When the page isn't
available, such as Calendars while you're signed out, Settings opens and
says so. If Mahfouz is already open in another browser tab, Settings opens there.
