---
id: 62df52bdb55d6bfcbaa9381ae9c3390e
page_image: files/sample.jpg
page_image_as: logo
---
# Reading list form

Suggest a book for the Reading list. In Preview the block below is the form's card: its questions, the column each one fills, and its settings. Published, the page's link opens the form on its own address, and each response becomes a new row of the Reading list.

```form
database: "[[Reading list]]"
database_id: cc56d692c51a4872b4f78b024c468e4b
confirmation: "Thanks! We'll add it to the list."
max_responses: 50
questions:
  - id: q7k2
    label: Book title
    column: title
    required: true
  - id: q3fm
    label: Author
    column: author
    help: As it's printed on the cover
  - id: q9pd
    label: Why should we read it?
    body: true
```
