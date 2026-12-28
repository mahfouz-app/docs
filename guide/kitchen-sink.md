---
id: 01a14b8847be75f1a0e2bfc977dc0a36
layout: guide
description: "A sample vault that uses every Markdown feature Mahfouz supports, to see them all in one place."
permalink: /guide/kitchen-sink/
---
A sample vault that uses every Markdown feature Mahfouz supports: text
formatting, lists and tasks, callouts, code, math, tables, media, diagrams and an Excalidraw drawing {% include since.html v="0.21.0" %},
track changes and comments, people, slides, a database, a form {% include since.html v="0.32.0" %}, a day's tasks, a tag to rename and what a click does in Preview.

To open it, copy the `_includes/kitchen-sink/` folder from the
[docs repository](https://github.com/mahfouz-app/docs) into an empty folder
and open that folder as a vault. The sample image is in its `files/` folder.
Below is each note's source.

## The kitchen sink note

`kitchen_sink/kitchen_sink.md`

````markdown
{% include kitchen-sink/kitchen_sink/kitchen_sink.md %}
````

## A landing page: Ada Lovelace {% include since.html v="0.35.0" %}

`kitchen_sink/landing_page.md`

````markdown
{% include kitchen-sink/kitchen_sink/landing_page.md %}
````

## A site's menu and footer: Site footer {% include since.html v="0.35.0" %}

Ada Lovelace's `site_*` attributes set the menu, the footer and the links of a
site on a custom domain, and its `redirect_from` an old address. This note is
the footer.

`kitchen_sink/site_footer.md`

````markdown
{% include kitchen-sink/kitchen_sink/site_footer.md %}
````

## A database: Reading list

`publishView: true` publishes every view as a table, with a tab for each
view. {% include since.html v="0.33.0" %}

`kitchen_sink/reading_list/reading_list.md`

````markdown
{% include kitchen-sink/kitchen_sink/reading_list/reading_list.md %}
````

## A database row: Dune

`kitchen_sink/reading_list/dune.md`

````markdown
{% include kitchen-sink/kitchen_sink/reading_list/dune.md %}
````

## A database row: The Left Hand of Darkness

`kitchen_sink/reading_list/the_left_hand_of_darkness.md`

````markdown
{% include kitchen-sink/kitchen_sink/reading_list/the_left_hand_of_darkness.md %}
````

## A database view showing Note ID: Database view with note IDs

`kitchen_sink/database_view_note_ids.md`

````markdown
{% include kitchen-sink/kitchen_sink/database_view_note_ids.md %}
````

## A database view with a column before Title: Database view with a column before Title {% include since.html v="0.16.0" %}

`kitchen_sink/database_view_status_first.md`

````markdown
{% include kitchen-sink/kitchen_sink/database_view_status_first.md %}
````

## A form: Reading list form {% include since.html v="0.32.0" %}

`kitchen_sink/reading_list_form.md`

````markdown
{% include kitchen-sink/kitchen_sink/reading_list_form.md %}
````

Published, the `form` block becomes the form itself on the form's own
address. An export or **Send a copy…** gives a placeholder in its place,
and a Markdown export keeps the block as written:

````markdown
*Form (not published)*
````

## A day's tasks: Tasks for a day {% include since.html v="0.20.0" %}

`kitchen_sink/tasks_for_a_day.md`

````markdown
{% include kitchen-sink/kitchen_sink/tasks_for_a_day.md %}
````

Published, the `day-tasks` block becomes a placeholder, and the Obsidian
`tasks` block is left as it is:

````markdown
*Tasks (not published)*
````

## Renaming a tag: Tag rename

`kitchen_sink/tag_rename.md`

````markdown
{% include kitchen-sink/kitchen_sink/tag_rename.md %}
````

## A flow-style tags list: Tag rename flow

`kitchen_sink/tag_rename_flow.md`

````markdown
{% include kitchen-sink/kitchen_sink/tag_rename_flow.md %}
````

## A note ending in a code block: Ends with a code block

`kitchen_sink/ends_with_code_block.md`

````markdown
{% include kitchen-sink/kitchen_sink/ends_with_code_block.md %}
````

## Moving sections and list items: Moving sections {% include since.html v="0.20.0" %}

`kitchen_sink/moving_sections.md`

````markdown
{% include kitchen-sink/kitchen_sink/moving_sections.md %}
````

## What a click does: Clicking {% include since.html v="0.20.0" %}

`kitchen_sink/clicking.md`

````markdown
{% include kitchen-sink/kitchen_sink/clicking.md %}
````

## Heading numbers: Numbered headings

`kitchen_sink/numbered_headings.md`

````markdown
{% include kitchen-sink/kitchen_sink/numbered_headings.md %}
````

## Links to headings: Heading links

`kitchen_sink/heading_links.md`

````markdown
{% include kitchen-sink/kitchen_sink/heading_links.md %}
````

## Images with a dark version: Dark images {% include since.html v="0.35.0" %}

The picture follows the note's own Light or Dark, in Preview and when
published. Its files are `files/sample.jpg` and `files/sample-dark.jpg`.

`kitchen_sink/dark_images.md`

````markdown
{% include kitchen-sink/kitchen_sink/dark_images.md %}
````

## Keys, badges, link names and fold-outs {% include since.html v="0.35.0" %}

`kitchen_sink/guide_formatting.md`

````markdown
{% include kitchen-sink/kitchen_sink/guide_formatting.md %}
````

## A deck: Sample deck

`kitchen_sink/sample_deck/sample_deck.md`

````markdown
{% include kitchen-sink/kitchen_sink/sample_deck/sample_deck.md %}
````

## A deck's child note: Sample deck appendix

`kitchen_sink/sample_deck/sample_deck_appendix.md`

````markdown
{% include kitchen-sink/kitchen_sink/sample_deck/sample_deck_appendix.md %}
````

## A deck with a block at the top: Deck with a top block

`kitchen_sink/deck_with_a_top_block.md`

````markdown
{% include kitchen-sink/kitchen_sink/deck_with_a_top_block.md %}
````

## A deck with text at the top: Deck with a prose top block

`kitchen_sink/deck_with_a_prose_top_block.md`

````markdown
{% include kitchen-sink/kitchen_sink/deck_with_a_prose_top_block.md %}
````

## A deck with text above a yaml block: Deck with a prose top block before yaml

`kitchen_sink/deck_with_a_prose_top_block_before_yaml.md`

````markdown
{% include kitchen-sink/kitchen_sink/deck_with_a_prose_top_block_before_yaml.md %}
````

## The People database

`people/people.md`

````markdown
{% include kitchen-sink/people/people.md %}
````

## The vault's attribute settings {% include since.html v="0.18.0" %}

Which attributes show in a note's attributes block: the kitchen sink note's `status` always, its `reviewer` while it has a value. A database decides for its own notes, as the People database below does for its contact fields.

`.config/attributes.md`

````markdown
# Attribute Types

### status
visibility: show

### reviewer
visibility: filled
````

## A person: Ada Lovelace

`people/ada_lovelace.md`

````markdown
{% include kitchen-sink/people/ada_lovelace.md %}
````
