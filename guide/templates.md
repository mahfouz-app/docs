---
layout: guide
title: "Note templates"
since: "0.33.0"
description: "Start notes from a template, such as a meeting or an interview, or insert one into a note."
permalink: /guide/templates/
---

A template is a note you start from: a meeting's agenda, an interview's
questions, a 1:1's topics. It sets the new note's title, its
[attributes](/guide/attributes/) and its text, and fills in
[fields](/guide/fields/) such as today's date as it goes. You can start a
note from a template, or insert one into a note you're already writing.

Templates belong to a vault, so everyone working in the vault shares them.

## Start a note from a template

Click the `+` beside a vault's name in the Sidebar. The menu that opens
has **Blank note** and **New folder** first, then **Templates**: your
three most recently used templates, **More templates…** for the rest, and
**Manage templates…**. Below them, **Database** creates a
[database](/guide/databases/).

You can also use **New note from template…** in the
[command palette](/guide/command-palette/). Give it a shortcut in Settings →
**Shortcuts** if you use it often.

The new note opens with the cursor where the template marks it, so you
can start typing straight away.

## Insert a template into a note

Type `/` and pick **Template** in the [slash menu](/guide/slash-menu/),
then the template. Or use **Insert template** in the command palette.

The template's text goes in at the cursor, on its own line. Its
attributes are added only where the note doesn't have them yet: an
attribute the note already has keeps its value. The message that follows
says which attributes were added and which were kept, and **Undo** takes
it all back.

Inserting works in Suggesting mode too: the text goes in as your
suggestion, like anything you type.

## Manage templates

Vault Settings → **Templates** lists the vault's templates.

- **New template** creates one and opens it in a tab.
- **Edit** opens a template in a tab. The text is the note it makes;
  **Name and attributes** above it holds the template's name and the
  attributes notes made from it get. Changes are saved as you type.
  **Done** closes the tab.
- The `⋯` menu has **Duplicate** and **Delete…**. Deleting a template
  doesn't change notes made from it.

**Starters** lists the built-in templates (Meeting, Interview and 1:1).
**Add** puts a copy in the vault, which you can then change.

## What a template holds

A template is a Markdown file in the vault, at
`.config/templates/<name>.md`, so it travels with the vault and its
history stays in Git. You can edit it in Mahfouz or in any text editor:

```markdown
---
template: Meeting
type: meeting
date: "{today}"
attendees: []
---
# Meeting {today}

## Agenda
- {cursor}

## Notes
```

- **`template:`** is the template's name, as menus show it.
- **`folder:`**, when set, is where **New note from template** puts the
  new note (a folder path in the vault, such as `Meetings`). It's created
  if it doesn't exist.
- **Every other attribute** goes on the notes made from the template.
- **The first line**, when it's a `# ` heading, is the title new notes
  get. In a database, the title you type for a new row replaces it.
- **`{cursor}`** marks where the cursor goes. Leave it out to start at
  the end.
- **Fields** are filled in when the template is used: the vault's own
  fields by name (`{signature}`), and `{today}`, `{date:YYYY-MM-DD}`,
  `{title}` (the new note's title) and `{id}` (its ID). Anything in braces
  that isn't a field stays as written.

## Database rows from a template

A database can start each new row from a template. In the database's
`⋯` menu, choose **New rows use** and pick a template, or **No template**.
**New row** then fills the template in: the title you type, then the
template's attributes and text. In a grouped view, **New in** a group
still sets that group's value. The choice is saved in the database, so
everyone using it gets the same rows.
